# Markdown

microbook supports [GitHub Flavored Markdown](https://github.github.com/gfm/) and any HTML inside it. Each example below shows its source and then the result.

## Text

```markdown
Text can be *emphasized*, **strong**, ***both***, ~~struck through~~ or `code`.
Raw HTML works as well: <mark>marked</mark>, <kbd>Ctrl</kbd> + <kbd>C</kbd>,
H<sub>2</sub>O, x<sup>2</sup>, <abbr title="Inertial Measurement Unit">IMU</abbr>.\
A backslash at the end of a line makes a line break.
```

Text can be *emphasized*, **strong**, ***both***, ~~struck through~~ or `code`.
Raw HTML works as well: <mark>marked</mark>, <kbd>Ctrl</kbd> + <kbd>C</kbd>,
H<sub>2</sub>O, x<sup>2</sup>, <abbr title="Inertial Measurement Unit">IMU</abbr>.\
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
- Frame
  - Arms
  - Motor mounts
- Electronics
  1. Flight controller
  2. Motor drivers
```

- Frame
  - Arms
  - Motor mounts
- Electronics
  1. Flight controller
  2. Motor drivers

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
- [x] Assemble the frame
- [x] Flash the firmware
- [ ] Calibrate the IMU
```

- [x] Assemble the frame
- [x] Flash the firmware
- [ ] Calibrate the IMU

## Tables

Tables are centered. Colons in the separator line align the columns:

```markdown
| Motor       | Rotation | Pin | Thrust, g |
|:------------|:--------:|----:|----------:|
| Front left  |    ↺     |  12 |       312 |
| Front right |    ↻     |  13 |       308 |
| Rear left   |    ↻     |  14 |       315 |
| Rear right  |    ↺     |  15 |       310 |
```

| Motor       | Rotation | Pin | Thrust, g |
|:------------|:--------:|----:|----------:|
| Front left  |    ↺     |  12 |       312 |
| Front right |    ↻     |  13 |       308 |
| Rear left   |    ↻     |  14 |       315 |
| Rear right  |    ↺     |  15 |       310 |

The `clean` class removes vertical lines. A Markdown table can't have a class, so it is wrapped in a `<div>`, with blank lines around the table:

```markdown
<div class="clean">

| Mode | Description          |
|------|----------------------|
| RAW  | Direct motor control |
| ACRO | Angular rate control |
| STAB | Stabilized flight    |

</div>
```

<div class="clean">

| Mode | Description          |
|------|----------------------|
| RAW  | Direct motor control |
| ACRO | Angular rate control |
| STAB | Stabilized flight    |

</div>

A table wider than the page scrolls horizontally instead of widening the page:

| Parameter | Roll | Pitch | Yaw | Description | Units | Default | Minimum | Maximum |
|-----------|------|-------|-----|-------------|-------|---------|---------|---------|
| P | 0.05 | 0.05 | 0.3 | Proportional gain | – | 0.05 | 0 | 10 |
| I | 0.2 | 0.2 | 0.0 | Integral gain | 1/s | 0.2 | 0 | 10 |
| D | 0.001 | 0.001 | 0.0 | Derivative gain | s | 0.001 | 0 | 1 |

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
<dt>Roll</dt>
<dd>Rotation around the longitudinal axis.</dd>
<dt>Pitch</dt>
<dd>Rotation around the lateral axis.</dd>
</dl>
```

<dl>
<dt>Roll</dt>
<dd>Rotation around the longitudinal axis.</dd>
<dt>Pitch</dt>
<dd>Rotation around the lateral axis.</dd>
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
