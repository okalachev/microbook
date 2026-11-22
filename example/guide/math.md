# Math

Formulas are written in LaTeX and rendered at build time with [KaTeX](https://katex.org).

## GitHub syntax

Inline math goes between dollar signs: the thrust of a propeller is $T = k_T \omega^2$, where $\omega$ is the angular velocity. A dollar sign followed by a digit is not math, so you can still write that a motor costs $5 and a frame $10. To write a dollar sign next to math, use `` $`…`$ ``: $`\sqrt{2}`$.

Display math goes between double dollar signs:

$$
u(t) = K_p e(t) + K_i \int_0^t e(\tau)\,d\tau + K_d \frac{de(t)}{dt}
$$

Or into a `math` code block:

```math
\mathbf{q} = \cos\frac{\theta}{2} + \left(x\,\mathbf{i} + y\,\mathbf{j} + z\,\mathbf{k}\right)\sin\frac{\theta}{2}
```

## mdBook syntax

The syntax of mdBook's MathJax support also works: inline \\( a^2 + b^2 = c^2 \\) and display:

\\[
R = \begin{pmatrix}
\cos\psi & -\sin\psi & 0 \\\\
\sin\psi & \cos\psi & 0 \\\\
0 & 0 & 1
\end{pmatrix}
\\]

## More examples

$$
\begin{aligned}
\dot{\mathbf{v}} &= \frac{1}{m} \mathbf{F} - \mathbf{g} \\
\dot{\boldsymbol{\omega}} &= I^{-1} \left( \boldsymbol{\tau} - \boldsymbol{\omega} \times I \boldsymbol{\omega} \right)
\end{aligned}
$$

A long formula scrolls horizontally on a narrow screen:

$$
f(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + a_4 x^4 + a_5 x^5 + a_6 x^6 + a_7 x^7 + a_8 x^8 + a_9 x^9 + a_{10} x^{10} + a_{11} x^{11} + a_{12} x^{12}
$$
