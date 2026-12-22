[Showcase](../README.md) / Components

# Progress

How far a task has got. Posture: recessed.

<a href="https://briar.vercel.app/docs/components/progress"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/progress-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/progress-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/progress-dark.webp"><img src="../media/components/progress.webp" width="800" alt="Two bars. One has reached 41 pages of 64, and the other runs without an end in sight."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/progress). This is the source of what is in the picture.

```tsx
'use client';

import { Progress } from '@briar-ui/react/progress';

export default function ProgressDemo() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <strong>Autumn, on its way to the printer</strong>
      <Progress.Root value={41} max={64}>
        <Progress.Label>Sending pages</Progress.Label>
        <Progress.Value>{(_, page) => `${page} of 64`}</Progress.Value>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
      <Progress.Root value={null}>
        <Progress.Label>Checking colours</Progress.Label>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/progress`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Progress } from '@briar-ui/react/progress';

<Progress.Root>
  <Progress.Label />
  <Progress.Track>
    <Progress.Indicator />
  </Progress.Track>
  <Progress.Value />
</Progress.Root>
```

## What Briar decides

- Progress arrives in steps. A 200 ms linear move joins them.
- When the length is unknown a segment crosses the track. Under reduced motion the bar fills the track and breathes instead.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Progress on base-ui.com](https://base-ui.com/react/components/progress)

### Progress.Root

Groups all parts of the progress bar and provides the task completion status to screen readers. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` | Required | The current value. The component is indeterminate when value is `null`. |
| `aria-valuetext` | `string` |  | A string value that provides a user-friendly name for `aria-valuenow`, the current value of the progress bar. |
| `getAriaValueText` | `((formattedValue: string, value: number \| null) => string)` |  | Accepts a function which returns a string value that provides a human-readable text alternative for the current value of the progress bar. |
| `locale` | `Intl.LocalesArgument` |  | The locale used by `Intl.NumberFormat` when formatting the value. Defaults to the user's runtime locale. |
| `min` | `number` | `0` | The minimum value. |
| `max` | `number` | `100` | The maximum value. |
| `format` | `Intl.NumberFormatOptions` |  | Options to format the value. |
| `className` | `string \| ((state: Progress.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Progress.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Progress.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-complete` | Present when the progress has completed. |
| `data-indeterminate` | Present when the progress is in indeterminate state. |
| `data-progressing` | Present while the progress is progressing. |

### Progress.Value

A text element displaying the current value. Renders a `<span>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `((formattedValue: string \| null, value: number \| null) => React.ReactNode) \| null` |  |  |
| `className` | `string \| ((state: Progress.Value.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Progress.Value.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Progress.Value.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-complete` | Present when the progress has completed. |
| `data-indeterminate` | Present when the progress is in indeterminate state. |
| `data-progressing` | Present while the progress is progressing. |

### Progress.Indicator

Visualizes the completion status of the task. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Progress.Indicator.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Progress.Indicator.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Progress.Indicator.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-complete` | Present when the progress has completed. |
| `data-indeterminate` | Present when the progress is in indeterminate state. |
| `data-progressing` | Present while the progress is progressing. |

### Progress.Track

Contains the progress bar indicator. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Progress.Track.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Progress.Track.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Progress.Track.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-complete` | Present when the progress has completed. |
| `data-indeterminate` | Present when the progress is in indeterminate state. |
| `data-progressing` | Present while the progress is progressing. |

### Progress.Label

An accessible label for the progress bar. Renders a `<span>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Progress.Label.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Progress.Label.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Progress.Label.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-complete` | Present when the progress has completed. |
| `data-indeterminate` | Present when the progress is in indeterminate state. |
| `data-progressing` | Present while the progress is progressing. |

</details>

Before: [Preview Card](preview-card.md). Next: [Radio](radio.md).
