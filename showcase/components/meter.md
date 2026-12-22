[Showcase](../README.md) / Components

# Meter

A reading within a known range. Posture: recessed.

<a href="https://briar.vercel.app/docs/components/meter"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/components/meter-dark.webp"><img src="../media/components/meter.webp" width="800" alt="Three meters of copies sold: Winter 91%, Spring 61% and Summer 22%."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/meter). This is the source of what is in the picture.

```tsx
'use client';

import { Meter } from '@briar-ui/react/meter';

const issues = [
  { name: 'Winter', sold: 91 },
  { name: 'Spring', sold: 61 },
  { name: 'Summer', sold: 22 },
];

export default function MeterDemo() {
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <strong>Copies sold</strong>
      {issues.map(({ name, sold }) => (
        <Meter.Root key={name} value={sold}>
          <Meter.Label>{name}</Meter.Label>
          <Meter.Value />
          <Meter.Track>
            <Meter.Indicator />
          </Meter.Track>
        </Meter.Root>
      ))}
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/meter`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Meter } from '@briar-ui/react/meter';

<Meter.Root>
  <Meter.Label />
  <Meter.Track>
    <Meter.Indicator />
  </Meter.Track>
  <Meter.Value />
</Meter.Root>
```

## What Briar decides

- The same recessed track as a slider, with no thumb.
- A meter is a reading, so it shows its value at once. It does not animate.
- The value is set in tabular figures, so it does not jitter as it changes.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Meter on base-ui.com](https://base-ui.com/react/components/meter)

### Meter.Root

Groups all parts of the meter and provides the value for screen readers. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | Required | The current value. |
| `aria-valuetext` | `string` |  | A string value that provides a user-friendly name for `aria-valuenow`, the current value of the meter. |
| `getAriaValueText` | `((formattedValue: string, value: number) => string)` |  | A function that returns a string value that provides a human-readable text alternative for `aria-valuenow`, the current value of the meter. |
| `locale` | `Intl.LocalesArgument` |  | The locale used by `Intl.NumberFormat` when formatting the value. Defaults to the user's runtime locale. |
| `min` | `number` | `0` | The minimum value |
| `max` | `number` | `100` | The maximum value |
| `format` | `Intl.NumberFormatOptions` |  | Options to format the value. |
| `className` | `string \| ((state: Meter.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Meter.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Meter.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Meter.Value

A text element displaying the current value. Renders a `<span>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `((formattedValue: string, value: number) => React.ReactNode) \| null` |  |  |
| `className` | `string \| ((state: Meter.Value.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Meter.Value.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Meter.Value.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Meter.Indicator

Visualizes the position of the value along the range. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Meter.Indicator.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Meter.Indicator.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Meter.Indicator.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Meter.Track

Contains the meter indicator and represents the entire range of the meter. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Meter.Track.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Meter.Track.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Meter.Track.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Meter.Label

An accessible label for the meter. Renders a `<span>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Meter.Label.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Meter.Label.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Meter.Label.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

</details>

Before: [Menubar](menubar.md). Next: [Navigation Menu](navigation-menu.md).
