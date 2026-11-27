# Math

Formulas are written in LaTeX and rendered at build time with [KaTeX](https://katex.org).

## GitHub syntax

Inline math goes between dollar signs:

```markdown
The exposure value is $EV = \log_2(N^2 / t)$, where $N$ is the f-number and $t$ is the shutter time in seconds.
```

The exposure value is $EV = \log_2(N^2 / t)$, where $N$ is the f-number and $t$ is the shutter time in seconds.

A dollar sign followed by a digit is not math. To put math right next to a dollar sign, use `` $`…`$ ``:

```markdown
A 50 mm lens costs $500 and a memory card $20. The ratio between adjacent full-stop apertures is $`\sqrt{2}`$.
```

A 50 mm lens costs $500 and a memory card $20. The ratio between adjacent full-stop apertures is $`\sqrt{2}`$.

Display math goes between double dollar signs:

```markdown
$$
EV_{100} = \log_2\left(\frac{N^2}{t}\right) - \log_2\left(\frac{ISO}{100}\right)
$$
```

$$
EV_{100} = \log_2\left(\frac{N^2}{t}\right) - \log_2\left(\frac{ISO}{100}\right)
$$

Or into a `math` code block:

````markdown
```math
\text{FOV} = 2 \arctan\left(\frac{w}{2f}\right)
```
````

```math
\text{FOV} = 2 \arctan\left(\frac{w}{2f}\right)
```

## mdBook syntax

The syntax of mdBook's MathJax support works too. As in mdBook, backslashes are doubled:

```markdown
Inline \\( a^2 + b^2 = c^2 \\) and display:

\\[
R = \begin{pmatrix}
\cos\psi & -\sin\psi & 0 \\\\
\sin\psi & \cos\psi & 0 \\\\
0 & 0 & 1
\end{pmatrix}
\\]
```

Inline \\( a^2 + b^2 = c^2 \\) and display:

\\[
R = \begin{pmatrix}
\cos\psi & -\sin\psi & 0 \\\\
\sin\psi & \cos\psi & 0 \\\\
0 & 0 & 1
\end{pmatrix}
\\]

## More examples

```markdown
$$
\begin{aligned}
H &= \frac{L t}{N^2} \\
EV &= \log_2\left(\frac{N^2}{t}\right) - \log_2\left(\frac{ISO}{100}\right)
\end{aligned}
$$
```

$$
\begin{aligned}
H &= \frac{L t}{N^2} \\
EV &= \log_2\left(\frac{N^2}{t}\right) - \log_2\left(\frac{ISO}{100}\right)
\end{aligned}
$$

A long formula scrolls horizontally on a narrow screen:

$$
f(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + a_4 x^4 + a_5 x^5 + a_6 x^6 + a_7 x^7 + a_8 x^8 + a_9 x^9 + a_{10} x^{10} + a_{11} x^{11} + a_{12} x^{12}
$$
