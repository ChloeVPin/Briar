[Showcase](../README.md) / Components

# Toggle

A button that stays down. Posture: raised.

<a href="https://briar.vercel.app/docs/components/toggle"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/toggle-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/toggle-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/toggle-dark.webp"><img src="../media/components/toggle.webp" width="800" alt="Eight topics. The ones that are pressed stay down."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/toggle). This is the source of what is in the picture.

```tsx
'use client';

import { Toggle } from '@briar-ui/react/toggle';

const topics = ['Rivers', 'Birds', 'Maps', 'Moss', 'Walks', 'Food', 'Letters', 'Stars'];

export default function ToggleDemo() {
  return (
    <div style={{ width: 'min(18rem, 100%)' }}>
      <strong>What do you like to read about?</strong>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
        {topics.map((topic) => (
          <Toggle key={topic} defaultPressed={topic === 'Rivers' || topic === 'Food'}>
            {topic}
          </Toggle>
        ))}
      </div>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/toggle`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Toggle } from '@briar-ui/react/toggle';

<Toggle />
```

## What Briar decides

- On is the pressed posture, kept. There is no separate “selected” style to learn.
- Takes `data-variant="ghost"` and `data-size`, like a button.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Toggle on base-ui.com](https://base-ui.com/react/components/toggle)

### Toggle

A two-state button that can be on or off. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` |  | A unique string that identifies the toggle when used inside a toggle group. |
| `defaultPressed` | `boolean` | `false` | Whether the toggle button is currently pressed. This is the uncontrolled counterpart of `pressed`. |
| `pressed` | `boolean` |  | Whether the toggle button is currently pressed. This is the controlled counterpart of `defaultPressed`. |
| `onPressedChange` | `((pressed: boolean, eventDetails: Toggle.ChangeEventDetails) => void)` |  | Callback fired when the pressed state is changed. |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `className` | `string \| ((state: Toggle.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toggle.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toggle.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-pressed` | Present when the toggle button is pressed. |
| `data-disabled` | Present when the toggle button is disabled. |

</details>

Before: [Toast](toast.md). Next: [Toggle Group](toggle-group.md).
