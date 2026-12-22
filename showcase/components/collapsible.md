[Showcase](../README.md) / Components

# Collapsible

One heading that opens one panel. Posture: flush.

<a href="https://briar.vercel.app/docs/components/collapsible"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/collapsible-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/collapsible-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/collapsible-dark.webp"><img src="../media/components/collapsible.webp" width="800" alt="A heading over a table of contents. Pressing it folds the contents away, and pressing it again brings them back."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/collapsible). This is the source of what is in the picture.

```tsx
'use client';

import { Collapsible } from '@briar-ui/react/collapsible';

const contents = [
  { title: 'Letters', page: 4 },
  { title: 'Dry stone walls', page: 12 },
  { title: 'Above the tree line', page: 28 },
  { title: 'Index', page: 62 },
];

export default function CollapsibleDemo() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 'min(18rem, 100%)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <img src="/earth-studies/delta-thumb.webp" alt="" width={125} height={80} />
        <div>
          <strong>Spring</strong>
          <div>Rivers, 64 pages</div>
        </div>
      </div>
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger>In this issue</Collapsible.Trigger>
        <Collapsible.Panel>
          {contents.map(({ title, page }) => (
            <div key={title} style={{ display: 'flex' }}>
              <span style={{ flex: 1 }}>{title}</span>
              {page}
            </div>
          ))}
        </Collapsible.Panel>
      </Collapsible.Root>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/collapsible`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Collapsible } from '@briar-ui/react/collapsible';

<Collapsible.Root>
  <Collapsible.Trigger />
  <Collapsible.Panel />
</Collapsible.Root>
```

## What Briar decides

- The same disclosure as an accordion item: a leading chevron that turns, and 150 ms of height.
- The panel’s text starts under the label, not under the chevron.

## Beyond Base UI

Everything here is optional. A prop of yours wins over Briar’s.

- `Collapsible.Trigger` adds the chevron. Hide `.briar-disclosure-chevron` to remove it.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Collapsible on base-ui.com](https://base-ui.com/react/components/collapsible)

### Collapsible.Root

Groups all parts of the collapsible. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether the collapsible panel is initially open. To render a controlled collapsible, use the `open` prop instead. |
| `open` | `boolean` |  | Whether the collapsible panel is currently open. To render an uncontrolled collapsible, use the `defaultOpen` prop instead. |
| `onOpenChange` | `((open: boolean, eventDetails: Collapsible.Root.ChangeEventDetails) => void)` |  | Event handler called when the panel is opened or closed. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `className` | `string \| ((state: Collapsible.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Collapsible.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Collapsible.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the collapsible is open. |
| `data-closed` | Present when the collapsible is closed. |
| `data-starting-style` | Present when the collapsible begins animating in. |
| `data-ending-style` | Present when the collapsible is animating out. |

### Collapsible.Trigger

A button that opens and closes the collapsible panel. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `className` | `string \| ((state: Collapsible.Trigger.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Collapsible.Trigger.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Collapsible.Trigger.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-panel-open` | Present when the collapsible panel is open. |

### Collapsible.Panel

A panel with the collapsible contents. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hiddenUntilFound` | `boolean` | `false` | Allows the browser's built-in page search to find and expand the panel contents. Overrides the `keepMounted` prop and uses `hidden="until-found"` to hide the element without removing it from the DOM. |
| `className` | `string \| ((state: Collapsible.Panel.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Collapsible.Panel.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the element in the DOM while the panel is hidden. This prop is ignored when `hiddenUntilFound` is used. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Collapsible.Panel.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the collapsible panel is open. |
| `data-closed` | Present when the collapsible panel is closed. |
| `data-starting-style` | Present when the panel begins animating in. |
| `data-ending-style` | Present when the panel is animating out. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--collapsible-panel-height` | The collapsible panel's height. `number` |
| `--collapsible-panel-width` | The collapsible panel's width. `number` |

</details>

Before: [Checkbox Group](checkbox-group.md). Next: [Combobox](combobox.md).
