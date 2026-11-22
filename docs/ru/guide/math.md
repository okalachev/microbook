# Формулы

Формулы пишутся на LaTeX и отрисовываются при сборке с помощью [KaTeX](https://katex.org).

## Синтаксис GitHub

Формула в строке пишется между знаками доллара:

```markdown
Тяга пропеллера $T = k_T \omega^2$, где $\omega$ — угловая скорость.
```

Тяга пропеллера $T = k_T \omega^2$, где $\omega$ — угловая скорость.

Знак доллара, за которым идёт цифра, формулой не считается. Чтобы поставить формулу вплотную к знаку доллара, используйте `` $`…`$ ``:

```markdown
Мотор стоит $5, а рама $10. Диагональ равна $`\sqrt{2}`$.
```

Мотор стоит $5, а рама $10. Диагональ равна $`\sqrt{2}`$.

Выключная формула пишется между двойными знаками доллара:

```markdown
$$
u(t) = K_p e(t) + K_i \int_0^t e(\tau)\,d\tau + K_d \frac{de(t)}{dt}
$$
```

$$
u(t) = K_p e(t) + K_i \int_0^t e(\tau)\,d\tau + K_d \frac{de(t)}{dt}
$$

Или в блок кода `math`:

````markdown
```math
\mathbf{q} = \cos\frac{\theta}{2} + \left(x\,\mathbf{i} + y\,\mathbf{j} + z\,\mathbf{k}\right)\sin\frac{\theta}{2}
```
````

```math
\mathbf{q} = \cos\frac{\theta}{2} + \left(x\,\mathbf{i} + y\,\mathbf{j} + z\,\mathbf{k}\right)\sin\frac{\theta}{2}
```

## Синтаксис mdBook

Синтаксис поддержки MathJax из mdBook тоже работает, поэтому книга переезжает с mdBook без изменений. Как и в mdBook, обратные косые черты удваиваются:

```markdown
В строке \\( a^2 + b^2 = c^2 \\) и выключная:

\\[
R = \begin{pmatrix}
\cos\psi & -\sin\psi & 0 \\\\
\sin\psi & \cos\psi & 0 \\\\
0 & 0 & 1
\end{pmatrix}
\\]
```

В строке \\( a^2 + b^2 = c^2 \\) и выключная:

\\[
R = \begin{pmatrix}
\cos\psi & -\sin\psi & 0 \\\\
\sin\psi & \cos\psi & 0 \\\\
0 & 0 & 1
\end{pmatrix}
\\]

## Ещё примеры

```markdown
$$
\begin{aligned}
\dot{\mathbf{v}} &= \frac{1}{m} \mathbf{F} - \mathbf{g} \\
\dot{\boldsymbol{\omega}} &= I^{-1} \left( \boldsymbol{\tau} - \boldsymbol{\omega} \times I \boldsymbol{\omega} \right)
\end{aligned}
$$
```

$$
\begin{aligned}
\dot{\mathbf{v}} &= \frac{1}{m} \mathbf{F} - \mathbf{g} \\
\dot{\boldsymbol{\omega}} &= I^{-1} \left( \boldsymbol{\tau} - \boldsymbol{\omega} \times I \boldsymbol{\omega} \right)
\end{aligned}
$$

Длинная формула на узком экране прокручивается по горизонтали:

$$
f(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + a_4 x^4 + a_5 x^5 + a_6 x^6 + a_7 x^7 + a_8 x^8 + a_9 x^9 + a_{10} x^{10} + a_{11} x^{11} + a_{12} x^{12}
$$
