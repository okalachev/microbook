import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { build } from '../src/build.js';

const cli = fileURLToPath(new URL('../src/cli.js', import.meta.url));

function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'microbook-test-'));
  const src = path.join(dir, 'source');
  const out = path.join(dir, 'output');
  fs.mkdirSync(src);
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const put = (file, content) => {
    const target = path.join(src, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  };
  return { dir, src, out, put };
}

function request(port, url) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port, path: url }, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on('error', reject);
  });
}

test('body identifies the source page', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  put('chapter/page.md', '# Chapter');
  put('a&b.md', '# Special');
  build(src, out);

  for (const [file, page] of [
    ['index.html', 'README'],
    ['chapter/page.html', 'page'],
    ['a&b.html', 'a&amp;b'],
    ['404.html', '404'],
  ]) {
    const html = fs.readFileSync(path.join(out, file), 'utf8');
    assert.ok(html.includes(`<body data-page="${page}">`));
    assert.match(html, /<main>/);
  }
});

test('summary preserves explicit numbering in nested ordered lists', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  put('SUMMARY.md', `2. First

   3. Child
   7. Skipped
4. Second
`);

  build(src, out);

  const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
  assert.match(html, /<ol start="2">/);
  assert.match(html, /<ol start="3">/);
  assert.match(html, /<li value="7">Skipped/);
  assert.match(html, /<li value="4">\s*<p>Second/);
});

test('npm package includes the renderer imported by the CLI', t => {
  const npm = process.env.npm_execpath;
  if (!npm?.endsWith('npm-cli.js')) return t.skip('run via npm test');
  const root = fileURLToPath(new URL('../', import.meta.url));
  const result = spawnSync(process.execPath, [npm, 'pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  const files = JSON.parse(result.stdout)[0].files.map(file => file.path);
  assert.ok(files.includes('src/markdown.js'));
  assert.ok(files.includes('src/errors.js'));
});

test('expected command errors are concise and return a non-zero status', t => {
  const { dir, src, out, put } = fixture(t);
  put('README.md', '# Home');
  put('microbook.json', '{');
  const cases = [
    { args: ['build', src, '--out', out], message: /Invalid JSON in .*microbook\.json/ },
    { args: ['build', path.join(dir, 'missing'), '--out', out], message: /ENOENT/ },
    { args: ['build', '--unknown'], message: /unknown/i },
    { args: ['serve', src, '--port', 'not-a-port'], message: /Port must be an integer/ },
    { args: ['build', src, '--out', src], message: /Output directory must not contain the source/ },
  ];
  for (const { args, message } of cases) {
    const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', timeout: 5000 });
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /^Error: /);
    assert.match(result.stderr, message);
    assert.doesNotMatch(result.stderr, /^\s+at /m);
  }
});

test('microbook.json supports comments while preserving strings', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  put('book.json', '{"title": "Old"}');
  put('microbook.json', `{
    // Site URL
    "url": "https://example.test/",
    /* A comment
       on multiple lines */
    "title": "A \\"quoted\\" // title /* intact */"
  } // End of configuration`);
  build(src, out);
  const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
  assert.ok(html.includes('<title>Home — A &quot;quoted&quot; // title /* intact */</title>'));
  assert.match(fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8'), /https:\/\/example\.test\//);
  assert.equal(fs.existsSync(path.join(out, 'microbook.json')), false);
  assert.equal(fs.readFileSync(path.join(out, 'book.json'), 'utf8'), '{"title": "Old"}');
});

test('cleanUrls drops .html from page links and the sitemap but not from files', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '[a](a/b.md#x) [i](a/index.md) [f](f.txt)');
  put('a/b.md', '# X');
  put('a/index.md', '# A');
  put('f.txt', 'f');
  put('microbook.json', '{"cleanUrls": true, "url": "https://example.test/"}');
  build(src, out);
  const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
  assert.ok(html.includes('href="a/b#x"') && html.includes('href="a/"') && html.includes('href="f.txt"'));
  const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes('<loc>https://example.test/a/b</loc>') && sitemap.includes('<loc>https://example.test/a/</loc>'));
});

test('microbook.json rejects malformed JSON and unterminated comments', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  for (const json of ['{"title": "Site",}', '{} /* unfinished', '{"title": tru/* comment */e}']) {
    put('microbook.json', json);
    assert.throws(() => build(src, out), /Invalid JSON in .*microbook\.json/);
  }
});

