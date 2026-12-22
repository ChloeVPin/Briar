[Showcase](../README.md) / Components

# Toggle Group

Toggles that share edges. Posture: raised.

<a href="https://briar.vercel.app/docs/components/toggle-group"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/toggle-group-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/toggle-group-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/toggle-group-dark.webp"><img src="../media/components/toggle-group.webp" width="800" alt="Three joined buttons, of which one is down. They show one, two or three pages."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/toggle-group). This is the source of what is in the picture.

```tsx
'use client';

import { useState } from 'react';
import { Toggle } from '@briar-ui/react/toggle';
import { ToggleGroup } from '@briar-ui/react/toggle-group';

const views = {
  Cover: ['delta'],
  Spread: ['delta', 'dunes'],
  Pages: ['delta', 'dunes', 'fans'],
};

export default function ToggleGroupDemo() {
  const [view, setView] = useState<(keyof typeof views)[]>(['Spread']);

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 16 }}>
      <ToggleGroup
        aria-label="View"
        value={view}
        onValueChange={(next) => next.length && setView(next)}
      >
        <Toggle value="Cover">Cover</Toggle>
        <Toggle value="Spread">Spread</Toggle>
        <Toggle value="Pages">Pages</Toggle>
      </ToggleGroup>
      <div style={{ display: 'flex', gap: 2 }}>
        {views[view[0]].map((name) => (
          <img
            key={name}
            src={`/earth-studies/${name}-thumb.webp`}
            alt=""
            width={93}
            height={60}
          />
        ))}
      </div>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/toggle-group`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { ToggleGroup } from '@briar-ui/react/toggle-group';

<ToggleGroup />
```

## What Briar decides

- Segments are joined and overlap by one pixel, so no edge is ever doubled.
- Inside a group nothing travels on press. A joined segment cannot sink without tearing the row.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Toggle Group on base-ui.com](https://base-ui.com/react/components/toggle-group)

### ToggleGroup

Provides a shared state to a series of toggle buttons.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string[]` |  | The pressed state of the toggle group represented by an array of the values of all pressed toggle buttons. This is the uncontrolled counterpart of `value`. |
| `value` | `string[]` |  | The pressed state of the toggle group represented by an array of the values of all pressed toggle buttons. This is the controlled counterpart of `defaultValue`. |
| `onValueChange` | `((groupValue: string[], eventDetails: ToggleGroup.ChangeEventDetails) => void)` |  | Callback fired when the pressed states of the toggle group changes. |
| `loopFocus` | `boolean` | `true` | Whether to loop keyboard focus back to the first item when the end of the list is reached while using the arrow keys. |
| `multiple` | `boolean` | `false` | When `false` only one item in the group can be pressed. If any item in the group becomes pressed, the others will become unpressed. When `true` multiple items can be pressed. |
| `disabled` | `boolean` | `false` | Whether the toggle group should ignore user interaction. |
| `orientation` | `Orientation` | `'horizontal'` |  |
| `className` | `string \| ((state: ToggleGroup.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: ToggleGroup.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: ToggleGroup.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the toggle group. `'horizontal' \| 'vertical'` |
| `data-disabled` | Present when the toggle group is disabled. |
| `data-multiple` | Present when the toggle group allows multiple buttons to be in the pressed state at the same time. |

</details>

Before: [Toggle](toggle.md). Next: [Toolbar](toolbar.md).
