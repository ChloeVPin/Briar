[Showcase](../README.md) / Components

# Number Field

A number with buttons to step it. Posture: recessed.

<a href="https://briar.vercel.app/docs/components/number-field"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/number-field-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/number-field-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/number-field-dark.webp"><img src="../media/components/number-field.webp" width="800" alt="Two numbers with a button on either side. Copies go up by a hundred at a press, and pages down by four."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/number-field). This is the source of what is in the picture.

```tsx
'use client';

import { Field } from '@briar-ui/react/field';
import { NumberField } from '@briar-ui/react/number-field';

const run = [
  { label: 'Copies', value: 3000, step: 100, note: 'By the hundred.' },
  { label: 'Pages', value: 64, step: 4, note: 'In sheets of four.' },
];

export default function NumberFieldDemo() {
  return (
    <div style={{ display: 'flex', gap: 24 }}>
      {run.map(({ label, value, step, note }) => (
        <Field.Root key={label}>
          <Field.Label>{label}</Field.Label>
          <NumberField.Root defaultValue={value} min={step} step={step}>
            <NumberField.Group>
              <NumberField.Decrement />
              <NumberField.Input />
              <NumberField.Increment />
            </NumberField.Group>
          </NumberField.Root>
          <Field.Description>{note}</Field.Description>
        </Field.Root>
      ))}
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/number-field`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { NumberField } from '@briar-ui/react/number-field';

<NumberField.Root>
  <NumberField.ScrubArea>
    <NumberField.ScrubAreaCursor />
  </NumberField.ScrubArea>
  <NumberField.Group>
    <NumberField.Decrement />
    <NumberField.Input />
    <NumberField.Increment />
  </NumberField.Group>