test('a busy port is reported without a stack trace and serve exits', async t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  const server = http.createServer();
  server.listen(0);
  await once(server, 'listening');
  try {
    const result = spawnSync(process.execPath, [cli, 'serve', src, '--out', out, '--port', String(server.address().port)], { encoding: 'utf8', timeout: 5000 });
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /^Error: .*EADDRINUSE/m);
    assert.doesNotMatch(result.stderr, /^\s+at /m);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});

test('output collisions are reported without a stack trace', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  put('microbook', 'source file');
  const result = spawnSync(process.execPath, [cli, 'build', src, '--out', out], { encoding: 'utf8' });
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /^Error: .*microbook/m);
  assert.doesNotMatch(result.stderr, /^\s+at /m);
});

test('help for build and serve does not build or delete output', t => {
  const { src, put } = fixture(t);
  put('README.md', '# Home');
  put('_site/keep.txt', 'keep');
  for (const command of ['build', 'serve']) {
    const result = spawnSync(process.execPath, [cli, command, '--help', '--out', '_site'], { cwd: src, encoding: 'utf8', timeout: 5000 });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Usage:/);
    assert.equal(fs.readFileSync(path.join(src, '_site/keep.txt'), 'utf8'), 'keep');
  }
});

test('output aliases cannot delete the source or its ancestors', t => {
  const { dir, src, put } = fixture(t);
  put('README.md', '# Home');
  const alias = path.join(dir, 'alias');
  fs.symlinkSync(dir, alias, process.platform === 'win32' ? 'junction' : 'dir');

  for (const out of [src, dir, path.join(alias, 'source'), alias]) {
    assert.throws(() => build(src, out), /Output directory must not contain the source/);
    assert.equal(fs.readFileSync(path.join(src, 'README.md'), 'utf8'), '# Home');
  }
});

test('output paths with different case cannot delete the source on case-insensitive filesystems', t => {
  const { dir } = fixture(t);
  const src = path.join(dir, 'CaseSource');
  const out = path.join(dir, 'casesource');
  fs.mkdirSync(src);
  fs.writeFileSync(path.join(src, 'README.md'), '# Home');
  if (!fs.existsSync(out)) return t.skip('filesystem is case-sensitive');
  assert.throws(() => build(src, out), /Output directory must not contain the source/);
  assert.equal(fs.readFileSync(path.join(src, 'README.md'), 'utf8'), '# Home');
  fs.mkdirSync(path.join(src, 'chapter'));
  fs.writeFileSync(path.join(src, 'chapter/README.md'), '# Chapter');
  assert.throws(() => build(path.join(src, 'chapter'), out), /Output directory must not contain the source/);
  build(src, path.join(out, 'site'));
  build(src, path.join(out, 'site'));
  assert.match(fs.readFileSync(path.join(src, 'site/index.html'), 'utf8'), /Home/);
});

test('a nested output reached through an alias can be rebuilt', t => {
  const { dir, src, put } = fixture(t);
  put('README.md', '# Home');
  const alias = path.join(dir, 'alias');
  fs.symlinkSync(src, alias, process.platform === 'win32' ? 'junction' : 'dir');
  const out = path.join(alias, 'site');
  build(src, out);
  build(src, out);
  assert.match(fs.readFileSync(path.join(out, 'index.html'), 'utf8'), /Home/);
});

