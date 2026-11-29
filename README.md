<p align=center><big><b>Microbook</b> — a minimalist static site generator.</big></p>

<p align=center><img align=center src="docs/logo.svg" width=150></p>

- Any folder structure: every `.md` file becomes a page, every other file is copied.
- GitHub Flavored Markdown with alerts, math, footnotes, task lists and any HTML.
- Sidebar, header and footer from `SUMMARY.md`, `HEADER.md` and `FOOTER.md`, inherited by subfolders. Several languages or subsites live in one project.
- Syntax highlighting and LaTeX rendered at build time.
- Light and dark themes, print style, image zoom, code copying, Google site search, `sitemap.xml`, 404 page.
- Broken internal links and anchors are reported.

## Usage

Install Microbook:

```bash
npm install -g microbook
```

Then run:

```bash
microbook build [source] [--out _site]
microbook serve [source] [--out _site] [--port 3000]
```

`build` turns the source folder (`.` by default) into a static site in `_site`.
`serve` builds the site, serves it and reloads open pages when files change.

The output folder can also be set with the `MICROBOOK_OUT` environment variable, and the port with `MICROBOOK_PORT`.

The [documentation](docs/README.md) is itself a Microbook site that demonstrates every feature. To work on Microbook, clone the repository, run `npm install`, and view the documentation with `npm run serve`.
