# Code

Code blocks are highlighted at build time, so no extra JavaScript is loaded. Hover over a block to show the copy button.

C++:

```cpp
#include <Arduino.h>

const float MAX_THRUST = 1.0f;

void setup() {
	Serial.begin(115200);
}

float pid(float error, float dt) {
	static float integral = 0, previous = 0;
	integral += error * dt;
	float derivative = (error - previous) / dt;
	previous = error;
	return 0.05f * error + 0.2f * integral + 0.001f * derivative; // TODO: tune
}
```

Python:

```python
import numpy as np

def normalize(q: np.ndarray) -> np.ndarray:
    """Return a unit quaternion."""
    return q / np.linalg.norm(q)

print(normalize(np.array([1.0, 0.0, 0.0, 1.0])))
```

JavaScript:

```js
const response = await fetch('/api/telemetry');
const { altitude, battery } = await response.json();
console.log(`Altitude: ${altitude.toFixed(1)} m, battery: ${battery}%`);
```

Shell:

```bash
git clone https://github.com/example/drone.git
cd drone && make upload PORT=/dev/ttyUSB0
```

JSON, YAML and diff:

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

A block without a language is not highlighted:

```
$ microbook build
Built 20 pages
```

A long line scrolls horizontally: `inline code` stays in the text.

```cpp
float result = someVeryLongFunctionName(firstArgument, secondArgument, thirdArgument, fourthArgument, fifthArgument);
```
