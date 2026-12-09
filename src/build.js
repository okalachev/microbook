// Builds a site: every .md becomes .html, every other file is copied as is.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import picomatch from 'picomatch';
import stripJsonComments from 'strip-json-comments';
import { render, escape } from './markdown.js';
import { UserError } from './errors.js';

const posix = path.posix;
const assets = path.join(import.meta.dirname, '..', 'assets');
const katex = path.dirname(fileURLToPath(import.meta.resolve('katex'))); // wherever npm installed it
const PARTS = /^(summary|header|footer)\.md$/i; // inherited by all pages in the directory and below
const INDEX = /^(index|readme)\.md$/i;
const MARKER = '.microbook';

export function within(dir, file) {
  const rel = path.relative(dir, file);
  return rel !== '..' && !rel.startsWith('..' + path.sep) && !path.isAbsolute(rel);
}

export function build(src, out, { base } = {}) {
  const started = Date.now();
  src = path.resolve(src);
  out = path.resolve(out);
  const realSrc = fs.realpathSync.native(src);
  const realOut = realpath(out);
  if (within(realOut, realSrc)) throw new UserError('Output directory must not contain the source');
  const existing = fs.lstatSync(out, { throwIfNoEntry: false });
  if (existing) {
    if (!existing.isDirectory()) throw new UserError('Output must be a directory, not a file or symbolic link');
    const marker = path.join(out, MARKER);
    const marked = fs.lstatSync(marker, { throwIfNoEntry: false })?.isFile();
    if (fs.readdirSync(out).length && !marked) {
      throw new UserError(`Output directory is not empty and has no ${MARKER} marker; choose an empty directory or move its contents`);
    }
  }

  const config = readJson(path.join(src, 'microbook.json'));
  if (config.ignore !== undefined && (!Array.isArray(config.ignore) || config.ignore.some(p => typeof p !== 'string'))) {
    throw new UserError('microbook.json ignore must be an array of path patterns');
  }
  const ignored = (config.ignore ?? []).map(pattern => {
    pattern = pattern.replace(/\/$/, '');
    if (pattern.split('/').some(part => !part || part === '.' || part === '..')) {
      throw new UserError('microbook.json ignore patterns must be paths relative to the source directory');
    }
    pattern = pattern.replace(/[\\()[\]{}!+|^$]/g, '\\$&');
    return picomatch(pattern, { dot: true, keepQuotes: true, nonegate: true, windows: false, debug: true });
  });
  const isIgnored = file => ignored.some(match => match(file));
  const cname = isIgnored('CNAME') ? undefined : read(path.join(src, 'CNAME'))?.trim().split(/\s/)[0];
  const url = config.url ?? (cname && `https://${cname}/`);
  base ??= url ? new URL(url).pathname.replace(/\/?$/, '/') : '/';
  const outRels = [path.relative(src, out), path.relative(realSrc, realOut)].map(f => f.split(path.sep).join('/'));
  const files = walk(src, '', f => f === 'microbook.json' || outRels.includes(f) || isIgnored(f), realOut);
  const warnings = new Set();
  const warn = message => warnings.add(message);

  // Sort files into pages, inherited parts and plain files
  const pages = new Map(); // output path → page
  const links = new Map(); // source path of a page → its output path
  const parts = new Map(); // "summary:dir" → part
  const copies = [];
  for (const file of files) {
    const dir = posix.dirname(file).replace(/^\.$/, '');
    const name = posix.basename(file);
    if (!/\.md$/i.test(name)) copies.push(file);
    else if (PARTS.test(name)) parts.set(`${name.slice(0, -3).toLowerCase()}:${dir}`, { file, dir, ...load(file) });
    else {
      const output = INDEX.test(name) ? posix.join(dir, 'index.html') : file.replace(/\.md$/i, '.html');
      links.set(file, output);
      if (pages.has(output) && !/^index\.md$/i.test(name)) continue; // index.md wins over README.md
      pages.set(output, { file, dir, out: output, ...load(file) });
    }
  }
  if (!pages.has('404.html')) {
    pages.set('404.html', { file: '404.md', dir: '', out: '404.html', data: {}, head: [], html: '<h1>404</h1>' });
  }
  const outputs = new Set([...copies, ...pages.keys(), ...url ? ['sitemap.xml'] : []]);

  // Headings get GitHub-style ids, which are collected to check links to anchors
  for (const page of pages.values()) Object.assign(page, anchors(page.html));

  function load(file) {
    const { data, body } = frontMatter(fs.readFileSync(path.join(src, file), 'utf8'));
    return { data, ...extractHead(render(body)) };
  }

  function nearest(kind, dir) {
    for (let d = dir; ; d = posix.dirname(d).replace(/^\.$/, '')) {
      if (parts.has(`${kind}:${d}`)) return parts.get(`${kind}:${d}`);
      if (!d) return null;
    }
  }

  // URL of an output file as seen from a page: relative, or absolute for the 404 page served at any path
  function href(file, page) {
    const dir = file === 'index.html' || file.endsWith('/index.html');
    let target = dir ? file.slice(0, -'index.html'.length) : file;
    if (config.cleanUrls && !dir && pages.has(file)) target = target.slice(0, -'.html'.length);
    if (page.out === '404.html') return base + encodePath(target);
    const rel = posix.relative(posix.dirname(page.out), dir ? target || '.' : target);
    return encodePath(dir ? (rel ? rel + '/' : './') : rel);
  }

  // Rewrite href/src/srcset/poster of every tag written in `from` directory for the given page
  function rewrite(html, from, page, where) {
    return html.replace(/<!--[\s\S]*?-->|(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>)|<[a-z][\w-]*\b[^>]*>/gi,
      (tag, script, content, close) => script ? rewriteTag(script) + content + close : tag.startsWith('<!--') ? tag : rewriteTag(tag));

    function rewriteTag(tag) {
      let current = false;
      tag = tag.replace(/(\s(?:href|src|srcset|poster)\s*=\s*)(?:(["'])(.*?)\2|([^\s"'=<>`]+))/gis, (_, attr, quote, quoted, unquoted) => {
        let value = quote ? quoted : unquoted;
        if (/srcset/i.test(attr)) value = value.replace(/(^|,)(\s*)(\S+)/g, (_, comma, space, url) => comma + space + resolve(url).url);
        else {
          const target = resolve(value);
          value = target.url;
          current ||= /href/i.test(attr) && target.file === page.out && !target.hash;
        }
        return attr + (quote ?? '') + value + (quote ?? '');
      });
      return current && /^<a\b/i.test(tag) ? tag.replace(/^<a\b/i, '<a aria-current="page"') : tag;
    }

    function resolve(url) {
      if (!url || /^([a-z][\w+.-]*:|\/\/)/i.test(url)) return { url };
      const [, pathname, query = '', hash = ''] = url.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
      if (!pathname) return { url, file: page.out, hash: check(page.out, hash, where === page.file) };
      const decoded = decode(pathname);
      let file = posix.normalize(decoded.startsWith('/') ? decoded.slice(1) : posix.join(from, decoded));
      file = file.replace(/^\.\/?$/, '').replace(/\/$/, '');
      file = links.get(file) ?? (outputs.has(file) ? file : outputs.has(posix.join(file, 'index.html')) ? posix.join(file, 'index.html') : null);
      if (!file) return warn(`${where}: broken link ${url}`), { url };
      return { url: href(file, page) + query + hash, file, hash: check(file, hash, true) };
    }

    function check(file, hash, report) {
      const id = decode(hash.slice(1));
      if (report && id && pages.has(file) && !pages.get(file).ids.has(id)) warn(`${where}: broken anchor ${file}${hash}`);
      return hash;
    }
  }

  // Assemble pages
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, MARKER), '');
  for (const file of copies) {
    fs.mkdirSync(path.join(out, posix.dirname(file)), { recursive: true });
    fs.copyFileSync(path.join(src, file), path.join(out, file));
  }
  const favicon = ['favicon.svg', 'favicon.png', 'favicon.ico'].find(f => outputs.has(f));
  const sitemap = [];
  let math = false;
  for (const page of pages.values()) {
    const [summary, header, footer] = ['summary', 'header', 'footer'].map(kind => nearest(kind, page.dir));
    const data = { ...config, ...summary?.data, ...page.data };
    const fragment = (part, show) => show && part && rewrite(part.html, part.dir, page, part.file).trim();
    const main = rewrite(page.html, page.dir, page, page.file);
    const aside = fragment(summary, data.sidebar !== false);
    const top = fragment(header, data.header !== false);
    const bottom = fragment(footer, data.footer !== false);

    // <head>: tags from SUMMARY.md, HEADER.md, FOOTER.md and the page itself; the page's meta win
    const tags = [summary, header, footer, page].flatMap(part => part ? part.head.map(tag => rewrite(tag, part.dir, page, part.file)) : []);
    const meta = new Map();
    for (const tag of tags) meta.set(tag.match(/^<meta\b.*?\b(?:name|property|http-equiv)=["']?([^"'\s>]+)/i)?.[1].toLowerCase() ?? tag, tag);
    if (config.description && !meta.has('description')) meta.set('description', `<meta name="description" content="${escape(config.description)}">`);
    const user = [...meta.values()];
    if (favicon && !user.some(tag => /rel=["']?icon/i.test(tag))) user.push(`<link rel="icon" href="${href(favicon, page)}">`);

    const site = summary?.title ?? config.title;
    const h1 = text(page.html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '');
    const title = page.title ?? ([...new Set([h1, site])].filter(Boolean).join(' — ') || posix.basename(page.file, '.md'));
    const usesMath = /class="katex/.test(main + aside + top + bottom);
    math ||= usesMath;

    const html = template({
      lang: data.lang,
      title: escape(text(title)),
      head: [
        '<meta name="generator" content="microbook">',
        `<link rel="stylesheet" href="${href('microbook/microbook.css', page)}">`,
        usesMath && `<link rel="stylesheet" href="${href('microbook/katex/katex.min.css', page)}">`,
        ...user,
        `<script src="${href('microbook/microbook.js', page)}"></script>`,
      ].filter(Boolean).join('\n'),
      search: url ? url.replace(/^\w+:\/\/|\/$/g, '') : '',
      header: top, aside, main, page: posix.basename(page.file).replace(/\.md$/i, ''), footer: bottom,
    });
    fs.mkdirSync(path.join(out, page.dir), { recursive: true });
    fs.writeFileSync(path.join(out, page.out), html);
    const noindex = user.some(tag => /^<meta\b/i.test(tag)
      && /\sname\s*=\s*(?:"robots"|'robots'|robots(?=[\s/>]))/i.test(tag)
      && /\scontent\s*=\s*(?:"[^"]*\bnoindex\b[^"]*"|'[^']*\bnoindex\b[^']*'|[^\s>]*\bnoindex\b)/i.test(tag));
    if (page.out !== '404.html' && !noindex) sitemap.push(page.out);
  }

  // Assets, sitemap, report
  fs.cpSync(assets, path.join(out, 'microbook'), { recursive: true });
  if (math) {
    fs.cpSync(path.join(katex, 'katex.min.css'), path.join(out, 'microbook', 'katex', 'katex.min.css'));
    fs.cpSync(path.join(katex, 'fonts'), path.join(out, 'microbook', 'katex', 'fonts'), { recursive: true, filter: f => !/\.(woff|ttf)$/.test(f) });
  }
  if (url) {
    const clean = file => file.replace(/(^|\/)index\.html$/, '$1').replace(config.cleanUrls ? /\.html$/ : /(?!)/, '');
    const loc = file => escape(new URL(encodePath(clean(file)), url.replace(/\/?$/, '/')).href);
    fs.writeFileSync(path.join(out, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
      + sitemap.map(loc).sort().map(loc => `<url><loc>${loc}</loc></url>\n`).join('') + '</urlset>\n');
  } else {
    warn('sitemap.xml is not generated: set "url" in microbook.json or add a CNAME file');
  }
  for (const message of warnings) console.warn(`Warning: ${message}`);
  console.log(`Built ${pages.size} pages, copied ${copies.length} files to ${path.relative('.', out) || '.'} in ${Date.now() - started} ms`);
}

const template = ({ lang, title, head, search, header, aside, main, page, footer }) => `<!doctype html>
<html${lang ? ` lang="${escape(lang)}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${head}
</head>
<body data-page="${escape(page)}">
${header ? `<header>\n${header}\n</header>\n` : ''}${aside ? `<aside>\n${aside}\n</aside>\n` : ''}<menu>
${aside ? `<li><button type="button" data-action="sidebar" aria-label="Sidebar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button></li>\n` : ''}<li><search><form action="https://www.google.com/search"><label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input type="search" name="q" aria-label="Search"></label><input type="hidden" name="as_sitesearch" value="${escape(search)}"></form></search></li>
<li><button type="button" data-action="theme" aria-label="Theme"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></button></li>
</menu>
<main>
${main.trim()}
</main>
${footer ? `<footer>\n${footer}\n</footer>\n` : ''}</body>
</html>
`;

// <title>, <meta>, <link> and <style> written anywhere in Markdown go to <head>
function extractHead(html) {
  const head = [];
  let title;
  html = html.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>|<title>([\s\S]*?)<\/title>\s*|<(?:meta|link)\b[^>]*>\s*|<style\b[\s\S]*?<\/style>\s*/gi, (tag, text) => {
    if (/^<!--|^<script\b/i.test(tag)) return tag;
    if (text === undefined) head.push(tag.trim());
    else title = text.trim();
    return '';
  });
  return { html, head, title };
}

// Adds GitHub-style ids to headings (Markdown and HTML alike) and makes each heading a link to itself
function anchors(html) {
  const content = html.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '');
  const ids = new Set([...content.matchAll(/\sid=["']([^"']+)["']/gi)].map(m => m[1]));
  html = html.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>|<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/gi, (tag, n, attrs, inner) => {
    if (!n) return tag;
    let id = attrs.match(/\sid=["']([^"']+)["']/i)?.[1];
    if (!id) {
      const slug = text(inner).toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '').replace(/ /g, '-') || 'section';
      for (let i = 0; ids.has(id = i ? `${slug}-${i}` : slug); i++);
      ids.add(id);
      attrs = ` id="${id}"` + attrs;
    }
    if (!/<a\b/i.test(inner)) inner = `<a href="#${encodeURI(id)}">${inner}</a>`;
    return `<h${n}${attrs}>${inner}</h${n}>`;
  });
  return { html, ids };
}

// Front matter: "key: value" lines, values are JSON (true, 42, "text") or plain text
function frontMatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(\r?\n|$)/);
  const data = {};
  for (const [, key, value] of match?.[1].matchAll(/^([\w-]+):[ \t]*(.*?)\s*$/gm) ?? []) {
    try { data[key] = JSON.parse(value) } catch { data[key] = value }
  }
  return { data, body: match ? text.slice(match[0].length) : text };
}

function walk(dir, rel, skip, out, parents = new Set()) {
  const realDir = fs.realpathSync.native(dir);
  if (within(out, realDir)) return [];
  if (parents.has(realDir)) throw new UserError(`Recursive symbolic link: ${rel}`);
  parents.add(realDir);
  const files = fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.name === '.git' || entry.name === 'node_modules' || skip(file)) return [];
    const full = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) {
      const target = fs.realpathSync.native(full);
      if (within(out, target)) return [];
      return fs.statSync(full).isDirectory() ? walk(full, file, skip, out, parents) : [file];
    }
    return entry.isDirectory() ? walk(full, file, skip, out, parents) : [file];
  });
  parents.delete(realDir);
  return files;
}

function realpath(file) {
  const suffix = [];
  while (!fs.existsSync(file)) {
    suffix.unshift(path.basename(file));
    file = path.dirname(file);
  }
  return path.join(fs.realpathSync.native(file), ...suffix);
}

const encodePath = file => file.split('/').map(part => encodeURIComponent(part).replace(/'/g, '%27')).join('/');
const text = html => html.replace(/<[^>]*>/g, '')
  .replace(/&(lt|gt|quot|#39|amp);/g, (_, e) => ({ lt: '<', gt: '>', quot: '"', '#39': "'", amp: '&' })[e]).trim();
const decode = s => { try { return decodeURIComponent(s) } catch { return s } };
const read = file => fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : undefined;
function readJson(file) {
  const contents = read(file) ?? '{}';
  try { return JSON.parse(stripJsonComments(contents)) }
  catch (error) {
    if (error instanceof SyntaxError) throw new UserError(`Invalid JSON in ${file}: ${error.message}`);
    throw error;
  }
}