test('symbolic links to files and directories are built at each link path', t => {
  const { dir, src, out, put } = fixture(t);
  const shared = path.join(dir, 'shared');
  fs.mkdirSync(path.join(shared, 'nested'), { recursive: true });
  fs.writeFileSync(path.join(shared, 'README.md'), '# Shared\n\n[Next](nested/page.md)');
  fs.writeFileSync(path.join(shared, 'nested/page.md'), '# Nested');
  fs.writeFileSync(path.join(shared, 'image.txt'), 'image');
  put('README.md', '# Home');
  fs.symlinkSync(shared, path.join(src, 'first'), 'dir');
  fs.symlinkSync(shared, path.join(src, 'second'), 'dir');
  fs.symlinkSync(path.join(shared, 'nested'), path.join(shared, 'linked'), 'dir');
  fs.symlinkSync(path.join(shared, 'nested/page.md'), path.join(src, 'page.md'), 'file');
  fs.symlinkSync(path.join(shared, 'image.txt'), path.join(src, 'image.txt'), 'file');

  build(src, out);
  for (const name of ['first', 'second']) {
    assert.match(fs.readFileSync(path.join(out, name, 'index.html'), 'utf8'), /href="nested\/page\.html"/);
    for (const subdir of ['nested', 'linked']) {
      assert.match(fs.readFileSync(path.join(out, name, subdir, 'page.html'), 'utf8'), /Nested/);
    }
    assert.equal(fs.readFileSync(path.join(out, name, 'image.txt'), 'utf8'), 'image');
  }
  assert.match(fs.readFileSync(path.join(out, 'page.html'), 'utf8'), /Nested/);
  assert.equal(fs.readFileSync(path.join(out, 'image.txt'), 'utf8'), 'image');
  assert.equal(fs.lstatSync(path.join(out, 'first')).isDirectory(), true);
  assert.equal(fs.lstatSync(path.join(out, 'image.txt')).isSymbolicLink(), false);
});

test('recursive directory links fail before replacing the output', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  put('chapter/page.md', '# Page');
  build(src, out);
  fs.symlinkSync(src, path.join(src, 'chapter', 'back'), 'dir');

  const result = spawnSync(process.execPath, [cli, 'build', src, '--out', out], { encoding: 'utf8', timeout: 5000 });
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /Error: Recursive symbolic link: chapter\/back/);
  assert.doesNotMatch(result.stderr, /^\s+at /m);
  assert.match(fs.readFileSync(path.join(out, 'index.html'), 'utf8'), /Home/);
});

test('broken and directly recursive symbolic links report filesystem errors', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  const link = path.join(src, 'link');
  fs.symlinkSync(path.join(src, 'missing'), link, 'dir');
  assert.throws(() => build(src, out), { code: 'ENOENT' });
  fs.unlinkSync(link);
  fs.symlinkSync(link, link, 'dir');
  assert.throws(() => build(src, out), { code: 'ELOOP' });
  assert.equal(fs.existsSync(out), false);
});

test('directory links cannot include the output folder', t => {
  const { src, put } = fixture(t);
  const out = path.join(src, 'site');
  put('README.md', '# Home');
  build(src, out);
  fs.symlinkSync(out, path.join(src, 'output-alias'), 'dir');
  fs.symlinkSync(path.join(out, 'index.html'), path.join(src, 'output-page.html'), 'file');

  build(src, out);
  assert.match(fs.readFileSync(path.join(out, 'index.html'), 'utf8'), /Home/);
  assert.equal(fs.existsSync(path.join(out, 'output-alias')), false);
  assert.equal(fs.existsSync(path.join(out, 'output-page.html')), false);
});

test('only empty or marked output directories can be rebuilt', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  fs.mkdirSync(out);
  fs.writeFileSync(path.join(out, 'keep.txt'), 'user data');
  assert.throws(() => build(src, out), /not empty.*\.microbook/);
  assert.equal(fs.readFileSync(path.join(out, 'keep.txt'), 'utf8'), 'user data');
  for (const command of ['build', 'serve']) {
    const result = spawnSync(process.execPath, [cli, command, src, '--out', out, '--port', '0'], { encoding: 'utf8', timeout: 5000 });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /not empty.*\.microbook/);
    assert.doesNotMatch(result.stdout, /Serving on/);
    assert.equal(fs.readFileSync(path.join(out, 'keep.txt'), 'utf8'), 'user data');
  }

  fs.mkdirSync(path.join(out, '.microbook'));
  assert.throws(() => build(src, out), /not empty.*\.microbook/);
  assert.equal(fs.readFileSync(path.join(out, 'keep.txt'), 'utf8'), 'user data');
  fs.rmdirSync(path.join(out, '.microbook'));
  fs.unlinkSync(path.join(out, 'keep.txt'));

  build(src, out);
  assert.equal(fs.readFileSync(path.join(out, '.microbook'), 'utf8'), '');
  fs.writeFileSync(path.join(out, '.microbook'), 'contents are ignored');
  fs.writeFileSync(path.join(out, 'old.txt'), 'old output');
  put('README.md', '# Updated');
  build(src, out);
  assert.ok(!fs.existsSync(path.join(out, 'old.txt')));
  assert.match(fs.readFileSync(path.join(out, 'index.html'), 'utf8'), /Updated/);
  assert.ok(fs.existsSync(path.join(out, '.microbook')));
});

