[Showcase](../README.md) / Components

# Checkbox Group

Several checkboxes that share one value. Posture: recessed.

<a href="https://briar.vercel.app/docs/components/checkbox-group"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/checkbox-group-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/checkbox-group-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/checkbox-group-dark.webp"><img src="../media/components/checkbox-group.webp" width="800" alt="A checkbox over four others. It is half filled while some are on, full when all are, and turns them all off at once."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/checkbox-group). This is the source of what is in the picture.

```tsx
'use client';

import { Checkbox } from '@briar-ui/react/checkbox';
import { CheckboxGroup } from '@briar-ui/react/checkbox-group';

const issues = [
  { name: 'Spring', subject: 'Rivers' },
  { name: 'Summer', subject: 'High ground' },
  { name: 'Autumn', subject: 'Woodland' },
  { name: 'Winter', subject: 'The coast' },
];

export default function CheckboxGroupDemo() {
  return (
    <CheckboxGroup
      aria-label="Issues to send"
      allValues={issues.map((issue) => issue.name)}
      defaultValue={['Spring', 'Summer']}
      style={{ alignItems: 'stretch', width: '14rem' }}
    >
      <label style={{ display: 'flex', gap: 8 }}>
        <Checkbox.Root parent>
          <Checkbox.Indicator />
        </Checkbox.Root>
        <strong>The whole year</strong>
      </label>
      {issues.map(({ name, subject }) => (
        <label key={name} style={{ display: 'flex', gap: 8, marginInlineStart: 24 }}>
          <Checkbox.Root value={name}>
            <Checkbox.Indicator />
          </Checkbox.Root>
          {name}
          <span style={{ marginInlineStart: 'auto' }}>{subject}</span>
        </label>
      ))}
    </CheckboxGroup>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/checkbox-group`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Checkbox } from '@briar-ui/react/checkbox';
import { CheckboxGroup } from '@briar-ui/react/checkbox-group';

<CheckboxGroup>
  <Checkbox.Root />
</CheckboxGroup>
```

## What Briar decides

- Stacks its checkboxes 8px apart, each on the first line of its own label.
- A parent checkbox shows a dash while only some of its children are on.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Checkbox Group on base-ui.com](https://base-ui.com/react/components/checkbox-group)

### CheckboxGroup

Provides a shared state to a series of checkboxes.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string[]` |  | Names of the checkboxes in the group that should be initially ticked. To render a controlled checkbox group, use the `value` prop instead. |
| `value` | `string[]` |  | Names of the checkboxes in the group that should be ticked. To render an uncontrolled checkbox group, use the `defaultValue` prop instead. |
| `onValueChange` | `((value: string[], eventDetails: CheckboxGroup.ChangeEventDetails) => void)` |  | Event handler called when a checkbox in the group is ticked or unticked. Provides the new value as an argument. |
| `allValues` | `string[]` |  | Names of all checkboxes in the group. Use this when creating a parent checkbox. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `className` | `string \| ((state: CheckboxGroup.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: CheckboxGroup.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: CheckboxGroup.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the checkbox group is disabled. |

</details>

Before: [Checkbox](checkbox.md). Next: [Collapsible](collapsible.md).
