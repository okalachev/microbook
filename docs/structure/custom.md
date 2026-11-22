# Custom CSS and JavaScript

<style>
  .counter { font: inherit; padding: .5rem 1rem; border: 2px solid var(--tip); border-radius: .5rem; color: var(--tip); background: none; cursor: pointer; }
</style>

CSS and JavaScript are added with ordinary tags right in Markdown. Tags in a page apply to that page:

```html
<style>
  .counter { border: 2px solid var(--tip); color: var(--tip); }
</style>

<button class="counter">Clicked 0 times</button>

<script>
  const button = document.querySelector('.counter');
  let count = 0;
  button.onclick = () => button.textContent = `Clicked ${++count} times`;
</script>
```

The result:

<button class="counter">Clicked 0 times</button>

<script>
  const button = document.querySelector('.counter');
  let count = 0;
  button.onclick = () => button.textContent = `Clicked ${++count} times`;
</script>

To add CSS or JavaScript to the whole site, put the tags at the start of `SUMMARY.md`. This site links `custom.css` there:

```html
<link rel="stylesheet" href="custom.css">
```

## Overriding the style

microbook has a single built-in style. Override what you need in your own CSS. Colors and sizes are CSS variables:

```css
:root {
  --link: light-dark(#8250df, #d2a8ff);  /* light and dark theme */
  --content: 50rem;                      /* width of the content */
  --sidebar: 20rem;                      /* width of the sidebar */
}
```
