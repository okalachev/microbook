# Изображения

Изображение, которое является единственным элементом абзаца, выравнивается по центру. Нажмите на него, чтобы увеличить; нажмите ещё раз или прокрутите страницу, чтобы вернуть исходный размер.

Картинки для русской версии лежат в английской части сайта и подключаются оттуда по относительному пути.

```markdown
![Минималистичный горный пейзаж](../../guide/images/image.svg)
```

![Минималистичный горный пейзаж](../../guide/images/image.svg)

Заголовок (title) Markdown-изображения становится подписью:

```markdown
![Минималистичный горный пейзаж](../../guide/images/image.svg "Спокойный горный пейзаж")
```

![Минималистичный горный пейзаж](../../guide/images/image.svg "Спокойный горный пейзаж")

Несколько изображений в одном абзаце стоят рядом:

```markdown
![](../../guide/images/image.svg) ![](../../guide/images/image.svg)
```

![](../../guide/images/image.svg) ![](../../guide/images/image.svg)

Изображение внутри текста остаётся в строке:

```markdown
Изображение внутри текста остаётся в строке: ![](../../favicon.svg) вот так.
```

Изображение внутри текста остаётся в строке: ![](../../favicon.svg) вот так.

## Изображения в HTML

Изображение, написанное в HTML, работает точно так же, а его атрибуты, например `width`, сохраняются:

```html
<img src="../../guide/images/image.svg" alt="Минималистичный горный пейзаж" width="320">
```

<img src="../../guide/images/image.svg" alt="Минималистичный горный пейзаж" width="320">

Элемент `figure` с подписью можно написать явно:

```html
<figure>
<img src="../../guide/images/image.svg" alt="Минималистичный горный пейзаж" width="240">
<figcaption>Изображение с подписью в HTML</figcaption>
</figure>
```

<figure>
<img src="../../guide/images/image.svg" alt="Минималистичный горный пейзаж" width="240">
<figcaption>Изображение с подписью в HTML</figcaption>
</figure>

## Выравнивание

Чтобы поставить изображение к левому или правому краю, а не по центру, задайте ему класс `left` или `right`. Изображение остаётся отдельным блоком: текст его не обтекает, в отличие от `align="left"`. Markdown-изображению нельзя задать класс, поэтому такие изображения пишутся в HTML.

```html
<img src="../../guide/images/image.svg" alt="Минималистичный горный пейзаж" width="240" class="left">
```

<img src="../../guide/images/image.svg" alt="Минималистичный горный пейзаж" width="240" class="left">

```html
<img src="../../guide/images/image.svg" alt="Минималистичный горный пейзаж" width="240" class="right">
```

<img src="../../guide/images/image.svg" alt="Минималистичный горный пейзаж" width="240" class="right">

## Отключение увеличения

Чтобы изображение не увеличивалось по клику, задайте ему класс `no-zoom`:

```html
<img src="../../guide/images/image.svg" alt="Минималистичный горный пейзаж" width="240" class="no-zoom">
```

<img src="../../guide/images/image.svg" alt="Минималистичный горный пейзаж" width="240" class="no-zoom">

## Пути

Путь может быть относительным, от страницы, или абсолютным, от корня сайта. Абсолютные пути при сборке становятся относительными, поэтому сайт работает из любой папки на сервере:

```markdown
![](/guide/images/image.svg)
```

![](/guide/images/image.svg)

## Тёмная тема

Как на GitHub, изображение можно показывать только в светлой или только в тёмной теме. Переключите тему кнопкой ◐, чтобы увидеть, как меняются изображения:

```markdown
![](../../guide/images/banner-light.svg#gh-light-mode-only)
![](../../guide/images/banner-dark.svg#gh-dark-mode-only)
```

![](../../guide/images/banner-light.svg#gh-light-mode-only)
![](../../guide/images/banner-dark.svg#gh-dark-mode-only)

То же самое с `<picture>`:

```html
<picture>
<source media="(prefers-color-scheme: dark)" srcset="../../guide/images/banner-dark.svg">
<img src="../../guide/images/banner-light.svg" alt="Баннер">
</picture>
```

<picture>
<source media="(prefers-color-scheme: dark)" srcset="../../guide/images/banner-dark.svg">
<img src="../../guide/images/banner-light.svg" alt="Баннер">
</picture>
