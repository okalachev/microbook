# Sidebar, header, footer

A page has up to three parts besides its content:

| File | Shown in | When it is missing |
|------|----------|--------------------|
| `SUMMARY.md` | the sidebar on the left | no sidebar |
| `HEADER.md` | the header at the top | no header |
| `FOOTER.md` | the footer at the bottom | no footer |

Each file applies to the pages of its folder and all subfolders. A subfolder can have its own file, which replaces the parent's for that subfolder and below. The three files are inherited separately: [the Russian section](../ru/README.md) has its own sidebar and header but uses the footer of the whole site.

An empty file removes its part: [this section](../bare/README.md) has an empty `SUMMARY.md` and so has no sidebar.

## Sidebar

`SUMMARY.md` is ordinary Markdown, and its content goes to the sidebar as is. The sidebar is styled for a table of contents, written as a numbered or bullet list of any depth, but anything else works too: headings, paragraphs, rules, `<details>` and HTML. The link to the current page is highlighted. A link without a target, `[Chapter]()`, is a placeholder for a chapter that is not written yet: it is shown muted and can't be clicked.

```markdown
# [My book](README.md)

1. [Introduction](intro.md)
2. [Assembly](assembly/README.md)
   1. [Frame](assembly/frame.md)
   2. [Motors](assembly/motors.md)
   3. [Calibration]()

## Appendix

- [Glossary](glossary.md)

---

Any text, for example a copyright notice.
```

The ☰ button hides or shows the sidebar. On a narrow screen the sidebar is hidden and the button shows it over the content.

## Header and footer

The header and the footer are not fixed and scroll with the page. In the header, a paragraph and a list are laid out in a row, which makes a simple navigation bar:

```markdown
[![](logo.svg) My project](README.md)

- [Docs](docs/README.md)
- [Blog](blog/README.md)
```

## Theme

The theme follows the system setting. The ◐ button switches between the light and the dark theme, and the choice is remembered. When the choice matches the system setting again, the page goes back to following the system.

## Search

The search field opens Google with the query limited to this site. The site address is taken from `url` in `book.json` or from the `CNAME` file. Without them, the address the page is opened from is used.

## Printing

Pages are printed with the browser's usual print dialog. The printout contains only the content: no sidebar, header, footer or buttons. Addresses of external links are printed after their text, and code blocks wrap long lines.
