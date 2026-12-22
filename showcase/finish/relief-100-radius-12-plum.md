[Showcase](../README.md) / Finish

# Set the finish

Press a button. Each one is a link to this page with that setting, so it works without a script.

<table><tr><td>Relief</td><td><a href="relief-0-radius-12-plum.md"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/keys/relief-0-dark.webp"><img src="../media/keys/relief-0.webp" width="64" alt="Relief None"></picture></a> <a href="relief-20-radius-12-plum.md"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/keys/relief-20-dark.webp"><img src="../media/keys/relief-20.webp" width="64" alt="Relief 20%"></picture></a> <a href="relief-100-radius-12-plum.md"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/keys/relief-100-down-dark.webp"><img src="../media/keys/relief-100-down.webp" width="64" alt="Relief Full, chosen"></picture></a></td></tr><tr><td>Radius</td><td><a href="relief-100-radius-0-plum.md"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/keys/radius-0-dark.webp"><img src="../media/keys/radius-0.webp" width="64" alt="Radius 0"></picture></a> <a href="relief-100-radius-6-plum.md"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/keys/radius-6-dark.webp"><img src="../media/keys/radius-6.webp" width="64" alt="Radius 6px"></picture></a> <a href="relief-100-radius-12-plum.md"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/keys/radius-12-down-dark.webp"><img src="../media/keys/radius-12-down.webp" width="64" alt="Radius 12px, chosen"></picture></a></td></tr><tr><td>Accent</td><td><a href="relief-100-radius-12-blue.md"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/keys/blue-dark.webp"><img src="../media/keys/blue.webp" width="36" alt="Accent Blue"></picture></a> <a href="relief-100-radius-12-green.md"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/keys/green-dark.webp"><img src="../media/keys/green.webp" width="36" alt="Accent Green"></picture></a> <a href="relief-100-radius-12-plum.md"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/keys/plum-down-dark.webp"><img src="../media/keys/plum-down.webp" width="36" alt="Accent Plum, chosen"></picture></a> <a href="relief-100-radius-12-rose.md"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/keys/rose-dark.webp"><img src="../media/keys/rose.webp" width="36" alt="Accent Rose"></picture></a> <a href="relief-100-radius-12-ink.md"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/keys/ink-dark.webp"><img src="../media/keys/ink.webp" width="36" alt="Accent Ink"></picture></a></td></tr></table>

<picture><source media="(prefers-color-scheme: dark)" srcset="../media/finish/relief-100-radius-12-plum-dark.webp"><img src="../media/finish/relief-100-radius-12-plum.webp" width="800" alt="Fields, tabs, buttons and a menu with 100% relief, a radius of 12 pixels and plum for the accent."></picture>

The rule that does it. Paste it after the stylesheet.

```css
:root {
  --briar-relief: 1;
  --briar-radius: 12px;
  --briar-accent: #8d53c7;
  --briar-accent-ink: light-dark(#7c42b4, #bd93e8);
}
```

The [live site](https://briar.vercel.app) has every step between, and [Tokens](https://briar.vercel.app/docs/tokens) has the rest of the knobs.
