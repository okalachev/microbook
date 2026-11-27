# Alerts

Alerts use [GitHub's syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#alerts): a quote block that starts with the type of the alert. They are shown with only a color and an icon, so they look the same in any language.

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
> Turn the camera off before changing lenses.
>
> 1. Press the lens release button.
> 2. Remove the lens and cover the camera mount.
> 3. Attach the other lens until it clicks.
>
> ```bash
> exiftool -ExposureTime -FNumber photo.jpg
> ```
````

> [!WARNING]
> Turn the camera off before changing lenses.
>
> 1. Press the lens release button.
> 2. Remove the lens and cover the camera mount.
> 3. Attach the other lens until it clicks.
>
> ```bash
> exiftool -ExposureTime -FNumber photo.jpg
> ```

An ordinary quote stays a quote:

```markdown
> Simplicity is prerequisite for reliability.
```

> Simplicity is prerequisite for reliability.
