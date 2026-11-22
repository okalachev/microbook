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
#include <Arduino.h>

const float MAX_THRUST = 1.0f;

float pid(float error, float dt) {
	static float integral = 0, previous = 0;
	integral += error * dt;
	float derivative = (error - previous) / dt;
	previous = error;
	return 0.05f * error + 0.2f * integral + 0.001f * derivative; // TODO: tune
}
```

```python
import numpy as np

def normalize(q: np.ndarray) -> np.ndarray:
    """Return a unit quaternion."""
    return q / np.linalg.norm(q)

print(normalize(np.array([1.0, 0.0, 0.0, 1.0])))
```

```js
const response = await fetch('/api/telemetry');
const { altitude, battery } = await response.json();
console.log(`Altitude: ${altitude.toFixed(1)} m, battery: ${battery}%`);
```

```bash
git clone https://github.com/example/drone.git
cd drone && make upload PORT=/dev/ttyUSB0
```

```json
{ "url": "https://example.com/", "lang": "en", "enabled": true }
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

## Without a language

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
