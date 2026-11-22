# Код

Блоки кода подсвечиваются при сборке, поэтому дополнительный JavaScript не загружается. Наведите курсор на блок, чтобы появилась кнопка копирования.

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

Поддерживаются все языки [highlight.js](https://highlightjs.org). Несколько примеров:

```cpp
#include <Arduino.h>

const float MAX_THRUST = 1.0f;

float pid(float error, float dt) {
	static float integral = 0, previous = 0;
	integral += error * dt;
	float derivative = (error - previous) / dt;
	previous = error;
	return 0.05f * error + 0.2f * integral + 0.001f * derivative; // TODO: подобрать
}
```

```python
import numpy as np

def normalize(q: np.ndarray) -> np.ndarray:
    """Вернуть единичный кватернион."""
    return q / np.linalg.norm(q)

print(normalize(np.array([1.0, 0.0, 0.0, 1.0])))
```

```js
const response = await fetch('/api/telemetry');
const { altitude, battery } = await response.json();
console.log(`Высота: ${altitude.toFixed(1)} м, батарея: ${battery}%`);
```

```bash
git clone https://github.com/example/drone.git
cd drone && make upload PORT=/dev/ttyUSB0
```

```json
{ "url": "https://example.com/", "lang": "ru", "enabled": true }
```

```yaml
motors:
  - pin: 12
    reverse: false
```

```diff
- float kp = 0.1;
+ float kp = 0.05;
```

## Без языка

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

Длинная строка прокручивается по горизонтали и не расширяет страницу:

```cpp
float result = someVeryLongFunctionName(firstArgument, secondArgument, thirdArgument, fourthArgument, fifthArgument);
```