test('a source .microbook file is copied and also serves as the output marker', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  put('.microbook', 'source content');
  for (let i = 0; i < 2; i++) {
    build(src, out);
    assert.equal(fs.readFileSync(path.join(out, '.microbook'), 'utf8'), 'source content');
    assert.equal(fs.readFileSync(path.join(src, '.microbook'), 'utf8'), 'source content');
  }
});

test('dotfiles and dot-directories are copied except .git and node_modules', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  put('.nojekyll', '');
  put('.env', 'EXAMPLE=not-a-secret');
  put('.well-known/acme-challenge/token', 'verification');
  put('.git/config', 'git data');
  put('nested/node_modules/package/index.js', 'dependency');

  build(src, out);

  assert.ok(fs.existsSync(path.join(out, '.nojekyll')));
  assert.equal(fs.readFileSync(path.join(out, '.env'), 'utf8'), 'EXAMPLE=not-a-secret');
  assert.equal(fs.readFileSync(path.join(out, '.well-known/acme-challenge/token'), 'utf8'), 'verification');
  assert.ok(!fs.existsSync(path.join(out, '.git')));
  assert.ok(!fs.existsSync(path.join(out, 'nested/node_modules')));
});

test('microbook.json ignore excludes matching source files and directories', t => {
  const { dir, src, out, put } = fixture(t);
  put('microbook.json', JSON.stringify({
    url: 'https://example.test/',
    ignore: ['drafts/', '**/*.draft.md', 'images/tmp?.png', 'private.*', 'nested/[old]*.txt',
      'nested/(old)*.txt', 'nested/{old,new}*.txt', '**/.env', 'alias/'],
  }));
  put('README.md', '# Home');
  put('drafts/README.md', '# Draft');
  put('drafts/image.png', 'draft image');
  put('one.draft.md', '# Draft');
  put('nested/two.draft.md', '# Draft');
  put('nested/deeper/three.draft.md', '# Draft');
  put('images/tmp1.png', 'ignored');
  put('images/tmp12.png', 'kept');
  put('images/nested/tmp1.png', 'kept');
  put('private.txt', 'ignored');
  put('nested/private.txt', 'kept');
  put('nested/[old].txt', 'ignored');
  put('nested/(old)!.txt', 'ignored');
  put('nested/{old,new}!.txt', 'ignored');
  put('nested/old!.txt', 'kept');
  put('nested/o.txt', 'kept');
  put('.env', 'ignored');
  put('nested/.env', 'ignored');
  fs.symlinkSync(path.join(dir, 'missing'), path.join(src, 'alias'), 'dir');

  build(src, out);
  for (const file of ['drafts', 'one.draft.html', 'nested/two.draft.html', 'nested/deeper/three.draft.html',
    'images/tmp1.png', 'private.txt', 'nested/[old].txt', 'nested/(old)!.txt', 'nested/{old,new}!.txt',
    '.env', 'nested/.env', 'alias']) {
    assert.equal(fs.existsSync(path.join(out, file)), false, file);
  }
  for (const file of ['index.html', 'images/tmp12.png', 'images/nested/tmp1.png', 'nested/private.txt', 'nested/o.txt', 'nested/old!.txt']) {
    assert.ok(fs.existsSync(path.join(out, file)), file);
  }
  assert.doesNotMatch(fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8'), /draft/);
});

test('ignored CNAME does not configure the site and invalid ignore patterns fail before rebuilding', t => {
  const { src, out, put } = fixture(t);
  put('README.md', '# Home');
  put('CNAME', 'example.test');
  put('microbook.json', JSON.stringify({ ignore: ['CNAME'] }));
  build(src, out);
  assert.equal(fs.existsSync(path.join(out, 'CNAME')), false);
  assert.equal(fs.existsSync(path.join(out, 'sitemap.xml')), false);

  for (const ignore of [null, '*.md', [1], [''], ['/drafts'], ['../drafts'], ['drafts//page.md']]) {
    put('microbook.json', JSON.stringify({ ignore }));
    assert.throws(() => build(src, out), /microbook\.json ignore/);
    assert.match(fs.readFileSync(path.join(out, 'index.html'), 'utf8'), /Home/);
  }
});

test('ignored pages report broken links and ignored layout files are not inherited', t => {
  const { src, out, put } = fixture(t);
  put('microbook.json', JSON.stringify({ ignore: ['secret.md', 'nested/SUMMARY.md', '404.md'] }));
  put('README.md', '# Home\n\n[Secret](secret.md)');
  put('SUMMARY.md', '[Home](README.md)');
  put('secret.md', '# Secret');
  put('nested/README.md', '# Nested');
  put('nested/SUMMARY.md', 'Ignored sidebar');
  put('404.md', '# Custom not found');
  const warnings = [];
  const warn = console.warn;
  try {
    console.warn = message => warnings.push(message);
    build(src, out);
  } finally {
    console.warn = warn;
  }
  assert.ok(warnings.some(warning => warning.includes('broken link secret.md')));
  const nested = fs.readFileSync(path.join(out, 'nested/index.html'), 'utf8');
  assert.match(nested, /<aside>[\s\S]*Home[\s\S]*<\/aside>/);
  assert.doesNotMatch(nested, /Ignored sidebar/);
  assert.match(fs.readFileSync(path.join(out, '404.html'), 'utf8'), /<h1[^>]*>.*404/);
});

test('links, scripts and robots metadata survive rendering', t => {
  const { src, out, put } = fixture(t);
  put('microbook.json', JSON.stringify({ url: 'https://example.test/%D0%BF/' }));
  put('README.md', `# Home

[Unicode](/папка/страница.md)

<a href=other.md>Other</a>

<img src=missing.png>

[Hash](hash%23name.md)

<script>
const html = '<a href="other.md">Other</a><link rel="stylesheet" href="custom.css">';
const heading = '<h2 id="real">Script heading</h2>';
</script>

## Real
`);
  put('папка/страница.md', '# Page');
  put('other.md', '# Other');
  put('hash#name.md', '# Hash');
  put('noindex.md', '<meta content="noindex" name="robots">\n\n# Hidden');
  put('normal.md', '<meta name="robots" content="index, follow" data-hint="noindex">\n\n# Visible');
  put('404.md', '# Not found\n\n[Home](README.md)');
  put('custom.css', 'body {}');

  const warnings = [];
  const warn = console.warn;
  try {
    console.warn = message => warnings.push(message);
    build(src, out);
  } finally {
    console.warn = warn;
  }
  const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
  const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
  assert.match(html, /href="%D0%BF%D0%B0%D0%BF%D0%BA%D0%B0\/%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%B8%D1%86%D0%B0\.html"/);
  assert.match(html, /href=other\.html/);
  assert.match(html, /href="hash%23name\.html"/);
  assert.ok(html.includes(`const html = '<a href="other.md">Other</a><link rel="stylesheet" href="custom.css">';`));
  assert.ok(html.includes(`const heading = '<h2 id="real">Script heading</h2>';`));
  assert.match(html, /<h2 id="real"><a href="#real">Real<\/a><\/h2>/);
  assert.ok(!html.slice(0, html.indexOf('</head>')).includes('href="custom.css"'));
  assert.ok(warnings.some(warning => warning.includes('broken link missing.png')));
  assert.ok(!warnings.some(warning => warning.includes('страница.md') || warning.includes('%D1%81')));
  assert.ok(!sitemap.includes('noindex.html'));
  assert.ok(sitemap.includes('normal.html'));
  assert.ok(sitemap.includes('hash%23name.html'));
  assert.match(fs.readFileSync(path.join(out, '404.html'), 'utf8'), /href="\/%D0%BF\/">Home/);
});

test('serve does not start when its initial build fails', t => {
  const { src, put } = fixture(t);
  put('README.md', '# Home');
  put('.env', 'private');
  const result = spawnSync(process.execPath, [cli, 'serve', src, '--out', src, '--port', '0'], { encoding: 'utf8', timeout: 5000 });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Output directory must not contain the source/);
  assert.doesNotMatch(result.stdout, /Serving on/);
});

