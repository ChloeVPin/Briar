[Showcase](../README.md) / Components

# Accordion

Stacked headings that each open a panel. Posture: flush.

<a href="https://briar.vercel.app/docs/components/accordion"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/accordion-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/accordion-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/accordion-dark.webp"><img src="../media/components/accordion.webp" width="800" alt="Three headings. Each one pressed opens its panel and closes the one before."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/accordion). This is the source of what is in the picture.

```tsx
'use client';

import { Accordion } from '@briar-ui/react/accordion';

const questions = [
  { title: 'Subscriptions', answer: 'Four issues a year. Stop whenever you like.' },
  { title: 'Delivery', answer: 'Posted the week it is printed, to any address.' },
  { title: 'Back issues', answer: 'Every issue stays in print. Order it by season.' },
];

export default function AccordionDemo() {
  return (
    <Accordion.Root defaultValue={['Delivery']} style={{ width: 'min(20rem, 100%)' }}>
      {questions.map(({ title, answer }) => (
        <Accordion.Item key={title} value={title}>
          <Accordion.Header>
            <Accordion.Trigger>{title}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{answer}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/accordion`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Accordion } from '@briar-ui/react/accordion';

<Accordion.Root>
  <Accordion.Item>
    <Accordion.Header>
      <Accordion.Trigger />
    </Accordion.Header>
    <Accordion.Panel />
  </Accordion.Item>
</Accordion.Root>
```

## What Briar decides

- Flush with the page: hairlines between the items and nothing else.
- The chevron leads and turns a quarter, as the platform’s own `<details>` does. It turns inside a fixed box, so the heading never moves.
- A panel opens and closes over 150 ms. Under reduced motion it is simply open or shut.
- Nothing changes on hover. Only opening or closing a panel moves what is below it.

## Beyond Base UI

Everything here is optional. A prop of yours wins over Briar’s.

- `Accordion.Trigger` adds the chevron. Hide `.briar-disclosure-chevron` to remove it.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Accordion on base-ui.com](https://base-ui.com/react/components/accordion)

### Accordion.Root

Groups all parts of the accordion. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `Value[]` |  | The uncontrolled value of the item(s) that should be initially expanded. To render a controlled accordion, use the `value` prop instead. |
| `value` | `Value[]` |  | The controlled value of the item(s) that should be expanded. To render an uncontrolled accordion, use the `defaultValue` prop instead. |
| `onValueChange` | `((value: Value[], eventDetails: Accordion.Root.ChangeEventDetails) => void)` |  | Event handler called when an accordion item is expanded or collapsed. Provides the new value as an argument. |
| `hiddenUntilFound` | `boolean` | `false` | Allows the browser's built-in page search to find and expand the panel contents. Overrides the `keepMounted` prop and uses `hidden="until-found"` to hide the element without removing it from the DOM. |
| `loopFocus` | `boolean` |  | Deprecated following the [APG guidance update](https://github.com/w3c/aria-practices/pull/3434) to remove roving focus. This prop no longer affects keyboard focus behavior. |
| `multiple` | `boolean` | `false` | Whether multiple items can be open at the same time. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `orientation` | `Orientation` | `'vertical'` | Deprecated following the [APG guidance update](https://github.com/w3c/aria-practices/pull/3434) to remove roving focus. This prop no longer affects keyboard focus behavior. |
| `className` | `string \| ((state: Accordion.Root.State<Value>) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Accordion.Root.State<Value>) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the element in the DOM while the panel is closed. This prop is ignored when `hiddenUntilFound` is used. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Accordion.Root.State<Value>) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the accordion. |
| `data-disabled` | Present when the accordion is disabled. |

### Accordion.Trigger

A button that opens and closes the corresponding panel. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `className` | `string \| ((state: Accordion.Trigger.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Accordion.Trigger.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Accordion.Trigger.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-panel-open` | Present when the accordion panel is open. |
| `data-disabled` | Present when the accordion item is disabled. |
| `data-index` | Indicates the index of the accordion item. `number` |

### Accordion.Item

Groups an accordion header with the corresponding panel. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `any` |  | A unique value that identifies this accordion item. If no value is provided, a unique ID will be generated automatically. Use when controlling the accordion programmatically, or to set an initial open state. |
| `onOpenChange` | `((open: boolean, eventDetails: Accordion.Item.ChangeEventDetails) => void)` |  | Event handler called when the panel is opened or closed. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `className` | `string \| ((state: Accordion.Item.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Accordion.Item.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Accordion.Item.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the accordion item is open. |
| `data-disabled` | Present when the accordion item is disabled. |
| `data-index` | Indicates the index of the accordion item. `number` |

### Accordion.Header

A heading that labels the corresponding panel. Renders an `<h3>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Accordion.Header.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Accordion.Header.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Accordion.Header.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the accordion item is open. |
| `data-disabled` | Present when the accordion item is disabled. |
| `data-index` | Indicates the index of the accordion item. `number` |

### Accordion.Panel

A collapsible panel with the accordion item contents. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hiddenUntilFound` | `boolean` | `false` | Allows the browser's built-in page search to find and expand the panel contents. Overrides the `keepMounted` prop and uses `hidden="until-found"` to hide the element without removing it from the DOM. |
| `className` | `string \| ((state: Accordion.Panel.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Accordion.Panel.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the element in the DOM while the panel is closed. This prop is ignored when `hiddenUntilFound` is used. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Accordion.Panel.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the accordion panel is open. |
| `data-orientation` | Indicates the orientation of the accordion. |
| `data-disabled` | Present when the accordion item is disabled. |
| `data-index` | Indicates the index of the accordion item. `number` |
| `data-starting-style` | Present when the panel begins animating in. |
| `data-ending-style` | Present when the panel is animating out. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--accordion-panel-height` | The accordion panel's height. `number` |
| `--accordion-panel-width` | The accordion panel's width. `number` |

</details>

Before: [Tooltip](tooltip.md). Next: [Alert Dialog](alert-dialog.md).
