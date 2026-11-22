# Alerts

Alerts use [GitHub's syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#alerts): a quote that starts with the type of the alert. They are shown with only a color and an icon, without a word such as "Note", so they look the same in any language.

```markdown
> [!NOTE]
> Useful information that users should know, even when skimming content.

> [!TIP]
> Helpful advice for doing things better or more easily.

> [!IMPORTANT]
> Key information users need to know to achieve their goal.

> [!WARNING]
> Urgent info that needs immediate user attention to avoid problems.

> [!CAUTION]
> Advises about risks or negative outcomes of certain actions.
```

> [!NOTE]
> Useful information that users should know, even when skimming content.

> [!TIP]
> Helpful advice for doing things better or more easily.

> [!IMPORTANT]
> Key information users need to know to achieve their goal.

> [!WARNING]
> Urgent info that needs immediate user attention to avoid problems.

> [!CAUTION]
> Advises about risks or negative outcomes of certain actions.

An alert can contain several paragraphs, lists and code:

````markdown
> [!WARNING]
> Remove the propellers before connecting the battery.
>
> 1. Remove the propellers.
> 2. Connect the battery.
> 3. Run the motor test:
>
> ```bash
> make motor-test
> ```
````

> [!WARNING]
> Remove the propellers before connecting the battery.
>
> 1. Remove the propellers.
> 2. Connect the battery.
> 3. Run the motor test:
>
> ```bash
> make motor-test
> ```

An ordinary quote stays a quote:

```markdown
> Simplicity is prerequisite for reliability.
```

> Simplicity is prerequisite for reliability.
