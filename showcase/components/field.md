[Showcase](../README.md) / Components

# Field

A label, a control, a description and an error, wired together. Posture: recessed.

<a href="https://briar.vercel.app/docs/components/field"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/field-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/field-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/field-dark.webp"><img src="../media/components/field.webp" width="800" alt="The title is cleared from a field that needs one. On leaving it an error appears under it, and goes when a title is typed."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/field). This is the source of what is in the picture.

```tsx
'use client';

import { Field } from '@briar-ui/react/field';

export default function FieldDemo() {
  return (
    <div style={{ display: 'grid', gap: 16, width: 'min(16rem, 100%)' }}>
      <Field.Root validationMode="onBlur">
        <Field.Label>Title</Field.Label>
        <Field.Control required defaultValue="Field notes" style={{ width: '100%' }} />
        <Field.Description>Printed on the cover.</Field.Description>
        <Field.Error match="valueMissing">A magazine needs a title.</Field.Error>
      </Field.Root>
      <Field.Root>
        <Field.Label>Strapline</Field.Label>
        <Field.Control placeholder="Optional" style={{ width: '100%' }} />
        <Field.Description>Printed under the title, in small type.</Field.Description>
      </Field.Root>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/field`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Field } from '@briar-ui/react/field';

<Field.Root>
  <Field.Label />
  <Field.Control />
  <Field.Description />
  <Field.Item />
  <Field.Error />
  <Field.Validity />