test('serve rejects traversal and malformed paths without stopping', async t => {
  const { dir, src, out, put } = fixture(t);
  put('README.md', '# Home');
  put('папка/README.md', '# Folder');
  put('.well-known/token', 'before');
  const privateDir = path.join(dir, 'output-private');
  fs.mkdirSync(privateDir);
  fs.writeFileSync(path.join(privateDir, 'sample.txt'), 'private');
  const child = spawn(process.execPath, [cli, 'serve', src, '--out', out, '--port', '0']);
  let stdout = '', stderr = '';
  child.stdout.on('data', chunk => stdout += chunk);
  child.stderr.on('data', chunk => stderr += chunk);

  try {
    for (let i = 0; i < 100 && !stdout.includes('Serving on'); i++) {
      if (child.exitCode !== null) throw new Error(stderr);
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    const port = Number(stdout.match(/Serving on http:\/\/localhost:(\d+)/)?.[1]);
    assert.ok(port, `server did not start: ${stderr}`);
    fs.symlinkSync(privateDir, path.join(out, 'external'), process.platform === 'win32' ? 'junction' : 'dir');
    assert.equal((await request(port, '/..%2foutput-private%2fsample.txt')).status, 403);
    assert.equal((await request(port, '/external/sample.txt')).status, 403);
    assert.equal((await request(port, '/invalid%zz')).status, 400);
    assert.equal((await request(port, '/%00')).status, 400);
    const redirect = await request(port, '/%D0%BF%D0%B0%D0%BF%D0%BA%D0%B0');
    assert.equal(redirect.status, 301);
    assert.equal(redirect.headers.location, '/%D0%BF%D0%B0%D0%BF%D0%BA%D0%B0/');
    assert.equal((await request(port, '/')).status, 200);

    const attempts = 300; // Node 20 on Linux polls recursive watches roughly every 5 seconds.
    const before = (await request(port, '/.microbook-build')).body;
    put('README.md', '# Updated');
    let after = before;
    for (let i = 0; i < attempts && after === before; i++) {
      await new Promise(resolve => setTimeout(resolve, 50));
      after = (await request(port, '/.microbook-build')).body;
    }
    assert.notEqual(after, before);
    assert.match((await request(port, '/')).body, /Updated/);

    put('.nojekyll', 'enabled');
    let dotfileBuild = after;
    for (let i = 0; i < attempts && dotfileBuild === after; i++) {
      await new Promise(resolve => setTimeout(resolve, 50));
      dotfileBuild = (await request(port, '/.microbook-build')).body;
    }
    assert.notEqual(dotfileBuild, after);
    assert.equal((await request(port, '/.nojekyll')).body, 'enabled');

    put('.well-known/token', 'updated');
    let nestedBuild = dotfileBuild;
    for (let i = 0; i < attempts && nestedBuild === dotfileBuild; i++) {
      await new Promise(resolve => setTimeout(resolve, 50));
      nestedBuild = (await request(port, '/.microbook-build')).body;
    }
    assert.notEqual(nestedBuild, dotfileBuild);
    assert.equal((await request(port, '/.well-known/token')).body, 'updated');

    put('microbook.json', JSON.stringify({ ignore: ['.well-known/'] }));
    let ignoredBuild = nestedBuild;
    for (let i = 0; i < attempts && ignoredBuild === nestedBuild; i++) {
      await new Promise(resolve => setTimeout(resolve, 50));
      ignoredBuild = (await request(port, '/.microbook-build')).body;
    }
    assert.notEqual(ignoredBuild, nestedBuild);
    assert.equal((await request(port, '/.well-known/token')).status, 404);

    put('microbook.json', '{');
    for (let i = 0; i < attempts && !stderr.includes('Invalid JSON in'); i++) await new Promise(resolve => setTimeout(resolve, 50));
    assert.match(stderr, /Error: Invalid JSON in .*microbook\.json/);
    assert.doesNotMatch(stderr, /^\s+at /m);
    assert.equal((await request(port, '/.microbook-build')).body, ignoredBuild);
    put('microbook.json', '{}');
    let recovered = ignoredBuild;
    for (let i = 0; i < attempts && recovered === ignoredBuild; i++) {
      await new Promise(resolve => setTimeout(resolve, 50));
      recovered = (await request(port, '/.microbook-build')).body;
    }
    assert.notEqual(recovered, ignoredBuild);
    assert.equal((await request(port, '/.well-known/token')).body, 'updated');
  } finally {
    if (child.exitCode === null && child.signalCode === null) {
      child.kill();
      await once(child, 'exit');
    }
  }
});
