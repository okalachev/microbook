# Writing pages

A page is a Markdown file. It is rendered the same way GitHub renders it, so documentation that looks right on GitHub also looks right here.

The page title comes from the first `# Heading` followed by the site title, which is set in `SUMMARY.md`. A page can set its own full title and description with ordinary HTML tags anywhere in the file:

```html
<title>A custom title</title>
<meta name="description" content="What this page is about.">
```

Leave a blank line after such tags: in Markdown, an HTML block ends at the first blank line.

Every heading gets a GitHub-style anchor, and hovering over a heading shows a `#` link to it.

## Topics

- [Markdown](markdown.md): text, lists, tables, footnotes and HTML.
- [Code](code.md): syntax highlighting and copying.
- [Math](math.md): LaTeX formulas.
- [Alerts](alerts.md): notes and warnings.
- [Images](images.md): figures, captions, alignment, zoom and dark mode.
- [Links](links.md): pages, files and anchors.
- [Typography](typography.md): how ordinary text looks.