</Field.Root>
```

## What Briar decides

- An invalid control changes the colour of its edge. It does not change posture or size.
- The error goes under the description, so the field grows by a line.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Field on base-ui.com](https://base-ui.com/react/components/field)

### Field.Root

Groups all parts of the field. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` |  | Identifies the field when a form is submitted. Takes precedence over the `name` prop on the `<Field.Control>` component. |
| `actionsRef` | `React.RefObject<Field.Root.Actions \| null>` |  | A ref to imperative actions. `validate`: Validates the field when called. |
| `dirty` | `boolean` |  | Whether the field's value has been changed from its initial value. Useful when the field state is controlled by an external library. |
| `touched` | `boolean` |  | Whether the field has been touched. Useful when the field state is controlled by an external library. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. Takes precedence over the `disabled` prop on the `<Field.Control>` component. |
| `invalid` | `boolean` |  | Whether the field is invalid. Useful when the field state is controlled by an external library. |
| `validate` | `((value: unknown, formValues: Form.Values) => string \| void \| string[] \| Promise<string \| void \| string[] \| null> \| null)` |  | A function for custom validation. Return a string or an array of strings with the error message(s) if the value is invalid. Returning nothing, `null`, an empty string, or an empty array means the value is valid. Asynchronous functions are supported, but they do not prevent form submission when using `validationMode="onSubmit"`. |
| `validationMode` | `Form.ValidationMode` | `'onSubmit'` | Determines when the field should be validated. This takes precedence over the `validationMode` prop on `<Form>`. `onSubmit`: triggers validation when the form is submitted, and re-validates on change after submission. `onBlur`: triggers validation when the control loses focus. `onChange`: triggers validation on every change to the control value. |
| `validationDebounceTime` | `number` | `0` | How long to wait between `validate` callbacks if `validationMode="onChange"` is used. Specified in milliseconds. |
| `className` | `string \| ((state: Field.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Field.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Field.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the field is disabled. |
| `data-valid` | Present when the field is valid. |
| `data-invalid` | Present when the field is invalid. |
| `data-dirty` | Present when the field's value has changed. |
| `data-touched` | Present when the field has been touched. |
| `data-filled` | Present when the field is filled. |
| `data-focused` | Present when the field control is focused. |

### Field.Item

Groups individual items in a checkbox group or radio group with a label and description. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Whether the wrapped control should ignore user interaction. The `disabled` prop on `<Field.Root>` takes precedence over this. |
| `className` | `string \| ((state: Field.Item.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Field.Item.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Field.Item.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the field is disabled. |
| `data-valid` | Present when the field is in a valid state. |
| `data-invalid` | Present when the field is in an invalid state. |
| `data-dirty` | Present when the field's value has changed. |
| `data-touched` | Present when the field has been touched. |
| `data-filled` | Present when the field is filled. |
| `data-focused` | Present when the field control is focused. |

### Field.Description

A paragraph with additional information about the field. Renders a `<p>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Field.Description.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Field.Description.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Field.Description.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the field is disabled. |
| `data-valid` | Present when the field is in a valid state. |
| `data-invalid` | Present when the field is in an invalid state. |
| `data-dirty` | Present when the field's value has changed. |
| `data-touched` | Present when the field has been touched. |
| `data-filled` | Present when the field is filled. |
| `data-focused` | Present when the field control is focused. |

### Field.Control

The form control to label and validate. Renders an `<input>` element. You can omit this part and use any Base UI input component instead. For example, [Input](https://base-ui.com/react/components/input), [Checkbox](https://base-ui.com/react/components/checkbox), or [Select](https://base-ui.com/react/components/select), among others, will work with Field out of the box.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string \| number \| string[]` |  |  |
| `onValueChange` | `((value: string, eventDetails: Field.Control.ChangeEventDetails) => void)` |  | Callback fired when the `value` changes. Use when controlled. |
| `className` | `string \| ((state: Field.Control.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Field.Control.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Field.Control.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the field is disabled. |
| `data-valid` | Present when the field is in a valid state. |
| `data-invalid` | Present when the field is in an invalid state. |
| `data-dirty` | Present when the field's value has changed. |
| `data-touched` | Present when the field has been touched. |
| `data-filled` | Present when the field is filled. |
| `data-focused` | Present when the field control is focused. |

### Field.Label

An accessible label that is automatically associated with the field control. Renders a `<label>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nativeLabel` | `boolean` | `true` | Whether the component renders a native `<label>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a label (for example, `<div>`). This is useful to avoid inheriting label behaviors on `<button>` controls (such as `<Select.Trigger>` and `<Combobox.Trigger>`), including avoiding `:hover` on the button when hovering the label, and preventing clicks on the label from firing on the button. |
| `className` | `string \| ((state: Field.Label.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Field.Label.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Field.Label.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the field is disabled. |
| `data-valid` | Present when the field is in a valid state. |
| `data-invalid` | Present when the field is in an invalid state. |
| `data-dirty` | Present when the field's value has changed. |
| `data-touched` | Present when the field has been touched. |
| `data-filled` | Present when the field is filled. |
| `data-focused` | Present when the field control is focused. |

### Field.Error

An error message displayed if the field control fails validation. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `match` | `boolean \| 'valid' \| 'badInput' \| 'customError' \| 'patternMismatch' \| 'rangeOverflow' \| 'rangeUnderflow' \| 'stepMismatch' \| 'tooLong' \| 'tooShort' \| 'typeMismatch' \| 'valueMissing'` |  | Determines whether to show the error message according to the field's [ValidityState](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState). Specifying `true` will always show the error message, and lets external libraries control the visibility. |
| `className` | `string \| ((state: Field.Error.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Field.Error.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Field.Error.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the field is disabled. |
| `data-valid` | Present when the field is in a valid state. |
| `data-invalid` | Present when the field is in an invalid state. |
| `data-dirty` | Present when the field's value has changed. |
| `data-touched` | Present when the field has been touched. |
| `data-filled` | Present when the field is filled. |
| `data-focused` | Present when the field control is focused. |
| `data-starting-style` | Present when the error message begins animating in. |
| `data-ending-style` | Present when the error message is animating out. |

### Field.Validity

Used to display a custom message based on the field's validity. Requires `children` to be a function that accepts field validity state as an argument.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `((state: Field.Validity.State) => React.ReactNode)` | Required | A function that accepts the field validity state as an argument. |

</details>

Before: [Drawer](drawer.md). Next: [Fieldset](fieldset.md).
