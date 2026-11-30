#!/usr/bin/env node
// Publishes blog posts whose scheduled date has arrived, then rebuilds the
// blog index listing and the blog entries in sitemap.xml.
//
// Queue:  blog/_scheduled/<YYYY-MM-DD>-<slug>/index.html
// Live:   blog/<slug>/index.html
//
// Run locally: node scripts/publish-blog.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const BLOG = path.join(ROOT, 'blog');
const QUEUE = path.join(BLOG, '_scheduled');
const SITE = 'https://webske.com.au';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const today = process.env.BLOG_TODAY || new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Australia/Sydney', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date());

function publishDue() {
  if (!fs.existsSync(QUEUE)) return [];
  const moved = [];
  for (const entry of fs.readdirSync(QUEUE).sort()) {
    const match = entry.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
    if (!match) continue;
    const [, date, slug] = match;
    if (date > today) continue;
    const to = path.join(BLOG, slug);
    if (fs.existsSync(to)) {
      console.warn(`! ${slug} is already live — leaving ${entry} in the queue`);
      continue;
    }
    fs.renameSync(path.join(QUEUE, entry), to);
    moved.push(slug);
  }
  return moved;
}

function readPost(slug) {
  const file = path.join(BLOG, slug, 'index.html');
  if (!fs.existsSync(file)) return null;
  const html = fs.readFileSync(file, 'utf8');
  const grab = (re) => (html.match(re) || [])[1];
  const title = grab(/<h1>([\s\S]*?)<\/h1>/);
  const date = grab(/<meta property="article:published_time" content="([^"]*)"/);
  if (!title || !date) {
    console.warn(`! ${slug} is missing an <h1> or article:published_time — skipped in the listing`);
    return null;
  }
  return {
    slug,
    title: title.trim(),
    date,
    section: (grab(/<meta property="article:section" content="([^"]*)"/) || 'Guide').trim(),
    description: (grab(/<meta name="description" content="([^"]*)"/) || '').trim(),
  };
}

function listPosts() {
  return fs.readdirSync(BLOG, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== '_scheduled')
    .map((d) => readPost(d.name))
    .filter(Boolean)
    .sort((a, b) => b.date.localeCompare(a.date));
}

const humanDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

function replaceBetween(file, startMarker, endMarker, body) {
  const html = fs.readFileSync(file, 'utf8');
  const start = html.indexOf(startMarker);
  const end = html.indexOf(endMarker);
  if (start === -1 || end === -1 || end < start) throw new Error(`Markers not found in ${file}`);
  const next = html.slice(0, start + startMarker.length) + '\n' + body + '\n' + html.slice(end);
  fs.writeFileSync(file, next);
}

const published = publishDue();
const posts = listPosts();

const cards = posts.map((p) => `<a class="card" href="/blog/${p.slug}/">
<p class="post-meta">${humanDate(p.date)} · ${p.section}</p>
<h3>${p.title}</h3>
<p>${p.description}</p>
</a>`).join('\n');

replaceBetween(path.join(BLOG, 'index.html'), '<!-- LATEST:START -->', '<!-- LATEST:END -->', `<div class="cards">\n${cards}\n</div>`);

const urls = [
  `  <url><loc>${SITE}/blog/</loc><lastmod>${today}</lastmod></url>`,
  ...posts.map((p) => `  <url><loc>${SITE}/blog/${p.slug}/</loc><lastmod>${p.date}</lastmod></url>`),
].join('\n');

replaceBetween(path.join(ROOT, 'sitemap.xml'), '<!-- BLOG:START -->', '<!-- BLOG:END -->', urls);

console.log(`Today is ${today} (Sydney).`);
console.log(published.length ? `Published: ${published.join(', ')}` : 'Nothing due today.');
console.log(`Live posts: ${posts.length}.`);
