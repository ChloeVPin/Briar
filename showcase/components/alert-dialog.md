[Showcase](../README.md) / Components

# Alert Dialog

A dialog that needs an answer. Posture: floating.

<a href="https://briar.vercel.app/docs/components/alert-dialog"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/alert-dialog-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/alert-dialog-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/alert-dialog-dark.webp"><img src="../media/components/alert-dialog.webp" width="800" alt="Delete is pressed. A dialog asks whether to delete the issue called Summer, and Cancel puts it away."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/alert-dialog). This is the source of what is in the picture.

```tsx
'use client';

import { AlertDialog } from '@briar-ui/react/alert-dialog';

export default function AlertDialogDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <img src="/earth-studies/fans-thumb.webp" alt="" width={100} height={64} />
      <div>
        <strong>Summer</strong>
        <div>64 pages, in draft</div>
      </div>
      <AlertDialog.Root>
        <AlertDialog.Trigger>Delete…</AlertDialog.Trigger>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop />
          <AlertDialog.Popup>
            <AlertDialog.Title>Delete Summer?</AlertDialog.Title>
            <AlertDialog.Description>
              The issue and its 64 pages can’t be brought back.
            </AlertDialog.Description>
            <div
              style={{ display: 'flex', justifyContent: 'end', gap: 8, marginTop: 12 }}
            >
              <AlertDialog.Close>Cancel</AlertDialog.Close>
              <AlertDialog.Close data-variant="danger">Delete</AlertDialog.Close>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/alert-dialog`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { AlertDialog } from '@briar-ui/react/alert-dialog';

<AlertDialog.Root>
  <AlertDialog.Trigger />
  <AlertDialog.Portal>
    <AlertDialog.Backdrop />
    <AlertDialog.Viewport>
      <AlertDialog.Popup>
        <AlertDialog.Title />
        <AlertDialog.Description />
        <AlertDialog.Close />
      </AlertDialog.Popup>
    </AlertDialog.Viewport>
  </AlertDialog.Portal>
