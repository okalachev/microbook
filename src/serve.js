// Development server: builds the site, serves it and reloads open pages when sources change.

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { build } from './build.js';

const types = {
  html: 'text/html', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json',
  xml: 'application/xml', txt: 'text/plain', md: 'text/markdown', svg: 'image/svg+xml', png: 'image/png',
  jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif', ico: 'image/x-icon',
  woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', pdf: 'application/pdf', mp4: 'video/mp4', webm: 'video/webm',
  wasm: 'application/wasm', zip: 'application/zip',
};
const reloader = '<script>new EventSource("/.microbook-reload").onmessage = () => location.reload()</script>';

export function serve(src, out, port) {
  out = path.resolve(out);
  const clients = new Set();
  const rebuild = () => {
    try { build(src, out, { base: '/' }) } catch (e) { console.error(e) }
    for (const client of clients) client.write('data: reload\n\n');
  };
  rebuild();

  const ignored = path.relative(path.resolve(src), path.resolve(out));
  let timer;
  const schedule = () => { clearTimeout(timer); timer = setTimeout(rebuild, 100) };
  fs.watch(src, { recursive: true }, (event, file) => {
    if (file && (file === ignored || file.startsWith(ignored + path.sep) || /(^|[/\\])(\.|node_modules)/.test(file))) return;
    schedule();
  });
  fs.watch(path.join(import.meta.dirname, '..', 'assets'), schedule); // microbook's own CSS and JS

  http.createServer((req, res) => {
    const { pathname } = new URL(req.url, 'http://localhost');
    if (pathname === '/.microbook-reload') {
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache' });
      clients.add(res);
      req.on('close', () => clients.delete(res));
      return;
    }
    let file = path.join(out, decodeURIComponent(pathname));
    if (!file.startsWith(out)) return res.writeHead(403).end();
    if (fs.statSync(file, { throwIfNoEntry: false })?.isDirectory()) {
      if (!pathname.endsWith('/')) return res.writeHead(301, { location: pathname + '/' }).end();
      file = path.join(file, 'index.html');
    }
    let status = 200;
    if (!fs.existsSync(file)) [status, file] = [404, path.join(out, '404.html')];
    const type = types[path.extname(file).slice(1).toLowerCase()] ?? 'application/octet-stream';
    let body = read(file);
    if (!body) return res.writeHead(404).end(); // the site is being rebuilt right now
    if (type === 'text/html') body = body.toString().replace('</body>', reloader + '\n</body>');
    res.writeHead(status, { 'content-type': type + (type.startsWith('text/') ? '; charset=utf-8' : ''), 'cache-control': 'no-store' });
    res.end(body);
  }).listen(port, () => console.log(`Serving on http://localhost:${port}`));
}

const read = file => { try { return fs.readFileSync(file) } catch {} };
