# Site structure

Microbook needs no particular structure: Markdown files can be in any folders, and the built site has the same folders.

This documentation is built from such a folder:

```
docs/
├── book.json           optional settings
├── SUMMARY.md          sidebar for the whole site
├── HEADER.md           header for the whole site
├── FOOTER.md           footer for the whole site
├── README.md           → index.html
├── 404.md              → 404.html
├── guide/
│   ├── README.md       → guide/index.html
│   ├── markdown.md     → guide/markdown.html
│   └── images/…        copied as is
├── blog/
│   ├── SUMMARY.md      its own sidebar for blog/
│   └── …
└── ru/               the Russian translation
    ├── SUMMARY.md      Russian sidebar
    ├── HEADER.md       Russian header; the footer is inherited
    ├── README.md       → ru/index.html
    ├── guide/…
    └── blog/…
```

Every `.md` file becomes a page, whether or not it is linked from anywhere. A page that is not linked from anywhere is hidden: only those who know its address can open it.

The main page of a folder is `README.md` or `index.md`. When a folder has both, `index.md` is used.

- [Sidebar, header and footer](layout.md)
- [Configuration](config.md)
- [Custom CSS and JavaScript](custom.md)
