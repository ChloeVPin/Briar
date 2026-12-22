[Showcase](../README.md) / Components

# Input

A recessed well for a line of text. Posture: recessed.

<a href="https://briar.vercel.app/docs/components/input"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/input-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/input-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/input-dark.webp"><img src="../media/components/input.webp" width="800" alt="An address is typed into a field beside a button."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/input). This is the source of what is in the picture.

```tsx
'use client';

import { Button } from '@briar-ui/react/button';
import { Input } from '@briar-ui/react/input';

export default function InputDemo() {
  return (
    <div style={{ width: 'min(20rem, 100%)' }}>
      <strong>Hear when the next issue is out</strong>
      <div>One letter a season, and nothing else.</div>
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <Input
          type="email"
          placeholder="you@example.com"
          aria-label="Your email address"
          style={{ flex: 1 }}
        />
        <Button>Subscribe</Button>
      </div>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/input`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Input } from '@briar-ui/react/input';

<Input />
```

## What Briar decides

- Its edge reaches 3:1 against the page on its own, because the edge is what identifies a field.
- The focus ring sits on the edge, two pixels wide, and never changes the size of the field.
- Under a coarse pointer the text is 16px, so iOS does not zoom the page on focus.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Input on base-ui.com](https://base-ui.com/react/components/input)

### Input

A native input element that automatically works with [Field](https://base-ui.com/react/components/field). Renders an `<input>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string \| number \| string[]` |  | The default value of the input. Use when uncontrolled. |
| `value` | `string \| string[] \| number` |  | The value of the input. Use when controlled. |
| `onValueChange` | `((value: string, eventDetails: Input.ChangeEventDetails) => void)` |  | Callback fired when the `value` changes. Use when controlled. |
| `className` | `string \| ((state: Input.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Input.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Input.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the input is disabled. |
| `data-valid` | Present when the input is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the input is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the input's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the input has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the input is filled (when wrapped in Field.Root). |
| `data-focused` | Present when the input is focused (when wrapped in Field.Root). |

</details>

Before: [Form](form.md). Next: [Menu](menu.md).
