import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleApi } from './src/api.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

// Clean URLs -> page files. The public self-booking page lives at /book.
const PAGES = {
  '/': 'index.html',
  '/travel': 'travel.html',
  '/bookings': 'bookings.html',
  '/book': 'book.html',
  '/splose': 'splose.html',
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'Cache-Control': 'no-store', ...headers });
  res.end(body);
}

async function serveFile(res, filePath) {
  try {
    const body = await readFile(filePath);
    send(res, 200, body, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
  } catch {
    send(res, 404, 'Not found', { 'Content-Type': 'text/plain; charset=utf-8' });
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (url.pathname.startsWith('/api/')) {
    try {
      await handleApi(req, res, url);
    } catch (error) {
      console.error(`[api] ${req.method} ${url.pathname} failed:`, error);
      if (!res.headersSent) {
        send(res, error.status || 500, JSON.stringify({ error: error.message || 'Server error' }), {
          'Content-Type': 'application/json; charset=utf-8',
        });
      }
    }
    return;
  }

  const page = PAGES[url.pathname.replace(/\/$/, '') || '/'];
  if (page) return serveFile(res, path.join(PUBLIC_DIR, page));

  const safe = path.normalize(path.join(PUBLIC_DIR, url.pathname));
  if (safe.startsWith(PUBLIC_DIR)) return serveFile(res, safe);

  send(res, 404, 'Not found', { 'Content-Type': 'text/plain; charset=utf-8' });
});

server.listen(PORT, HOST, () => {
  console.log(`Scheduler listening on http://${HOST}:${PORT}`);
});

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
