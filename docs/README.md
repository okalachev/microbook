
microbook turns a folder of Markdown files into a static website. Every `.md` file becomes an `.html` page, and every other file is copied as is. The folder structure is kept, and no particular structure is required.


This documentation is itself a microbook site and shows every feature in action. Its sources are in the `docs/` folder of the repository. This index page is rendered from `README.md`.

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

Install microbook:

```bash
npm install -g microbook
```

Build the site from the current folder and start a local server:

```bash
microbook serve
```

To build the site without starting a server, run `microbook build`.
