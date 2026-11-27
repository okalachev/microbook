# Markdown

microbook supports [GitHub Flavored Markdown](https://github.github.com/gfm/) and any HTML inside it.

## Text

```markdown
Text can be *emphasized*, **strong**, ***both***, ~~struck through~~ or `code`.
Raw HTML works as well: <mark>marked</mark>, <kbd>Ctrl</kbd> + <kbd>C</kbd>,
H<sub>2</sub>O, x<sup>2</sup>, <abbr title="Exchangeable Image File Format">EXIF</abbr>.\
A backslash at the end of a line makes a line break.
```

Text can be *emphasized*, **strong**, ***both***, ~~struck through~~ or `code`.
Raw HTML works as well: <mark>marked</mark>, <kbd>Ctrl</kbd> + <kbd>C</kbd>,
H<sub>2</sub>O, x<sup>2</sup>, <abbr title="Exchangeable Image File Format">EXIF</abbr>.\
A backslash at the end of a line makes a line break.

Addresses become links automatically, as on GitHub. A file name is not a link:

```markdown
https://github.com, www.example.com and user@example.com, but not README.md.
```

https://github.com, www.example.com and user@example.com, but not README.md.

```markdown
> A quote can contain other elements.
>
> > Including nested quotes.
```

> A quote can contain other elements.
>
> > Including nested quotes.

## Lists

Bullet and numbered lists can be nested:

```markdown
- Camera
  - Body
  - Lens
- Camera bag
  1. Memory cards
  2. Spare battery
```

- Camera
  - Body
  - Lens
- Camera bag
  1. Memory cards
  2. Spare battery

Explicit numbers are kept exactly as written, even when they skip or repeat:

```markdown
1. One
2. Two
5. Five
5. Five again
3. Three
```

1. One
2. Two
5. Five
5. Five again
3. Three

A list can start with any number:

```markdown
7. Seven
8. Eight
```

7. Seven
8. Eight

Task lists:

```markdown
- [x] Charge the battery
- [x] Clean the lens
- [ ] Format the memory card
```

- [x] Charge the battery
- [x] Clean the lens
- [ ] Format the memory card

## Tables

Tables are centered. Colons in the separator line align the columns:

```markdown
| Setting | Example | Unit |
|:--------|:-------:|-----:|
| Aperture | f/2.8 | f-stop |
| Shutter | 1/125 | s |
| ISO | 400 | — |
| Focal length | 50 | mm |
```

| Setting | Example | Unit |
|:--------|:-------:|-----:|
| Aperture | f/2.8 | f-stop |
| Shutter | 1/125 | s |
| ISO | 400 | — |
| Focal length | 50 | mm |

The `clean` class removes vertical lines. A Markdown table can't have a class, so it is wrapped in a `<div>`, with blank lines around the table:

```markdown
<div class="clean">

| Mode | Description |
|------|-------------|
| M | Manual exposure |
| A/Av | Aperture priority |
| S/Tv | Shutter priority |

</div>
```

<div class="clean">

| Mode | Description |
|------|-------------|
| M | Manual exposure |
| A/Av | Aperture priority |
| S/Tv | Shutter priority |

</div>

A table wider than the page scrolls horizontally instead of widening the page:

| File | Aperture | Shutter | ISO | Focal length | Camera | Date | Width | Height |
|------|----------|---------|-----|--------------|--------|------|------:|-------:|
| dawn.jpg | f/5.6 | 1/125 s | 200 | 35 mm | A-1 | 06:12 | 6000 | 4000 |
| street.jpg | f/2.8 | 1/500 s | 400 | 50 mm | A-1 | 14:30 | 6000 | 4000 |
| night.jpg | f/1.8 | 1/30 s | 1600 | 35 mm | A-1 | 21:05 | 6000 | 4000 |

## Footnotes

Footnotes work as on GitHub and are collected at the end of the page:

```markdown
Footnotes work as on GitHub.[^gfm] A footnote can be long.[^long]

[^gfm]: See the [GFM specification](https://github.github.com/gfm/).
[^long]: A footnote can be long and contain `code` and *emphasis*.
```

Footnotes work as on GitHub.[^gfm] A footnote can be long.[^long]

[^gfm]: See the [GFM specification](https://github.github.com/gfm/).
[^long]: A footnote can be long and contain `code` and *emphasis*.

## HTML

Any HTML can be used. Markdown works inside an HTML tag when it is separated from the tags by blank lines:

```markdown
<details>
<summary>Show more</summary>

Markdown *works* inside HTML blocks when it is separated by blank lines.

</details>
```

<details>
<summary>Show more</summary>

Markdown *works* inside HTML blocks when it is separated by blank lines.

</details>

```html
<dl>
<dt>Aperture</dt>
<dd>The opening that controls how much light reaches the sensor.</dd>
<dt>Shutter speed</dt>
<dd>The time the sensor is exposed to light.</dd>
</dl>
```

<dl>
<dt>Aperture</dt>
<dd>The opening that controls how much light reaches the sensor.</dd>
<dt>Shutter speed</dt>
<dd>The time the sensor is exposed to light.</dd>
</dl>

A heading written in HTML gets an anchor just like a Markdown one:

```markdown
<h3>A heading in HTML</h3>

[Link to it](#a-heading-in-html)
```

<h3>A heading in HTML</h3>

[Link to it](#a-heading-in-html)

## Horizontal rule

```markdown
---
```

---
