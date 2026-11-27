# Code

Code blocks are highlighted at build time, so no extra JavaScript is loaded. Hover over a block to show the copy button.

A code block starts with three backticks and the name of the language:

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

Inline code is written between single backticks: `` `inline code` `` gives `inline code`.

## Languages

All languages of [highlight.js](https://highlightjs.org) are supported. Some examples:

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
    """Scale image values to the range 0–1."""
    return image / 255.0

print(normalize_image(np.array([0, 128, 255])))
```

```js
const response = await fetch('/api/camera/settings');
const { aperture, shutter, iso } = await response.json();
console.log(`f/${aperture}, 1/${shutter}s, ISO ${iso}`);
```

```bash
git clone https://github.com/example/photo-catalog.git
cd photo-catalog && npm run import -- ./photos
```

```json
{ "url": "https://example.com/", "lang": "en", "enabled": true }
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

A block without a language is not highlighted:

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

## Long lines

A long line scrolls horizontally instead of widening the page:

```cpp
float result = someVeryLongFunctionName(firstArgument, secondArgument, thirdArgument, fourthArgument, fifthArgument);
```
