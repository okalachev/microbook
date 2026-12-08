# Images

An image that stands alone in a paragraph is centered. Click it to zoom in; click again or scroll to zoom out.

```markdown
![Minimal mountain landscape](images/image.svg)
```

![Minimal mountain landscape](images/image.svg)

The title of a Markdown image becomes its caption:

```markdown
![Minimal mountain landscape](images/image.svg "A quiet mountain scene")
```

![Minimal mountain landscape](images/image.svg "A quiet mountain scene")

Several images in one paragraph stand side by side:

```markdown
![](images/image.svg) ![](images/image.svg)
```

![](images/image.svg) ![](images/image.svg)

An image inside text stays inline:

```markdown
An image inside text stays inline: ![](../favicon.svg) like this.
```

An image inside text stays inline: ![](../favicon.svg) like this.

## HTML images

An image written in HTML behaves exactly the same, and its attributes such as `width` are kept:

```html
<img src="images/image.svg" alt="Minimal mountain landscape" width="320">
```

<img src="images/image.svg" alt="Minimal mountain landscape" width="320">

A `figure` with a caption can be written explicitly:

```html
<figure>
<img src="images/image.svg" alt="Minimal mountain landscape" width="240">
<figcaption>A figure written in HTML</figcaption>
</figure>
```

<figure>
<img src="images/image.svg" alt="Minimal mountain landscape" width="240">
<figcaption>A figure written in HTML</figcaption>
</figure>

## Alignment

To put an image at the left or the right edge instead of the center, give it the class `left` or `right`. The image stays a separate block: text does not wrap around it, unlike `align="left"`. A Markdown image can't have a class, so these images are written in HTML.

```html
<img src="images/image.svg" alt="Minimal mountain landscape" width="240" class="left">
```

<img src="images/image.svg" alt="Minimal mountain landscape" width="240" class="left">

```html
<img src="images/image.svg" alt="Minimal mountain landscape" width="240" class="right">
```

<img src="images/image.svg" alt="Minimal mountain landscape" width="240" class="right">

## Disabling zoom

Give an image the class `no-zoom` to turn zoom off for it:

```html
<img src="images/image.svg" alt="Minimal mountain landscape" width="240" class="no-zoom">
```

<img src="images/image.svg" alt="Minimal mountain landscape" width="240" class="no-zoom">

## Paths

Paths can be relative to the page or absolute from the site root. Absolute paths are made relative at build time, so the site works from any folder of a server:

```markdown
![](/guide/images/image.svg)
```

![](/guide/images/image.svg)

## Dark mode

Like on GitHub, an image can be shown only in the light or only in the dark theme. Switch the theme with the ◐ button to see the images change:

```markdown
![](images/banner-light.svg#gh-light-mode-only)
![](images/banner-dark.svg#gh-dark-mode-only)
```

![](images/banner-light.svg#gh-light-mode-only)
![](images/banner-dark.svg#gh-dark-mode-only)

The same with `<picture>`:

```html
<picture>
<source media="(prefers-color-scheme: dark)" srcset="images/banner-dark.svg">
<img src="images/banner-light.svg" alt="Banner">
</picture>
```

<picture>
<source media="(prefers-color-scheme: dark)" srcset="images/banner-dark.svg">
<img src="images/banner-light.svg" alt="Banner">
</picture>
