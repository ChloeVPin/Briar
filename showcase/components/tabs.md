[Showcase](../README.md) / Components

# Tabs

Panels that share one place. Posture: flush.

<a href="https://briar.vercel.app/docs/components/tabs"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/tabs-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/tabs-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/tabs-dark.webp"><img src="../media/components/tabs.webp" width="800" alt="Three tabs that share one place. Each one pressed shows its own story."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/tabs). This is the source of what is in the picture.

```tsx
'use client';

import { Tabs } from '@briar-ui/react/tabs';

const sections = [
  { name: 'Essays', title: 'Rivers, seen from orbit', page: 4, picture: 'delta' },
  { name: 'Walks', title: 'Above the tree line', page: 28, picture: 'fans' },
  { name: 'Letters', title: 'More about sand', page: 62, picture: 'dunes' },
];

export default function TabsDemo() {
  return (
    <Tabs.Root defaultValue="Walks" style={{ width: 'min(20rem, 100%)' }}>
      <Tabs.List aria-label="Sections">
        {sections.map(({ name }) => (
          <Tabs.Tab key={name} value={name}>
            {name}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator />
      </Tabs.List>
      {sections.map(({ name, title, page, picture }) => (
        <Tabs.Panel key={name} value={name} style={{ paddingTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <img src={`/earth-studies/${picture}-thumb.webp`} alt="" width={100} />
            <div>
              <strong>{title}</strong>
              <div>Page {page}</div>
            </div>
          </div>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/tabs`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Tabs } from '@briar-ui/react/tabs';

<Tabs.Root>
  <Tabs.List>
    <Tabs.Tab />
    <Tabs.Indicator />
  </Tabs.List>
  <Tabs.Panel />
</Tabs.Root>
```

## What Briar decides

- The active tab is marked by an indicator and by colour. Its weight never changes, so no tab ever moves.

## Internal motion

The indicator slides to the tab you chose. It is off until `--briar-internal-motion` is 1. [See it off and on](https://briar.vercel.app/docs/internal-motion).

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Tabs on base-ui.com](https://base-ui.com/react/components/tabs)

### Tabs.Root

Groups the tabs and the corresponding panels. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `Tabs.Tab.Value` | `0` | The default value. Use when the component is not controlled. When the value is `null`, no Tab will be active. |
| `value` | `Tabs.Tab.Value` |  | The value of the currently active `Tab`. Use when the component is controlled. When the value is `null`, no Tab will be active. |
| `onValueChange` | `((value: Tabs.Tab.Value, eventDetails: Tabs.Root.ChangeEventDetails) => void)` |  | Callback invoked when new value is being set. The event `reason` is `'none'` for user-initiated changes, such as a click or keyboard navigation; `'initial'` for the first automatic selection or fallback in uncontrolled roots when `defaultValue` is omitted or `undefined`, including when the implicit initial value is disabled or missing; `'disabled'` for automatic fallback when the selected tab becomes disabled in uncontrolled roots; or `'missing'` for automatic fallback when the selected tab is removed, or when an explicit `defaultValue` never matches a mounted tab in uncontrolled roots. For automatic changes, the selected value can be `null` when no enabled Tab is available as a fallback. Automatic changes cannot be canceled; calling `eventDetails.cancel()` for `'initial'`, `'disabled'`, or `'missing'` has no effect. |
| `orientation` | `Tabs.Root.Orientation` | `'horizontal'` | The component orientation (layout flow direction). |
| `className` | `string \| ((state: Tabs.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Tabs.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Tabs.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the tabs. `'horizontal' \| 'vertical'` |
| `data-activation-direction` | Indicates the direction of the activation (based on the previous active tab). `'left' \| 'right' \| 'up' \| 'down' \| 'none'` |

### Tabs.List

Groups the individual tab buttons. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activateOnFocus` | `boolean` | `false` | Whether to automatically change the active tab on arrow key focus. Otherwise, tabs will be activated using Enter or Space key press. |
| `loopFocus` | `boolean` | `true` | Whether to loop keyboard focus back to the first item when the end of the list is reached while using the arrow keys. |
| `className` | `string \| ((state: Tabs.List.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Tabs.List.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Tabs.List.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the tabs. `'horizontal' \| 'vertical'` |
| `data-activation-direction` | Indicates the direction of the activation (based on the previous active tab). `'left' \| 'right' \| 'up' \| 'down' \| 'none'` |

### Tabs.Panel

A panel displayed when the corresponding tab is active. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Tabs.Tab.Value` | Required | The value of the TabPanel. It will be shown when the Tab with the corresponding value is active. |
| `className` | `string \| ((state: Tabs.Panel.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Tabs.Panel.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the HTML element in the DOM while the panel is hidden. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Tabs.Panel.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the tabs. `'horizontal' \| 'vertical'` |
| `data-activation-direction` | Indicates the direction of the activation (based on the previous active tab). `'left' \| 'right' \| 'up' \| 'down' \| 'none'` |
| `data-hidden` | Present when the panel is hidden. |
| `data-index` | Indicates the index of the tab panel. |
| `data-starting-style` | Present when the panel begins animating in. |
| `data-ending-style` | Present when the panel is animating out. |

### Tabs.Indicator

A visual indicator that can be styled to match the position of the currently active tab. Renders a `<span>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `renderBeforeHydration` | `boolean` | `false` | Whether to render itself before React hydrates. This minimizes the time that the indicator isn't visible after server-side rendering. |
| `className` | `string \| ((state: Tabs.Indicator.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Tabs.Indicator.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Tabs.Indicator.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the tabs. `'horizontal' \| 'vertical'` |
| `data-activation-direction` | Indicates the direction of the activation (based on the previous active tab). `'left' \| 'right' \| 'up' \| 'down' \| 'none'` |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--active-tab-bottom` | Indicates the distance on the bottom side from the parent's container if the tab is active. `number` |
| `--active-tab-height` | Indicates the height of the tab if it is active. `number` |
| `--active-tab-left` | Indicates the distance on the left side from the parent's container if the tab is active. `number` |
| `--active-tab-right` | Indicates the distance on the right side from the parent's container if the tab is active. `number` |
| `--active-tab-top` | Indicates the distance on the top side from the parent's container if the tab is active. `number` |
| `--active-tab-width` | Indicates the width of the tab if it is active. `number` |

### Tabs.Tab

An individual interactive tab button that toggles the corresponding panel. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Tabs.Tab.Value` | Required | The value of the Tab. |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `disabled` | `boolean` |  | Whether the Tab is disabled. If a first Tab on a `<Tabs.List>` is disabled, it won't initially be selected. Instead, the next enabled Tab will be selected. However, it does not work like this during server-side rendering, as it is not known during pre-rendering which Tabs are disabled. To work around it, ensure that `defaultValue` or `value` on `<Tabs.Root>` is set to an enabled Tab's value. |
| `className` | `string \| ((state: Tabs.Tab.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Tabs.Tab.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Tabs.Tab.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the tabs. `'horizontal' \| 'vertical'` |
| `data-disabled` | Present when the tab is disabled. |
| `data-activation-direction` | Indicates the direction of the activation (based on the previous active tab). `'left' \| 'right' \| 'up' \| 'down' \| 'none'` |
| `data-active` | Present when the tab is active. |

</details>

Before: [Switch](switch.md). Next: [Toast](toast.md).