</AlertDialog.Root>
```

## What Briar decides

- Looks and moves exactly like a dialog. The difference is behavioural: it cannot be dismissed by clicking outside.
- Put the safe choice first. Base UI gives it focus.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Alert Dialog on base-ui.com](https://base-ui.com/react/components/alert-dialog)

### AlertDialog.Root

Groups all parts of the alert dialog. Doesn't render its own HTML element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether the dialog is initially open. To render a controlled dialog, use the `open` prop instead. |
| `open` | `boolean` |  | Whether the dialog is currently open. |
| `onOpenChange` | `((open: boolean, eventDetails: AlertDialog.Root.ChangeEventDetails) => void)` |  | Event handler called when the alert dialog is opened or closed. |
| `actionsRef` | `React.RefObject<AlertDialog.Root.Actions \| null>` |  | A ref to imperative actions. `unmount`: Ends the closing phase of the alert dialog after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the alert dialog completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. `close`: Closes the alert dialog imperatively when called. |
| `defaultTriggerId` | `string \| null` |  | ID of the trigger that the dialog is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open dialog. |
| `handle` | `AlertDialog.Handle<Payload>` |  | A handle to associate the alert dialog with a trigger. If specified, allows external triggers to control the alert dialog's open state. Can be created with the AlertDialog.createHandle() method. |
| `onOpenChangeComplete` | `((open: boolean) => void)` |  | Event handler called after any animations complete when the dialog is opened or closed. |
| `triggerId` | `string \| null` |  | ID of the trigger that the dialog is associated with. This is useful in conjunction with the `open` prop to create a controlled dialog. There's no need to specify this prop when the dialog is uncontrolled (that is, when the `open` prop is not set). |
| `children` | `React.ReactNode \| PayloadChildRenderFunction<Payload>` |  | The content of the dialog. This can be a regular React node or a render function that receives the `payload` of the active trigger. |

### AlertDialog.Trigger

A button that opens the alert dialog. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `handle` | `AlertDialog.Handle<Payload>` |  | A handle to associate the trigger with an alert dialog. Can be created with the AlertDialog.createHandle() method. |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `payload` | `Payload` |  | A payload to pass to the dialog when it is opened. |
| `id` | `string` |  | ID of the trigger. In addition to being forwarded to the rendered element, it is also used to specify the active trigger for the dialog in controlled mode (with the DialogRoot `triggerId` prop). |
| `className` | `string \| ((state: AlertDialog.Trigger.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: AlertDialog.Trigger.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: AlertDialog.Trigger.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the corresponding alert dialog is open. |
| `data-disabled` | Present when the trigger is disabled. |

### AlertDialog.Portal

A portal element that moves the popup to a different part of the DOM. By default, the portal element is appended to `<body>`. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `container` | `HTMLElement \| ShadowRoot \| React.RefObject<HTMLElement \| ShadowRoot \| null> \| null` |  | A parent element to render the portal element into. |
| `className` | `string \| ((state: AlertDialog.Portal.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: AlertDialog.Portal.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the portal mounted in the DOM while the popup is hidden. |
| `render` | `ReactElement \| ((props: HTMLProps, state: AlertDialog.Portal.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### AlertDialog.Backdrop

An overlay displayed beneath the popup. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceRender` | `boolean` | `false` | Whether the backdrop is forced to render even when nested. |
| `className` | `string \| ((state: AlertDialog.Backdrop.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: AlertDialog.Backdrop.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: AlertDialog.Backdrop.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the dialog is open. |
| `data-closed` | Present when the dialog is closed. |
| `data-starting-style` | Present when the dialog begins animating in. |
| `data-ending-style` | Present when the dialog is animating out. |

### AlertDialog.Popup

A container for the dialog contents. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `initialFocus` | `boolean \| React.RefObject<HTMLElement \| null> \| ((openType: InteractionType) => boolean \| void \| HTMLElement \| null)` |  | Determines the element to focus when the dialog is opened. By default, focus moves to the first tabbable element inside the popup, except when the dialog is opened by touch — then the popup itself is focused to avoid opening the virtual keyboard. `false`: Do not move focus. `true`: Move focus based on the default behavior (first tabbable element or popup). `RefObject`: Move focus to the ref element. `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, `null` to fall back to the default behavior, or `false`/`undefined` to do nothing. |
| `finalFocus` | `boolean \| React.RefObject<HTMLElement \| null> \| ((closeType: InteractionType) => boolean \| void \| HTMLElement \| null)` |  | Determines the element to focus when the dialog is closed. `false`: Do not move focus. `true`: Move focus based on the default behavior (trigger or previously focused element). `RefObject`: Move focus to the ref element. `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, `null` to fall back to the default behavior, or `false`/`undefined` to do nothing. |
| `className` | `string \| ((state: AlertDialog.Popup.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: AlertDialog.Popup.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: AlertDialog.Popup.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the dialog is open. |
| `data-closed` | Present when the dialog is closed. |
| `data-nested` | Present when the dialog is nested within another dialog. |
| `data-nested-dialog-open` | Present when the dialog has other open dialogs nested within it. |
| `data-starting-style` | Present when the dialog begins animating in. |
| `data-ending-style` | Present when the dialog is animating out. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--nested-dialogs` | Indicates how many dialogs are nested within. `number` |

### AlertDialog.Title

A heading that labels the dialog. Renders an `<h2>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: AlertDialog.Title.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: AlertDialog.Title.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: AlertDialog.Title.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### AlertDialog.Description

A paragraph with additional information about the dialog. Renders a `<p>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: AlertDialog.Description.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: AlertDialog.Description.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: AlertDialog.Description.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### AlertDialog.Close

A button that closes the dialog. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `className` | `string \| ((state: AlertDialog.Close.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: AlertDialog.Close.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: AlertDialog.Close.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the button is disabled. |

### AlertDialog.Viewport

A positioning container for the dialog popup that can be made scrollable. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: AlertDialog.Viewport.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: AlertDialog.Viewport.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: AlertDialog.Viewport.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the dialog is open. |
| `data-closed` | Present when the dialog is closed. |
| `data-nested` | Present when the dialog is nested within another dialog. |
| `data-nested-dialog-open` | Present when the dialog has other open dialogs nested within it. |
| `data-starting-style` | Present when the dialog begins animating in. |
| `data-ending-style` | Present when the dialog is animating out. |

</details>

Before: [Accordion](accordion.md). Next: [Autocomplete](autocomplete.md).
