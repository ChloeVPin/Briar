[Showcase](../README.md) / Components

# Form

Fields that are validated and submitted together. Posture: flush.

<a href="https://briar.vercel.app/docs/components/form"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/form-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/form-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/form-dark.webp"><img src="../media/components/form.webp" width="800" alt="A form is sent with 62 pages. It is held back, and says to use a multiple of four. With 64 it is sent."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/form). This is the source of what is in the picture.

```tsx
'use client';

import { useState } from 'react';
import { Button } from '@briar-ui/react/button';
import { Field } from '@briar-ui/react/field';
import { Form } from '@briar-ui/react/form';

const check = (pages: unknown) =>
  Number(pages) % 4 ? 'Use a multiple of four.' : null;

export default function FormDemo() {
  const [sent, setSent] = useState(false);

  return (
    <Form
      onFormSubmit={() => setSent(true)}
      style={{ display: 'grid', width: 'min(18rem, 100%)' }}
    >
      <Field.Root name="issue">
        <Field.Label>Issue</Field.Label>
        <Field.Control required defaultValue="Autumn" style={{ width: '100%' }} />
        <Field.Error match="valueMissing">Say which issue it is.</Field.Error>
      </Field.Root>
      <Field.Root name="pages" validate={check}>
        <Field.Label>Pages</Field.Label>
        <Field.Control defaultValue="62" style={{ width: '100%' }} />
        <Field.Error />
      </Field.Root>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Button type="submit" variant="primary">
          Send to print
        </Button>
        <span role="status">{sent && 'Copies arrive on Friday.'}</span>
      </div>
    </Form>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/form`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Field } from '@briar-ui/react/field';
import { Form } from '@briar-ui/react/form';

<Form>
  <Field.Root>
    <Field.Label />
    <Field.Control />
    <Field.Error />
  </Field.Root>
</Form>
```

## What Briar decides

- Stacks its fields 16px apart.
- Errors take the colour of the field’s edge.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Form on base-ui.com](https://base-ui.com/react/components/form)

### Form

A native form element with consolidated error handling. Renders a `<form>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `errors` | `Errors` |  | Validation errors returned externally, typically after submission by a server or a form action. This should be an object where keys correspond to the `name` attribute on `<Field.Root>`, and values correspond to error(s) related to that field. |
| `actionsRef` | `React.RefObject<Form.Actions \| null>` |  | A ref to imperative actions. `validate`: Validates all fields when called. Optionally pass a field name to validate a single field. |
| `onFormSubmit` | `((formValues: Record<string, any>, eventDetails: Form.SubmitEventDetails) => void)` |  | Event handler called when the form is submitted. `preventDefault()` is called on the native submit event when used. |
| `validationMode` | `Form.ValidationMode` | `'onSubmit'` | Determines when the form should be validated. The `validationMode` prop on `<Field.Root>` takes precedence over this. `onSubmit` (default): validates the field when the form is submitted, afterwards fields will re-validate on change. `onBlur`: validates a field when it loses focus. `onChange`: validates the field on every change to its value. |
| `className` | `string \| ((state: Form.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Form.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: React.DetailedHTMLProps<React.FormHTMLAttributes<HTMLFormElement>, HTMLFormElement>, state: Form.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

</details>

Before: [Fieldset](fieldset.md). Next: [Input](input.md).
