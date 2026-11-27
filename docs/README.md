<big class=center>**Microbook** — a minimalist static site generator.</big>

<img class=logo src="logo.svg" width=150>

Microbook turns a folder of Markdown files into a static website. <nobr>Every `.md`file</nobr> becomes <nobr>an `.html` page</nobr>, and every other file is copied as is. The folder structure is kept, and no particular structure is required.

## What is supported

- [GitHub Flavored Markdown](guide/markdown.md), including raw HTML, tables, task lists and footnotes.
- [Syntax highlighting](guide/code.md) with a copy button on every code block.
- [LaTeX math](guide/math.md), with GitHub and mdBook syntax.
- [GitHub alerts](guide/alerts.md), shown with a color and an icon.
- [Images](guide/images.md): centered by default, aligned with `left` and `right`, zoomed on click, written in Markdown or HTML.
- [Links](guide/links.md) to Markdown pages, files and anchors. Broken internal links are reported at build time.
- [A sidebar, header and footer](structure/layout.md) from `SUMMARY.md`, `HEADER.md` and `FOOTER.md`. Each is inherited separately by subfolders.
- [Light and dark themes](structure/layout.md#theme), a print style, Google site search, `sitemap.xml` and a [404 page](404.md).

## Usage

Install Microbook:

```bash
npm install -g microbook
```

Build the site from the current folder and start a local server:

```bash
microbook serve
```

To build the site without starting a server, run `microbook build`.
