[Showcase](../README.md) / Components

# Switch

A setting that takes effect at once. Posture: recessed.

<a href="https://briar.vercel.app/docs/components/switch"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/switch-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/switch-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/switch-dark.webp"><img src="../media/components/switch.webp" width="800" alt="Two settings, each with a switch. One is turned on and the other off."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/switch). This is the source of what is in the picture.

```tsx
'use client';

import { Separator } from '@briar-ui/react/separator';
import { Switch } from '@briar-ui/react/switch';

export default function SwitchDemo() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 'min(18rem, 100%)' }}>
      <label style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>
          <strong>New issues</strong>
          <br />
          An email when one is printed
        </span>
        <Switch.Root defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </label>
      <Separator />
      <label style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>
          <strong>Letters</strong>
          <br />
          An email when a reader writes
        </span>
        <Switch.Root>
          <Switch.Thumb />
        </Switch.Root>
      </label>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/switch`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Switch } from '@briar-ui/react/switch';

<Switch.Root>
  <Switch.Thumb />
</Switch.Root>
```

## What Briar decides

- A recessed track with a raised thumb. The thumb slides 12px in 160 ms.
- On is shown by the accent and by position, never by colour alone.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Switch on base-ui.com](https://base-ui.com/react/components/switch)

### Switch.Root

Represents the switch itself. Renders a `<span>` element and a hidden `<input>` beside.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` |  | Identifies the field when a form is submitted. |
| `defaultChecked` | `boolean` | `false` | Whether the switch is initially active. To render a controlled switch, use the `checked` prop instead. |
| `checked` | `boolean` |  | Whether the switch is currently active. To render an uncontrolled switch, use the `defaultChecked` prop instead. |
| `onCheckedChange` | `((checked: boolean, eventDetails: Switch.Root.ChangeEventDetails) => void)` |  | Event handler called when the switch is activated or deactivated. |
| `value` | `string` |  | The value submitted with the form when the switch is on. By default, switch submits the "on" value, matching native checkbox behavior. |
| `form` | `string` |  | Identifies the form that owns the hidden input. Useful when the switch is rendered outside the form. |
| `nativeButton` | `boolean` | `false` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `true` if the rendered element is a native button. |
| `uncheckedValue` | `string` |  | The value submitted with the form when the switch is off. By default, unchecked switches do not submit any value, matching native checkbox behavior. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `readOnly` | `boolean` | `false` | Whether the user should be unable to activate or deactivate the switch. |
| `required` | `boolean` | `false` | Whether the user must activate the switch before submitting a form. |
| `inputRef` | `React.Ref<HTMLInputElement>` |  | A ref to access the hidden `<input>` element. |
| `id` | `string` |  | The id of the hidden input element. When `nativeButton` is `true`, the id is applied to the root element. |
| `className` | `string \| ((state: Switch.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Switch.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Switch.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when the switch is checked. |
| `data-unchecked` | Present when the switch is not checked. |
| `data-disabled` | Present when the switch is disabled. |
| `data-readonly` | Present when the switch is readonly. |
| `data-required` | Present when the switch is required. |
| `data-valid` | Present when the switch is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the switch is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the switch's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the switch has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the switch is active (when wrapped in Field.Root). |
| `data-focused` | Present when the switch is focused (when wrapped in Field.Root). |

### Switch.Thumb

The movable part of the switch that indicates whether the switch is on or off. Renders a `<span>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Switch.Thumb.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Switch.Thumb.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Switch.Thumb.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when the switch is checked. |
| `data-unchecked` | Present when the switch is not checked. |
| `data-disabled` | Present when the switch is disabled. |
| `data-readonly` | Present when the switch is readonly. |
| `data-required` | Present when the switch is required. |
| `data-valid` | Present when the switch is in a valid state (when wrapped in Field.Root). |
| `data-invalid` | Present when the switch is in an invalid state (when wrapped in Field.Root). |
| `data-dirty` | Present when the switch's value has changed (when wrapped in Field.Root). |
| `data-touched` | Present when the switch has been touched (when wrapped in Field.Root). |
| `data-filled` | Present when the switch is active (when wrapped in Field.Root). |
| `data-focused` | Present when the switch is focused (when wrapped in Field.Root). |

</details>

Before: [Slider](slider.md). Next: [Tabs](tabs.md).
