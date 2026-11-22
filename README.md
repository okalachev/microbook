# microbook

A minimal static site generator for Markdown documentation, in the spirit of mdBook but simpler and more flexible.

- Any folder structure: every `.md` file becomes a page, every other file is copied.
- GitHub Flavored Markdown with alerts, math, footnotes, task lists and any HTML.
- Sidebar, header and footer from `SUMMARY.md`, `HEADER.md` and `FOOTER.md`, inherited by subfolders. Several languages or subsites live in one project.
- Syntax highlighting and LaTeX rendered at build time.
- Light and dark themes, print style, image zoom, code copying, Google site search, `sitemap.xml`, 404 page.
- Broken internal links and anchors are reported.

## Usage

Requires Node.js 20 or newer.

```bash
npm install
node src/cli.js build [source] [--out _site]
node src/cli.js serve [source] [--out _site] [--port 3000]
```

`serve` builds the site, serves it and reloads open pages when files change.

The output folder can also be set with the `MICROBOOK_OUT` environment variable, and the port with `PORT`.

The [documentation](docs/README.md) is itself a microbook site that demonstrates every feature. Build it with `npm run build` or view it with `npm run serve`.
