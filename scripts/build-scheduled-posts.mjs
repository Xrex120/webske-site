#!/usr/bin/env node
// Renders the scheduled blog posts from the content modules in
// scripts/blog-content/ into the queue the publish script reads:
//   blog/_scheduled/<YYYY-MM-DD>-<slug>/index.html
//
// Run: node scripts/build-scheduled-posts.mjs
// Existing queue entries and already-published posts are never overwritten.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const CONTENT = path.join(ROOT, 'scripts', 'blog-content');
const QUEUE = path.join(ROOT, 'blog', '_scheduled');
const LIVE = path.join(ROOT, 'blog');
const SITE = 'https://webske.com.au';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const humanDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

const readTime = (post) => {
  const text = `${post.lead} ${post.body} ${post.faqs.map((f) => f.join(' ')).join(' ')}`
    .replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(words / 220));
};

function render(post) {
  const url = `${SITE}/blog/${post.slug}/`;
  const seoTitle = post.seoTitle || `${post.title} | Webske`;
  const read = readTime(post);
  const faqs = post.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n');
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.headline || post.title,
        description: post.schemaDescription || post.description,
        datePublished: post.date,
        dateModified: post.date,
        author: { '@type': 'Organization', name: 'Webske', url: `${SITE}/` },
        publisher: { '@type': 'Organization', name: 'Webske' },
        mainEntityOfPage: url,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog/` },
          { '@type': 'ListItem', position: 3, name: post.crumb || post.title, item: url },
        ],
      },
    ],
  };

  return `<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<title>${seoTitle}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${post.description}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Webske">
<meta property="og:title" content="${seoTitle}">
<meta property="og:description" content="${post.description}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="en_AU">
<meta property="article:published_time" content="${post.date}">
<meta property="article:section" content="${post.section}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body>
<header class="wrap site-header">
<a class="logo" href="/">webske<span>.</span></a>
<nav aria-label="Main">
<a href="/#work">Our work</a>
<a href="/#packages">Packages</a>
<a href="/how-much-does-a-website-cost/">Pricing guide</a>
<a href="/#faq">FAQs</a>
<a class="btn btn-dark" href="/#enquire">Get started</a>
</nav>
</header>
<main>
<section class="wrap hero">
<p class="crumbs"><a href="/">Home</a> › <a href="/blog/">Blog</a> › <a href="${url}">${post.section}</a></p>
<p class="eyebrow" style="margin-top:24px">${post.section}</p>
<h1>${post.title}</h1>
<p class="lead">${post.lead}</p>
<p class="post-meta">Published ${humanDate(post.date)} · ${read} minute read</p>
</section>

<section class="section white"><div class="narrow prose">
${post.body.trim()}

<h2>Questions we get asked</h2>
</div></section>

<section class="section"><div class="narrow">
${faqs}
</div></section>

<section class="cta"><div class="wrap">
<h2>${post.ctaHeading || 'Get the foundation right first.'}</h2>
<p>${post.ctaText || 'A fast website that gives your profile something worth linking to. Fixed prices from $349.'}</p>
<a class="btn btn-orange" href="/#enquire">Send an enquiry</a>
</div></section>
</main>
<footer class="wrap site-footer">
<p><strong style="color:#14202b">webske.</strong> · <a href="/who-we-build-for/">Who we build for</a> · <a href="/blog/">Blog</a> · <a href="/privacy.html">Privacy policy</a></p>
</footer>
</body>
</html>
`;
}

const files = fs.readdirSync(CONTENT).filter((f) => f.endsWith('.mjs')).sort();
const posts = [];
for (const file of files) {
  const mod = await import(path.join(CONTENT, file));
  for (const post of mod.default) posts.push(post);
}

let written = 0;
let skipped = 0;
for (const post of posts) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date)) throw new Error(`Bad date on ${post.slug}`);
  const dirName = `${post.date}-${post.slug}`;
  const target = path.join(QUEUE, dirName);
  if (fs.existsSync(target) || fs.existsSync(path.join(LIVE, post.slug))) {
    skipped++;
    continue;
  }
  fs.mkdirSync(target, { recursive: true });
  fs.writeFileSync(path.join(target, 'index.html'), render(post));
  written++;
}

console.log(`Content modules: ${files.length}. Posts defined: ${posts.length}.`);
console.log(`Written to queue: ${written}. Skipped (already exist): ${skipped}.`);
