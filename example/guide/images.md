# Images

An image that stands alone in a paragraph is centered. Click it to zoom in; click again or scroll to zoom out.

![Quadcopter diagram](images/diagram.svg)

The title of a Markdown image becomes its caption:

![Quadcopter diagram](images/diagram.svg "Rotors spinning clockwise are green")

## HTML images

An image written in HTML behaves exactly the same, and its attributes such as `width` are kept:

<img src="images/diagram.svg" alt="Quadcopter diagram" width="320">

A `figure` with a caption can be written explicitly:

<figure>
<img src="images/diagram.svg" alt="Quadcopter diagram" width="240">
<figcaption>A figure written in HTML</figcaption>
</figure>

Several images in one paragraph stand side by side:

![](images/diagram.svg) ![](images/diagram.svg)

An image inside text stays inline: ![](../favicon.svg) like this.

## Alignment

To put an image at the left or the right edge instead of the center, give it the class `left` or `right`. The image stays a separate block: text does not wrap around it, unlike `align="left"`.

<img src="images/diagram.svg" alt="Quadcopter diagram" width="240" class="left">

<img src="images/diagram.svg" alt="Quadcopter diagram" width="240" class="right">

## Paths

Paths can be relative to the page, `images/diagram.svg`, or absolute from the site root, `/guide/images/diagram.svg`. Absolute paths are made relative at build time, so the site works from any folder:

![](/guide/images/diagram.svg)

## Dark mode

Like on GitHub, an image can be shown only in the light or only in the dark theme. Switch the theme to see the images change:

![](images/banner-light.svg#gh-light-mode-only)
![](images/banner-dark.svg#gh-dark-mode-only)

The same with `<picture>`:

<picture>
<source media="(prefers-color-scheme: dark)" srcset="images/banner-dark.svg">
<img src="images/banner-light.svg" alt="Banner">
</picture>
