[Showcase](../README.md) / Components

# Separator

A hairline between two things. Posture: flush.

<a href="https://briar.vercel.app/docs/components/separator"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/components/separator-dark.webp"><img src="../media/components/separator.webp" width="800" alt="A hairline under a title, and two upright ones between three facts."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/separator). This is the source of what is in the picture.

```tsx
'use client';

import { Separator } from '@briar-ui/react/separator';

export default function SeparatorDemo() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div>
        <strong>Spring</strong>
        <div>Rivers, seen from orbit</div>
      </div>
      <Separator />
      <div style={{ display: 'flex', gap: 12 }}>
        <span>64 pages</span>
        <Separator orientation="vertical" />
        <span>170 × 240 mm</span>
        <Separator orientation="vertical" />
        <span>3,000 copies</span>
      </div>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/separator`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Separator } from '@briar-ui/react/separator';

<Separator />
```

## What Briar decides

- One pixel, black at 10%, or white at 10% in the dark scheme. Prefer space to a line where space will do.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Separator on base-ui.com](https://base-ui.com/react/components/separator)

### Separator

A separator element accessible to screen readers. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `Orientation` | `'horizontal'` | The orientation of the separator. |
| `className` | `string \| ((state: Separator.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Separator.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Separator.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the separator. `'horizontal' \| 'vertical'` |

</details>

Before: [Select](select.md). Next: [Slider](slider.md).
