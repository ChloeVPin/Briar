[Showcase](../README.md) / Components

# Radio

One choice out of several. Posture: recessed.

<a href="https://briar.vercel.app/docs/components/radio"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/radio-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/radio-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/radio-dark.webp"><img src="../media/components/radio.webp" width="800" alt="Three kinds of paper. Choosing one lets go of the one before."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/radio). This is the source of what is in the picture.

```tsx
'use client';

import { Fieldset } from '@briar-ui/react/fieldset';
import { Radio } from '@briar-ui/react/radio';
import { RadioGroup } from '@briar-ui/react/radio-group';

const papers = [
  { name: 'Uncoated', note: 'Soft, and takes a pencil' },
  { name: 'Silk', note: 'Smooth, with a slight sheen' },
  { name: 'Gloss', note: 'Bright, and shows every thumb' },
];

export default function RadioDemo() {
  return (
    <Fieldset.Root render={<RadioGroup defaultValue="Uncoated" />}>
      <Fieldset.Legend>Paper</Fieldset.Legend>
      {papers.map(({ name, note }) => (
        <label key={name} style={{ display: 'flex', gap: 8 }}>
          <Radio.Root value={name}>
            <Radio.Indicator />
          </Radio.Root>
          <span>
            <strong>{name}</strong>
            <br />
            {note}
          </span>
        </label>
      ))}
    </Fieldset.Root>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/radio`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Radio } from '@briar-ui/react/radio';
import { RadioGroup } from '@briar-ui/react/radio-group';

<RadioGroup>
  <Radio.Root>
    <Radio.Indicator />
  </Radio.Root>
</RadioGroup>
```

## What Briar decides

- The same well as a checkbox, round. The dot is the glyph it has had since 1987.
- `RadioGroup` from `@briar-ui/react/radio-group` stacks its radios 8px apart.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Radio on base-ui.com](https://base-ui.com/react/components/radio)

### Radio.Root

Represents the radio button itself. Renders a `<span>` element and a hidden `<input>` beside.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Value` | Required | The unique identifying value of the radio in a group. |
| `nativeButton` | `boolean` | `false` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `true` if the rendered element is a native button. |
| `disabled` | `boolean` |  | Whether the component should ignore user interaction. |
| `readOnly` | `boolean` |  | Whether the user should be unable to select the radio button. |
| `required` | `boolean` |  | Whether the user must choose a value before submitting a form. |
| `inputRef` | `React.Ref<HTMLInputElement>` |  | A ref to access the hidden input element. |
| `className` | `string \| ((state: Radio.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Radio.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Radio.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when the radio is checked. |
| `data-unchecked` | Present when the radio is not checked. |
| `data-disabled` | Present when the radio is disabled. |
| `data-readonly` | Present when the radio is readonly. |
| `data-required` | Present when the radio is required. |
| `data-valid` | Present when the radio is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the radio is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the radio's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the radio has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the radio is checked (when wrapped in Field.Root). |
| `data-focused` | Present when the radio is focused (when wrapped in Field.Root). |

### Radio.Indicator

Indicates whether the radio button is selected. Renders a `<span>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Radio.Indicator.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Radio.Indicator.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the HTML element in the DOM when the radio button is inactive. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Radio.Indicator.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when the radio is checked. |
| `data-unchecked` | Present when the radio is not checked. |
| `data-disabled` | Present when the radio is disabled. |
| `data-readonly` | Present when the radio is readonly. |
| `data-required` | Present when the radio is required. |
| `data-valid` | Present when the radio is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the radio is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the radio's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the radio has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the radio is checked (when wrapped in Field.Root). |
| `data-focused` | Present when the radio is focused (when wrapped in Field.Root). |
| `data-starting-style` | Present when the radio indicator begins animating in. |
| `data-ending-style` | Present when the radio indicator is animating out. |

### RadioGroup

Provides shared state to a series of radio buttons. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` |  | Identifies the field when a form is submitted. |
| `defaultValue` | `Value` |  | The uncontrolled value of the radio button that should be initially selected. To render a controlled radio group, use the `value` prop instead. |
| `value` | `Value` |  | The controlled value of the radio item that should be currently selected. To render an uncontrolled radio group, use the `defaultValue` prop instead. |
| `onValueChange` | `((value: Value, eventDetails: RadioGroup.ChangeEventDetails) => void)` |  | Callback fired when the value changes. |
| `form` | `string` |  | Identifies the form that owns the radio inputs. Useful when the radio group is rendered outside the form. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `readOnly` | `boolean` | `false` | Whether the user should be unable to select a different radio button in the group. |
| `required` | `boolean` | `false` | Whether the user must choose a value before submitting a form. |
| `inputRef` | `React.Ref<HTMLInputElement>` |  | A ref to access the hidden input element. |
| `className` | `string \| ((state: RadioGroup.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: RadioGroup.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: RadioGroup.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the radio group is disabled. |

</details>

Before: [Progress](progress.md). Next: [Scroll Area](scroll-area.md).
