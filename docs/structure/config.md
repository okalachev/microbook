# Configuration

Most things are found from the files themselves. What can't be guessed is set in three places, from the most specific to the most general:

1. The front matter of a page.
2. The front matter of the `SUMMARY.md` that applies to the page.
3. `microbook.json` in the root of the source folder.

## Front matter

Front matter is a block of `key: value` lines at the very start of a file:

```markdown
---
lang: en
sidebar: false
---

# Page
```

| Key | Meaning |
|-----|---------|
| `lang` | Language of the page, for `<html lang>`. |
| `sidebar: false` | Do not show the sidebar on this page. |
| `header: false` | Do not show the header on this page. |
| `footer: false` | Do not show the footer on this page. |

Front matter of `SUMMARY.md` applies to all pages that use it: this site sets `lang: en` in the root `SUMMARY.md` and `lang: ru` in `ru/SUMMARY.md`.

## Title, description and other tags

`<title>`, `<meta>`, `<link>` and `<style>` written in Markdown go to the page's `<head>`. Written in `SUMMARY.md`, they apply to all pages that use it:

```html
<title>My book</title>
<meta name="description" content="A book about photography.">
<link rel="stylesheet" href="custom.css">
```

`<title>` in `SUMMARY.md` is the site title. A page's title is its first heading followed by the site title, unless the page has its own `<title>`. A `<meta>` with the same name in a page replaces the one from `SUMMARY.md`.

A page with `<meta name="robots" content="noindex">` is left out of `sitemap.xml`. This site has such a page, `structure/hidden.md`, which is not linked from anywhere.

## microbook.json

`microbook.json` is optional (comments are supported). It holds what can't be set elsewhere, and defaults for the rest:

```json
{
  "url": "https://example.com/", // published site address
  "title": "My book",
  "description": "A book about photography.",
  "lang": "en",
  "cleanUrls": true,
  "ignore": ["drafts/", "**/*.draft.md"]
}
```

`url` is the address of the published site. It is needed for `sitemap.xml` and for limiting search to the site. Instead of `url`, a `CNAME` file, as used by GitHub Pages, works too.

`cleanUrls` makes links point to `page` instead of `page.html`. The host must serve `page.html` at `/page`, as Firebase Hosting (`cleanUrls`), Netlify and GitHub Pages do; otherwise such links are broken.

`ignore` is an array of paths or patterns (`*`, `?`, `**`) relative to the source root for files and folders to leave out of the site.

## Favicon

`favicon.svg`, `favicon.png` or `favicon.ico` in the root of the source folder is used as the site icon.
