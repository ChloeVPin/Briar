[Showcase](../README.md) / Components

# Button

A raised control that performs an action. Posture: raised.

<a href="https://briar.vercel.app/docs/components/button"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/button-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/button-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/button-dark.webp"><img src="../media/components/button.webp" width="800" alt="Four buttons, one of each kind. They are pressed with the pointer, and then reached with the Tab key, which draws a ring round them."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/button). This is the source of what is in the picture.

```tsx
'use client';

import { Button } from '@briar-ui/react/button';
import { PlusIcon } from '@briar-ui/react/icons';

export default function ButtonDemo() {
  return (
    <div style={{ display: 'grid', gap: 24, width: 'min(22rem, 100%)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ flex: 1 }}>
          <strong>Summer</strong>
          <div>64 pages, not yet printed</div>
        </div>
        <Button>
          <PlusIcon />
          Add pages
        </Button>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="danger">Delete</Button>
        <Button variant="ghost" style={{ marginInlineStart: 'auto' }}>
          Cancel
        </Button>
        <Button variant="primary">Publish</Button>
      </div>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/button`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Button } from '@briar-ui/react/button';

<Button />
```

## What Briar decides

- Pressing sinks it one pixel in the same frame as the pointer. Only the way back up is eased, over 120 ms.
- Hover makes the edge one step stronger. Nothing moves and nothing changes size.
- Disabled, it loses its face and lies flush with the page. The label stays at 4.5:1.
- Base UI keeps `Button` for buttons, and announces a link in it as one. For a link that looks like a button, put the classes on the link: `briar-control briar-raised briar-button`.

## Beyond Base UI

Everything here is optional. A prop of yours wins over Briar’s.

- `variant`: `default`, `primary`, `danger` or `ghost`. Sets `data-variant`.
- `size`: `sm` (24px), `md` (28px) or `lg` (32px). Sets `data-size`.
- `data-icon-only` makes it a square for a single icon.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Button on base-ui.com](https://base-ui.com/react/components/button)

### Button

A button component that can be used to trigger actions. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `focusableWhenDisabled` | `boolean` | `false` | Whether the button should be focusable when disabled. |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `className` | `string \| ((state: Button.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Button.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Button.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the button is disabled. |

</details>

Before: [Avatar](avatar.md). Next: [Checkbox](checkbox.md).
