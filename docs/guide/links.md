# Links

Links work as written. microbook does not intercept navigation: every link is an ordinary link. Each row of the table is a working link, with its source on the right:

| Link | Source |
|------|--------|
| [A page in the same folder](code.md) | `[…](code.md)` |
| [A page in another folder](../structure/config.md) | `[…](../structure/config.md)` |
| [A page by absolute path](/guide/math.md) | `[…](/guide/math.md)` |
| [A folder's main page](../structure/) | `[…](../structure/)` |
| [A README](../README.md) | `[…](../README.md)` |
| [An anchor on this page](#anchors) | `[…](#anchors)` |
| [An anchor on another page](markdown.md#tables) | `[…](markdown.md#tables)` |
| [A built page](code.html) | `[…](code.html)` |
| [A file](/files/sample.txt) | `[…](/files/sample.txt)` |
| [An external site](https://github.com) | `[…](https://github.com)` |
| [An email](mailto:user@example.com) | `[…](mailto:user@example.com)` |
| <a href="images.md">An HTML link</a> | `<a href="images.md">…</a>` |

Links to `.md` files become links to `.html` pages, and links to `README.md` or `index.md` become links to their folder. Absolute paths are made relative, so the site works from any folder of a server.

## Anchors

Every heading has an anchor made the same way as on GitHub, including headings in any language:

```markdown
[An anchor on the Russian page](../ru/README.md#возможности)
```

[An anchor on the Russian page](../ru/README.md#возможности)

## Broken links

The build prints a warning for each internal link that leads nowhere, including links to missing anchors. This link is broken on purpose:

```markdown
[A missing page](missing.md)
```

[A missing page](missing.md)

The build reports it:

```
Warning: guide/links.md: broken link missing.md
```
