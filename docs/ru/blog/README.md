# Блог

Эта папка — подсайт: её собственный `SUMMARY.md` заменяет боковую панель русской версии, а `<title>` в нём меняет название сайта в заголовках страниц. Шапка наследуется из `ru/HEADER.md`, футер — из корня сайта.

- [Второй полёт](second-flight.md)
- [Первый полёт](first-flight.md)

Боковая панель блога сделана из `ru/blog/SUMMARY.md`:

```markdown
<title>Блог microbook</title>
<link rel="stylesheet" href="../../custom.css">

# [Блог](README.md)

- [Второй полёт](second-flight.md)
- [Первый полёт](first-flight.md)

---

[← Документация](../README.md)
```
