[Showcase](../README.md) / Components

# Toolbar

A strip of controls with one tab stop. Posture: flush.

<a href="https://briar.vercel.app/docs/components/toolbar"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/toolbar-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/toolbar-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/toolbar-dark.webp"><img src="../media/components/toolbar.webp" width="800" alt="A bar with Bold, Italic, a size and a link. They change the sentence under it."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/toolbar). This is the source of what is in the picture.

```tsx
'use client';

import { useState } from 'react';
import { Toggle } from '@briar-ui/react/toggle';
import { Toolbar } from '@briar-ui/react/toolbar';

export default function ToolbarDemo() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [size, setSize] = useState(10);
  const Text = italic ? 'em' : 'span';

  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: 16 }}>
      <Toolbar.Root aria-label="Text">
        <Toolbar.Button render={<Toggle pressed={bold} onPressedChange={setBold} />}>
          Bold
        </Toolbar.Button>
        <Toolbar.Button
          render={<Toggle pressed={italic} onPressedChange={setItalic} />}
        >
          Italic
        </Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Input
          aria-label="Size"
          defaultValue="10 pt"
          onChange={(event) => setSize(parseFloat(event.target.value) || 10)}
        />
        <Toolbar.Separator />
        <Toolbar.Link href="/docs/components/toolbar">Help</Toolbar.Link>
      </Toolbar.Root>
      <Text style={{ fontWeight: bold ? 600 : 400, fontSize: `${size}pt` }}>
        Up by the stream, home along the wall.
      </Text>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/toolbar`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Toolbar } from '@briar-ui/react/toolbar';

<Toolbar.Root>
  <Toolbar.Button />
  <Toolbar.Link />
  <Toolbar.Separator />
  <Toolbar.Group>
    <Toolbar.Button />
    <Toolbar.Button />
  </Toolbar.Group>
  <Toolbar.Input />
</Toolbar.Root>
```

## What Briar decides

- Buttons are quiet by default. The strip’s corner is their corner plus the 4px around them.
- Separators are hairlines that follow the toolbar’s orientation.

## Beyond Base UI

Everything here is optional. A prop of yours wins over Briar’s.

- `Toolbar.Button` defaults to `data-variant="ghost"`. Pass another variant to change it.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Toolbar on base-ui.com](https://base-ui.com/react/components/toolbar)

### Toolbar.Root

A container for grouping a set of controls, such as buttons, toggle groups, or menus. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loopFocus` | `boolean` | `true` | If `true`, using keyboard navigation will wrap focus to the other end of the toolbar once the end is reached. |
| `disabled` | `boolean` |  |  |
| `orientation` | `Toolbar.Root.Orientation` | `'horizontal'` | The orientation of the toolbar. |
| `className` | `string \| ((state: Toolbar.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toolbar.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toolbar.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the toolbar. `'horizontal' \| 'vertical'` |
| `data-disabled` | Present when the toolbar is disabled. |

### Toolbar.Input

A native input element that integrates with Toolbar keyboard navigation. Renders an `<input>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string \| number \| string[]` |  |  |
| `focusableWhenDisabled` | `boolean` | `true` | When `true` the item remains focusable when disabled. |
| `disabled` | `boolean` | `false` | When `true` the item is disabled. |
| `className` | `string \| ((state: Toolbar.Input.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toolbar.Input.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toolbar.Input.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the toolbar. `'horizontal' \| 'vertical'` |
| `data-disabled` | Present when the input is disabled. |
| `data-focusable` | Present when the input remains focusable when disabled. |

### Toolbar.Group

Groups several toolbar items or toggles. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | When `true` all toolbar items in the group are disabled. |
| `className` | `string \| ((state: Toolbar.Group.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toolbar.Group.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toolbar.Group.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the toolbar. `'horizontal' \| 'vertical'` |
| `data-disabled` | Present when the group is disabled. |

### Toolbar.Separator

A separator element accessible to screen readers. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `Orientation` |  | The orientation of the separator. Defaults to the opposite of the toolbar's orientation, so a horizontal toolbar renders vertical separators. |
| `className` | `string \| ((state: Toolbar.Separator.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toolbar.Separator.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toolbar.Separator.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the separator, which is perpendicular to the toolbar. `'horizontal' \| 'vertical'` |

### Toolbar.Button

A button that can be used as-is or as a trigger for other components. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `focusableWhenDisabled` | `boolean` | `true` | When `true` the item remains focusable when disabled. |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `disabled` | `boolean` | `false` | When `true` the item is disabled. |
| `className` | `string \| ((state: Toolbar.Button.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toolbar.Button.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toolbar.Button.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the toolbar. `'horizontal' \| 'vertical'` |
| `data-disabled` | Present when the button is disabled. |
| `data-focusable` | Present when the button remains focusable when disabled. |

### Toolbar.Link

A link component. Renders an `<a>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Toolbar.Link.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toolbar.Link.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: React.DetailedHTMLProps<React.AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>, state: Toolbar.Link.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the toolbar. `'horizontal' \| 'vertical'` |

</details>

Before: [Toggle Group](toggle-group.md). Next: [Tooltip](tooltip.md).
