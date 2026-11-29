# microbook

microbook is a minimal static site generator for Markdown documentation. It is built to replace mdBook for quadcopter.dev, but it is not tied to that site.

## Principles

- **Minimal and readable.** The code is short, plain and written for humans. No clever abstractions, no wrappers around things that already exist.
- **Concise documentation.** Keep it brief; prefer a sentence or a short example over a separate section when sufficient. Document what is important or unexpected for users, not every implementation detail.
- **Few dependencies.** Plain JavaScript (ES modules, no TypeScript), Node.js ≥ 20.11, no frameworks, no build step. Dependencies are `markdown-it`, `markdown-it-footnote`, `highlight.js`, `katex` and `picomatch`. Add one only when writing it ourselves would be unreasonable.
- **Use what exists.** Prefer built-in Node.js modules (`node:util` parseArgs, `fs.watch`, `http`) and browser features (`light-dark()`, `<search>`, `<menu>`, `:has()`, `aria-current`, print CSS) over custom code.
- **Standard HTML.** `header`, `aside`, `main`, `footer`, `figure`/`img`, `a`, `ul`/`ol`, `p`, `blockquote`, `table`. No extra wrappers or classes where an element or attribute already says it. All interface elements are icons, never words, so the site works in any language.
- **Real links.** Every link is an ordinary link to a real page. No SPA, no history API, no client-side routing.
- **Common sense over configuration.** Everything that can be derived from the files is derived. Settings that can't are taken from front matter first, then from `microbook.json`. `microbook.json` is optional and minimal.
- **GitHub compatibility.** Documentation that renders correctly on GitHub must render correctly here: GFM, alerts, math, heading anchors, relative links, `#gh-dark-mode-only` images. Extensions (figure captions, explicit list numbers) must not break GitHub rendering.
- **Markdown and HTML are equal.** Images, links and headings work the same when written in HTML: links are processed on the rendered HTML, not on Markdown tokens.
- **Perfect typography.** Spacing follows the font size and the document structure. Print gets its own style. One built-in style, no themes; users override it with their own CSS.
- **A PDF of the whole site** may be added later: keep pages self-contained and the print style correct.

## How it works

- `src/cli.js`: command line, `build` and `serve`.
- `src/build.js`: finds files, renders pages, inherits `SUMMARY.md`/`HEADER.md`/`FOOTER.md`, rewrites links to relative ones, collects `<head>` tags, writes `sitemap.xml` and `404.html`, reports broken links and anchors.
- `src/markdown.js`: markdown-it with GitHub alerts, math (GitHub and mdBook syntax, KaTeX at build time), explicit list numbers (`<li value>`), task lists, figures, GitHub-like autolinks.
- `src/serve.js`: development server with live reload (pages poll the build number; no permanent connections).
- `assets/microbook.css`, `assets/microbook.js`: the only style and script, copied to `microbook/` in the built site.
- `docs/`: documentation site that also demonstrates every feature, in English and Russian (`docs/ru/`). Keep both language versions accurate and up to date when changing features, behavior, or usage instructions.

## Rules of the site format

- Every `.md` file becomes `.html`; `README.md` and `index.md` become `index.html` (`index.md` wins). Other files are copied unchanged. Dotfiles, `node_modules` and the output folder are skipped.
- `SUMMARY.md` (sidebar), `HEADER.md` and `FOOTER.md` apply to their folder and below, each inherited separately. A nearer file replaces a farther one; an empty file removes the part.
- `<title>`, `<meta>`, `<link>` and `<style>` in Markdown go to `<head>`. In `SUMMARY.md` they apply to all pages using it; `<title>` there is the site title.
- Front matter keys: `lang`, `sidebar`, `header`, `footer`. Front matter of `SUMMARY.md` is the default for its pages; `microbook.json` is the default for all. `microbook.json` also has `url` (or a `CNAME` file), `title` and `description`.
- Links in the output are relative, so the site works at any path. Only `404.html` uses absolute links, based on the path of `url`.

## Development

```bash
npm install
node src/cli.js serve docs        # http://localhost:3000, rebuilds on changes in docs/ and assets/
node src/cli.js build docs        # → _site
```

Changes in `src/` need a restart of `serve`. Check changes in the browser on the docs site, in both themes, on a narrow screen and in print preview.
