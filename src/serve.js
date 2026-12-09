// Development server: builds the site, serves it and reloads open pages when sources change.

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { build, within } from './build.js';
import { reportError, UserError } from './errors.js';

const types = {
  html: 'text/html', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json',
  xml: 'application/xml', txt: 'text/plain', md: 'text/markdown', svg: 'image/svg+xml', png: 'image/png',
  jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif', ico: 'image/x-icon',
  woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', pdf: 'application/pdf', mp4: 'video/mp4', webm: 'video/webm',
  wasm: 'application/wasm', zip: 'application/zip',
};
// Live reload asks for the build number every second. A permanent connection (EventSource) is not used:
// browsers allow only 6 connections to a server, and a few open tabs would block loading pages.
const reloader = build => `<script>setInterval(() => fetch("/.microbook-build").then(r => r.text())
  .then(b => b !== "${build}" && location.reload(), () => {}), 1000)</script>`;

export function serve(src, out, port) {
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new UserError('Port must be an integer between 0 and 65535');
  out = path.resolve(out);
  build(src, out, { base: '/' });
  let number = 1;
  const rebuild = () => {
    try { build(src, out, { base: '/' }); number++ } catch (e) { if (!reportError(e)) console.error(e) }
  };

  const ignored = path.relative(fs.realpathSync.native(src), fs.realpathSync.native(out));
  let timer;
  const schedule = () => { clearTimeout(timer); timer = setTimeout(rebuild, 100) };
  const sourceWatcher = fs.watch(src, { recursive: true }, (event, file) => {
    if (file && (file === ignored || file.startsWith(ignored + path.sep) || /(^|[/\\])(\.git|node_modules)([/\\]|$)/.test(file))) return;
    schedule();
  });
  let assetsWatcher;
  try { assetsWatcher = fs.watch(path.join(import.meta.dirname, '..', 'assets'), schedule) }
  catch (error) { sourceWatcher.close(); throw error }

  const server = http.createServer((req, res) => {
    let rawPath, pathname;
    try { rawPath = new URL(req.url, 'http://localhost').pathname; pathname = decodeURIComponent(rawPath) }
    catch (e) {
      if (e instanceof URIError || e instanceof TypeError) return res.writeHead(400).end();
      throw e;
    }
    if (pathname.includes('\0')) return res.writeHead(400).end();
    if (pathname === '/.microbook-build') return res.writeHead(200, { 'cache-control': 'no-store' }).end(String(number));
    try {
      let file = path.resolve(out, '.' + pathname);
      if (!within(out, file)) return res.writeHead(403).end();
      if (fs.statSync(file, { throwIfNoEntry: false })?.isDirectory()) {
        if (!pathname.endsWith('/')) return res.writeHead(301, { location: rawPath + '/' }).end();
        file = path.join(file, 'index.html');
      }
      let status = 200;
      if (!fs.existsSync(file) && fs.existsSync(file + '.html')) file += '.html'; // cleanUrls
      if (!fs.existsSync(file)) [status, file] = [404, path.join(out, '404.html')];
      if (!fs.existsSync(file)) return res.writeHead(404).end();
      const realFile = fs.realpathSync.native(file);
      if (!within(fs.realpathSync.native(out), realFile)) return res.writeHead(403).end();
      const type = types[path.extname(file).slice(1).toLowerCase()] ?? 'application/octet-stream';
      let body = read(realFile);
      if (!body) return res.writeHead(404).end(); // the site is being rebuilt right now
      if (type === 'text/html') body = body.toString().replace('</body>', reloader(number) + '\n</body>');
      res.writeHead(status, { 'content-type': type + (type.startsWith('text/') ? '; charset=utf-8' : ''), 'cache-control': 'no-store' });
      res.end(body);
    } catch (e) {
      if (e.code === 'ENOENT' || e.code === 'ENOTDIR') return res.writeHead(404).end();
      console.error(e);
      res.writeHead(500).end();
    }
  });
  const fail = error => {
    if (!reportError(error)) console.error(error);
    clearTimeout(timer);
    sourceWatcher.close();
    assetsWatcher.close();
    if (server.listening) server.close();
    process.exitCode = 1;
  };
  sourceWatcher.on('error', fail);
  assetsWatcher.on('error', fail);
  server.on('error', fail);
  server.listen(port, () => console.log(`Serving on http://localhost:${server.address().port}`));
}

const read = file => { try { return fs.readFileSync(file) } catch {} };
