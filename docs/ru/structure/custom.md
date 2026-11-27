# Свои CSS и JavaScript

<style>
  .counter { font: inherit; padding: .5rem 1rem; border: 2px solid var(--tip); border-radius: .5rem; color: var(--tip); background: none; cursor: pointer; }
</style>

CSS и JavaScript добавляются обычными тегами прямо в Markdown. Теги на странице действуют на эту страницу:

```html
<style>
  .counter { border: 2px solid var(--tip); color: var(--tip); }
</style>

<button class="counter">Нажато 0 раз</button>

<script>
  const button = document.querySelector('.counter');
  let count = 0;
  button.onclick = () => button.textContent = `Нажато ${++count} раз`;
</script>
```

Результат:

<button class="counter">Нажато 0 раз</button>

<script>
  const button = document.querySelector('.counter');
  let count = 0;
  button.onclick = () => button.textContent = `Нажато ${++count} раз`;
</script>

Чтобы добавить CSS или JavaScript на весь сайт, поставьте теги в начало `SUMMARY.md`. Этот сайт подключает там `custom.css`:

```html
<link rel="stylesheet" href="../custom.css">
```

## Переопределение стиля

У microbook один встроенный стиль. Вы можете добавить необходимые переопределения в собственном CSS. Цвета и размеры заданы CSS-переменными:

```css
:root {
  --link: light-dark(#8250df, #d2a8ff);  /* светлая и тёмная тема */
  --content: 50rem;                      /* ширина содержимого */
  --sidebar: 20rem;                      /* ширина боковой панели */
}
```
