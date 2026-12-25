// Loopback only. Serve site assets and keep project files and QA tools private.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml'
};

const allowed = /^\/(?:index\.html|favicon\.svg|sitemap\.xml|robots\.txt|(?:css|js|images|fonts)\/[\w.-]+)$/;
const server = createServer(async (req, res) => {
  const path = req.url.split('?')[0] || '/';
  const asset = path === '/' ? '/index.html' : path;
  if (!allowed.test(asset) || !types[extname(asset)]) return res.writeHead(404).end();
  try {
    const data = await readFile(new URL('..' + asset, import.meta.url));
    res.writeHead(200, { 'Content-Type': types[extname(asset)], 'Content-Length': data.length });
    res.end(data);
  } catch {
    res.writeHead(404).end();
  }
});

let port = 4173;
server.on('error', err => {
  if (err.code !== 'EADDRINUSE' || port >= 4200) throw err;
  server.listen(++port, '127.0.0.1');
});
server.on('listening', () => console.log('Preview running at http://127.0.0.1:' + port + '/'));
server.listen(port, '127.0.0.1');
