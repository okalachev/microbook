# Код

Подсветка кода срабатывает при сборке сайта, а не в браузере. Наведите курсор на блок кода, чтобы появилась кнопка копирования.

Блок кода начинается с трёх обратных кавычек и названия языка:

````markdown
```cpp
void setup() {
	Serial.begin(115200);
}
```
````

```cpp
void setup() {
	Serial.begin(115200);
}
```

Код внутри текста пишется между одиночными обратными кавычками: `` `код в тексте` `` даёт `код в тексте`.

## Языки

Поддерживаются все языки [highlight.js](https://highlightjs.org). Примеры:

```cpp
#include <cmath>

float exposureValue(float aperture, float shutterSeconds, float iso) {
	return std::log2(aperture * aperture / shutterSeconds) -
		std::log2(iso / 100.0f);
}
```

```python
import numpy as np

def normalize_image(image: np.ndarray) -> np.ndarray:
    """Привести значения пикселей к диапазону 0–1."""
    return image / 255.0

print(normalize_image(np.array([0, 128, 255])))
```

```js
const response = await fetch('/api/camera/settings');
const { aperture, shutter, iso } = await response.json();
console.log(`f/${aperture}, 1/${shutter} с, ISO ${iso}`);
```

```bash
git clone https://github.com/example/photo-catalog.git
cd photo-catalog && npm run import -- ./photos
```

```json
{ "url": "https://example.com/", "lang": "ru", "enabled": true }
```

```yaml
camera:
  aperture: 2.8
  shutter: 125
  iso: 400
```

```diff
- int iso = 200;
+ int iso = 400;
```

Блок без языка не подсвечивается:

````markdown
```
$ microbook build
Built 20 pages
```
````

```
$ microbook build
Built 20 pages
```

## Длинные строки

Длинная строка прокручивается по горизонтали:

```cpp
float result = someVeryLongFunctionName(firstArgument, secondArgument, thirdArgument, fourthArgument, fifthArgument);
```
