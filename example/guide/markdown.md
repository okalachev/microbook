# Markdown

microbook supports [GitHub Flavored Markdown](https://github.github.com/gfm/) and any HTML inside it.

## Text

Text can be *emphasized*, **strong**, ***both***, ~~struck through~~ or `code`. Raw HTML works as well: <mark>marked</mark>, <kbd>Ctrl</kbd> + <kbd>C</kbd>, H<sub>2</sub>O, x<sup>2</sup>, <abbr title="Inertial Measurement Unit">IMU</abbr>.\
A backslash at the end of a line makes a line break.

Addresses become links automatically: https://github.com, www.example.com and user@example.com. A file name such as README.md is not a link.

> A quote can contain other elements.
>
> > Including nested quotes.

## Lists

Bullet and numbered lists can be nested:

- Frame
  - Arms
  - Motor mounts
- Electronics
  1. Flight controller
  2. Motor drivers

Explicit numbers are kept exactly as written, even when they skip or repeat:

1. One
2. Two
5. Five
5. Five again
3. Three

A list can start with any number:

7. Seven
8. Eight

Task lists:

- [x] Assemble the frame
- [x] Flash the firmware
- [ ] Calibrate the IMU

## Tables

| Motor | Rotation | Pin | Thrust, g |
|:------|:--------:|----:|----------:|
| Front left | ↺ | 12 | 312 |
| Front right | ↻ | 13 | 308 |
| Rear left | ↻ | 14 | 315 |
| Rear right | ↺ | 15 | 310 |

A wide table scrolls horizontally instead of widening the page:

| Parameter | Roll | Pitch | Yaw | Description | Units | Default | Minimum | Maximum |
|-----------|------|-------|-----|-------------|-------|---------|---------|---------|
| P | 0.05 | 0.05 | 0.3 | Proportional gain | – | 0.05 | 0 | 10 |
| I | 0.2 | 0.2 | 0.0 | Integral gain | 1/s | 0.2 | 0 | 10 |
| D | 0.001 | 0.001 | 0.0 | Derivative gain | s | 0.001 | 0 | 1 |

## Footnotes

Footnotes work as on GitHub.[^gfm] They are collected at the end of the page.[^long]

[^gfm]: See the [GFM specification](https://github.github.com/gfm/).
[^long]: A footnote can be long and contain `code` and *emphasis*.

## HTML

Any HTML can be used, for example a collapsible block:

<details>
<summary>Show more</summary>

Markdown works inside HTML blocks when it is separated by blank lines.

</details>

Or a definition list:

<dl>
<dt>Roll</dt>
<dd>Rotation around the longitudinal axis.</dd>
<dt>Pitch</dt>
<dd>Rotation around the lateral axis.</dd>
</dl>

<h3>A heading in HTML</h3>

An HTML heading gets an anchor just like a Markdown one: [link to it](#a-heading-in-html).

---

A horizontal rule is above this paragraph.
