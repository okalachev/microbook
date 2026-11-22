# microbook

microbook turns a folder of Markdown files into a static website. Every `.md` file becomes an `.html` page, and every other file is copied as is. The folder structure is kept, and no particular structure is required.

This documentation is itself a microbook site and shows every feature in action, with the source of each example next to it. Its sources are in the `docs/` folder of the repository.

```bash
node src/cli.js build docs   # build into _site
node src/cli.js serve docs   # build, serve on http://localhost:3000 and reload on changes
```

## What is supported

- [GitHub Flavored Markdown](guide/markdown.md), including raw HTML, tables, task lists and footnotes. Explicit list numbers are kept.
- [Syntax highlighting](guide/code.md) with a copy button on every code block.
- [LaTeX math](guide/math.md), with GitHub and mdBook syntax.
- [GitHub alerts](guide/alerts.md), shown with only a color and an icon.
- [Images](guide/images.md): centered by default, aligned with `left` and `right`, zoomed on click, written in Markdown or HTML.
- [Links](guide/links.md) to Markdown pages, files and anchors. Broken internal links are reported at build time.
- [A sidebar, header and footer](structure/layout.md) from `SUMMARY.md`, `HEADER.md` and `FOOTER.md`. Each is inherited separately by subfolders.
- [Light and dark themes](structure/layout.md#theme), a print style, Google site search, `sitemap.xml` and a [404 page](404.md).
