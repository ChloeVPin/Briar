[Showcase](../README.md) / Components

# Fieldset

A group of fields under one legend. Posture: flush.

<a href="https://briar.vercel.app/docs/components/fieldset"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/fieldset-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/fieldset-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/fieldset-dark.webp"><img src="../media/components/fieldset.webp" width="800" alt="Four fields under one legend, Paper. The Tab key goes from one to the next and selects what is in it."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/fieldset). This is the source of what is in the picture.

```tsx
'use client';

import { Field } from '@briar-ui/react/field';
import { Fieldset } from '@briar-ui/react/fieldset';

const paper = { Width: '170 mm', Height: '240 mm', Weight: '90 gsm', Coating: 'None' };

export default function FieldsetDemo() {
  return (
    <Fieldset.Root style={{ width: 'min(18rem, 100%)' }}>
      <Fieldset.Legend>Paper</Fieldset.Legend>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {Object.entries(paper).map(([name, value]) => (
          <Field.Root key={name}>
            <Field.Label>{name}</Field.Label>
            <Field.Control defaultValue={value} style={{ width: '100%' }} />
          </Field.Root>
        ))}
      </div>
    </Fieldset.Root>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/fieldset`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Fieldset } from '@briar-ui/react/fieldset';

<Fieldset.Root>
  <Fieldset.Legend />
</Fieldset.Root>
```

## What Briar decides

- No box. The legend and 12px between fields do the grouping.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Fieldset on base-ui.com](https://base-ui.com/react/components/fieldset)

### Fieldset.Root

Groups a shared legend with related controls. Renders a `<fieldset>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Fieldset.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Fieldset.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Fieldset.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Fieldset.Legend

An accessible label that is automatically associated with the fieldset. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Fieldset.Legend.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Fieldset.Legend.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Fieldset.Legend.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the fieldset is disabled. |

</details>

Before: [Field](field.md). Next: [Form](form.md).