</NumberField.Root>
```

## What Briar decides

- Three joined segments: step down, the value, step up. Each is a full 28px target.
- The value is centred in tabular figures, so digits do not move as it changes.
- Joined segments share edges and do not sink.

## Beyond Base UI

Everything here is optional. A prop of yours wins over Briar’s.

- `NumberField.Decrement` and `NumberField.Increment` draw a minus and a plus unless you pass children.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Number Field on base-ui.com](https://base-ui.com/react/components/number-field)

### NumberField.Root

Groups all parts of the number field and manages its state. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` |  | Identifies the field when a form is submitted. |
| `defaultValue` | `number` |  | The uncontrolled value of the field when it's initially rendered. To render a controlled number field, use the `value` prop instead. |
| `value` | `number \| null` |  | The raw numeric value of the field. |
| `onValueChange` | `((value: number \| null, eventDetails: NumberField.Root.ChangeEventDetails) => void)` |  | Callback fired when the number value changes. The `eventDetails.reason` indicates what triggered the change: `'input-change'` for parseable typing or programmatic text updates `'input-clear'` when the field becomes empty `'input-blur'` when formatting (and clamping, if enabled) occurs on blur `'input-paste'` for paste interactions `'keyboard'` for arrow-key/Home/End stepping (typing digits uses `'input-change'`/`'input-clear'`) `'increment-press'` / `'decrement-press'` for button presses on the increment and decrement controls `'wheel'` for wheel-based scrubbing `'scrub'` for scrub area drags |
| `onValueCommitted` | `((value: number \| null, eventDetails: NumberField.Root.CommitEventDetails) => void)` |  | Callback function that is fired when the value is committed. It runs later than `onValueChange`, when: The input is blurred after typing a value. The pointer is released after scrubbing or pressing the increment/decrement buttons. It runs simultaneously with `onValueChange` when interacting with the keyboard or the mouse wheel. **Warning**: This is a generic event not a change event. |
| `allowOutOfRange` | `boolean` | `false` | When true, direct text entry may be outside the `min`/`max` range without clamping, so native range underflow/overflow validation can occur. Step-based interactions (keyboard arrows, buttons, wheel, scrub) still clamp. |
| `form` | `string` |  | Identifies the form that owns the hidden input. Useful when the number field is rendered outside the form. |
| `locale` | `Intl.LocalesArgument` |  | The locale of the input element. Defaults to the user's runtime locale. |
| `snapOnStep` | `boolean` | `false` | Whether the value should snap to the nearest step when incrementing or decrementing. |
| `step` | `number \| 'any'` | `1` | Amount to increment and decrement with the buttons and arrow keys, or to scrub with pointer movement in the scrub area. To always enable step validation on form submission, specify the `min` prop explicitly in conjunction with this prop. Specify `step="any"` to always disable step validation; interactive stepping then uses a base amount of `1`, while the alt and shift keys still step by `smallStep` and `largeStep`. |
| `smallStep` | `number` | `0.1` | The small step value of the input element when incrementing while the alt key is held. Snaps to multiples of this value when `snapOnStep` is enabled. |
| `largeStep` | `number` | `10` | The large step value of the input element when incrementing while the shift key is held. Snaps to multiples of this value when `snapOnStep` is enabled. |
| `min` | `number` |  | The minimum value of the input element. |
| `max` | `number` |  | The maximum value of the input element. |
| `allowWheelScrub` | `boolean` | `false` | Whether to allow the user to scrub the input value with the mouse wheel while focused and hovering over the input. |
| `format` | `Intl.NumberFormatOptions` |  | Options to format the input value. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `readOnly` | `boolean` | `false` | Whether the user should be unable to change the field value. |
| `required` | `boolean` | `false` | Whether the user must enter a value before submitting a form. |
| `inputRef` | `React.Ref<HTMLInputElement>` |  | A ref to access the hidden input element. |
| `id` | `string` |  | The id of the input element. |
| `className` | `string \| ((state: NumberField.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: NumberField.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: NumberField.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the number field is disabled. |
| `data-readonly` | Present when the number field is readonly. |
| `data-required` | Present when the number field is required. |
| `data-valid` | Present when the number field is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the number field's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the number field has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the number field is filled (when wrapped in Field.Root). |
| `data-focused` | Present when the number field is focused (when wrapped in Field.Root). |
| `data-scrubbing` | Present while scrubbing. |

### NumberField.Input

The native input control in the number field. Renders an `<input>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-roledescription` | `string` | `'Number field'` | A user-friendly description of the input's role for assistive tech. This is a role description, not an accessible name — use `Field.Label` or `aria-label` to name the control. |
| `className` | `string \| ((state: NumberField.Input.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: NumberField.Input.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, state: NumberField.Input.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the number field is disabled. |
| `data-readonly` | Present when the number field is readonly. |
| `data-required` | Present when the number field is required. |
| `data-valid` | Present when the number field is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the number field's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the number field has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the number field is filled (when wrapped in Field.Root). |
| `data-focused` | Present when the number field is focused (when wrapped in Field.Root). |
| `data-scrubbing` | Present while scrubbing. |

### NumberField.Group

Groups the input with the increment and decrement buttons. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: NumberField.Group.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: NumberField.Group.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: NumberField.Group.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the number field is disabled. |
| `data-readonly` | Present when the number field is readonly. |
| `data-required` | Present when the number field is required. |
| `data-valid` | Present when the number field is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the number field's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the number field has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the number field is filled (when wrapped in Field.Root). |
| `data-focused` | Present when the number field is focused (when wrapped in Field.Root). |
| `data-scrubbing` | Present while scrubbing. |

### NumberField.ScrubArea

An interactive area where the user can click and drag to change the field value. Renders a `<span>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` | Cursor movement direction in the scrub area. |
| `pixelSensitivity` | `number` | `2` | Determines how many pixels the cursor must move before the value changes. A higher value will make scrubbing less sensitive. |
| `teleportDistance` | `number` |  | If specified, determines the distance that the cursor may move from the center of the scrub area before it will loop back around. |
| `className` | `string \| ((state: NumberField.ScrubArea.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: NumberField.ScrubArea.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: NumberField.ScrubArea.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the number field is disabled. |
| `data-readonly` | Present when the number field is readonly. |
| `data-required` | Present when the number field is required. |
| `data-valid` | Present when the number field is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the number field's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the number field has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the number field is filled (when wrapped in Field.Root). |
| `data-focused` | Present when the number field is focused (when wrapped in Field.Root). |
| `data-scrubbing` | Present while scrubbing. |

### NumberField.ScrubAreaCursor

A custom element to display instead of the native cursor while using the scrub area. Renders a `<span>` element. This component uses the [Pointer Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API), which may prompt the browser to display a related notification. It is disabled in Safari to avoid a layout shift that this notification causes there.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: NumberField.ScrubAreaCursor.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: NumberField.ScrubAreaCursor.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: NumberField.ScrubAreaCursor.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the number field is disabled. |
| `data-readonly` | Present when the number field is readonly. |
| `data-required` | Present when the number field is required. |
| `data-valid` | Present when the number field is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the number field's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the number field has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the number field is filled (when wrapped in Field.Root). |
| `data-focused` | Present when the number field is focused (when wrapped in Field.Root). |
| `data-scrubbing` | Present while scrubbing. |

### NumberField.Decrement

A stepper button that decreases the field value when clicked. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `className` | `string \| ((state: NumberField.Decrement.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: NumberField.Decrement.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: NumberField.Decrement.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the number field is disabled. |
| `data-readonly` | Present when the number field is readonly. |
| `data-required` | Present when the number field is required. |
| `data-valid` | Present when the number field is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the number field's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the number field has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the number field is filled (when wrapped in Field.Root). |
| `data-focused` | Present when the number field is focused (when wrapped in Field.Root). |
| `data-scrubbing` | Present while scrubbing. |

### NumberField.Increment

A stepper button that increases the field value when clicked. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `className` | `string \| ((state: NumberField.Increment.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: NumberField.Increment.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: NumberField.Increment.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the number field is disabled. |
| `data-readonly` | Present when the number field is readonly. |
| `data-required` | Present when the number field is required. |
| `data-valid` | Present when the number field is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the number field's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the number field has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the number field is filled (when wrapped in Field.Root). |
| `data-focused` | Present when the number field is focused (when wrapped in Field.Root). |
| `data-scrubbing` | Present while scrubbing. |

</details>

Before: [Navigation Menu](navigation-menu.md). Next: [OTP Field](otp-field.md).
