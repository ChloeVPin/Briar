[Showcase](../README.md) / Components

# Drawer

A sheet that slides from an edge and follows the finger. Posture: floating.

<a href="https://briar.vercel.app/docs/components/drawer"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/drawer-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/drawer-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/drawer-dark.webp"><img src="../media/components/drawer.webp" width="800" alt="A sheet slides up from the lower edge. It is dragged down, and follows the pointer away."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/drawer). This is the source of what is in the picture.

```tsx
'use client';

import { Drawer } from '@briar-ui/react/drawer';

export default function DrawerDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <img src="/earth-studies/delta-thumb.webp" alt="" width={125} height={80} />
      <div>
        <strong>Rivers, seen from orbit</strong>
        <div>A bend can become a lake.</div>
        <Drawer.Root>
          <Drawer.Trigger style={{ marginTop: 8 }}>What is an oxbow?</Drawer.Trigger>
          <Drawer.Portal>
            <Drawer.Backdrop />
            <Drawer.Viewport>
              <Drawer.Popup>
                <Drawer.Content>
                  <Drawer.Title>Oxbow</Drawer.Title>
                  <Drawer.Description>
                    A bend that the river has cut off and left behind, as a lake. Drag
                    the sheet down, or press Escape, to put it away.
                  </Drawer.Description>
                  <Drawer.Close style={{ marginTop: 12 }}>Done</Drawer.Close>
                </Drawer.Content>
              </Drawer.Popup>
            </Drawer.Viewport>
          </Drawer.Portal>
        </Drawer.Root>
      </div>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/drawer`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Drawer } from '@briar-ui/react/drawer';

<Drawer.Provider>
  <Drawer.IndentBackground />
  <Drawer.Indent>
    <Drawer.Root>
      <Drawer.Trigger />
      <Drawer.SwipeArea />
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup>
            <Drawer.Content>
              <Drawer.Title />
              <Drawer.Description />
              <Drawer.Close />
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  </Drawer.Indent>
</Drawer.Provider>
```

## What Briar decides

- While it is dragged it has no transition at all: it is where the finger is, every frame.
- It arrives in 350 ms on a curve that starts fast. It leaves in 250 ms, sooner after a hard flick.
- The backdrop clears in step with the drag.
- From the bottom by default, with a grabber. `swipeDirection` moves it to any edge and the corners follow.
- Under reduced motion it fades instead of travelling.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Drawer on base-ui.com](https://base-ui.com/react/components/drawer)

### Drawer.Root

Groups all parts of the drawer. Doesn't render its own HTML element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether the drawer is initially open. To render a controlled drawer, use the `open` prop instead. |
| `open` | `boolean` |  | Whether the drawer is currently open. |
| `onOpenChange` | `((open: boolean, eventDetails: Drawer.Root.ChangeEventDetails) => void)` |  | Event handler called when the drawer is opened or closed. |
| `snapPoints` | `DrawerSnapPoint[]` |  | Snap points used to position the drawer. Use numbers between 0 and 1 to represent fractions of the viewport height, numbers greater than 1 as pixel values, or strings in `px`/`rem` units (for example, `'148px'` or `'30rem'`). |
| `defaultSnapPoint` | `DrawerSnapPoint \| null` |  | The initial snap point value when uncontrolled. |
| `snapPoint` | `DrawerSnapPoint \| null` |  | The currently active snap point. Use with `onSnapPointChange` to control the snap point. |
| `onSnapPointChange` | `((snapPoint: DrawerSnapPoint \| null, eventDetails: Drawer.Root.SnapPointChangeEventDetails) => void)` |  | Callback fired when the snap point changes. |
| `actionsRef` | `React.RefObject<Drawer.Root.Actions \| null>` |  | A ref to imperative actions. `unmount`: Ends the closing phase of the drawer after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the drawer completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. `close`: Closes the drawer imperatively when called. |
| `defaultTriggerId` | `string \| null` |  | ID of the trigger that the drawer is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open drawer. |
| `disablePointerDismissal` | `boolean` | `false` | Whether to prevent the drawer from closing on outside presses. For non-modal drawers, this also prevents the drawer from closing when focus moves outside of it. |
| `handle` | `Drawer.Handle<Payload>` |  | A handle to associate the drawer with a trigger. If specified, allows detached triggers to control the drawer's open state. Can be created with the Drawer.createHandle() method. |
| `modal` | `boolean \| 'trap-focus'` | `true` | Determines if the drawer enters a modal state when open. `true`: user interaction is limited to just the drawer: focus is trapped, document page scroll is locked, and pointer interactions on outside elements are disabled. `false`: user interaction with the rest of the document is allowed. `'trap-focus'`: focus is trapped inside the drawer, but document page scroll is not locked and pointer interactions outside of it remain enabled. |
| `onOpenChangeComplete` | `((open: boolean) => void)` |  | Event handler called after any animations complete when the drawer is opened or closed. |
| `snapToSequentialPoints` | `boolean` | `false` | Disables velocity-based snap skipping so drag distance determines the next snap point. |
| `swipeDirection` | `DrawerSwipeDirection` | `'down'` | The swipe direction used to dismiss the drawer. |
| `triggerId` | `string \| null` |  | ID of the trigger that the drawer is associated with. This is useful in conjunction with the `open` prop to create a controlled drawer. There's no need to specify this prop when the drawer is uncontrolled (that is, when the `open` prop is not set). |
| `children` | `React.ReactNode \| PayloadChildRenderFunction<Payload>` |  | The content of the drawer. |

### Drawer.Provider

Provides a shared context for coordinating global Drawer UI, such as indent/background effects based on whether any Drawer is open. Doesn't render its own HTML element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` |  |  |

### Drawer.Trigger

A button that opens the drawer. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `handle` | `Drawer.Handle<Payload>` |  | A handle to associate the trigger with a drawer. Can be created with the Drawer.createHandle() method. |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `payload` | `Payload` |  | A payload to pass to the drawer when it is opened. |
| `id` | `string` |  | ID of the trigger. In addition to being forwarded to the rendered element, it is also used to specify the active trigger for drawers in controlled mode (with the Drawer.Root `triggerId` prop). |
| `className` | `string \| ((state: Drawer.Trigger.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.Trigger.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.Trigger.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the corresponding dialog is open. |
| `data-disabled` | Present when the trigger is disabled. |

### Drawer.Portal

A portal element that moves the popup to a different part of the DOM. By default, the portal element is appended to `<body>`. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `container` | `HTMLElement \| ShadowRoot \| React.RefObject<HTMLElement \| ShadowRoot \| null> \| null` |  | A parent element to render the portal element into. |
| `className` | `string \| ((state: Drawer.Portal.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.Portal.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the portal mounted in the DOM while the popup is hidden. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.Portal.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Drawer.Backdrop

An overlay displayed beneath the popup. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceRender` | `boolean` | `false` | Whether the backdrop is forced to render even when nested. |
| `className` | `string \| ((state: Drawer.Backdrop.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.Backdrop.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.Backdrop.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the drawer is open. |
| `data-closed` | Present when the drawer is closed. |
| `data-starting-style` | Present when the drawer begins animating in. |
| `data-ending-style` | Present when the drawer is animating out. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--drawer-swipe-progress` | The swipe progress of the drawer gesture. `number` |

### Drawer.Popup

A container for the drawer contents. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `initialFocus` | `boolean \| React.RefObject<HTMLElement \| null> \| ((openType: InteractionType) => boolean \| void \| HTMLElement \| null)` |  | Determines the element to focus when the drawer is opened. `false`: Do not move focus. `true`: Move focus based on the default behavior (first tabbable element or popup). `RefObject`: Move focus to the ref element. `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing. |
| `finalFocus` | `boolean \| React.RefObject<HTMLElement \| null> \| ((closeType: InteractionType) => boolean \| void \| HTMLElement \| null)` |  | Determines the element to focus when the drawer is closed. `false`: Do not move focus. `true`: Move focus based on the default behavior (trigger or previously focused element). `RefObject`: Move focus to the ref element. `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing. |
| `className` | `string \| ((state: Drawer.Popup.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.Popup.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.Popup.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the drawer is open. |
| `data-closed` | Present when the drawer is closed. |
| `data-expanded` | Present when the drawer is at the expanded (full-height) snap point. |
| `data-nested-drawer-open` | Present when a nested drawer is open. |
| `data-nested-drawer-swiping` | Present when a nested drawer is being swiped. |
| `data-swipe-direction` | Indicates the swipe direction. `'up' \| 'down' \| 'left' \| 'right'` |
| `data-swipe-dismiss` | Present when the drawer is dismissed by swiping. |
| `data-swiping` | Present when the drawer is being swiped. |
| `data-starting-style` | Present when the drawer begins animating in. |
| `data-ending-style` | Present when the drawer is animating out. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--drawer-frontmost-height` | The height of the frontmost open drawer in the current nested drawer stack. `CSS` |
| `--drawer-height` | The height of the drawer popup. `CSS` |
| `--drawer-snap-point-offset` | The snap point offset used for translating the drawer. `CSS` |
| `--drawer-swipe-movement-x` | The swipe movement on the X axis. `CSS` |
| `--drawer-swipe-movement-y` | The swipe movement on the Y axis. `CSS` |
| `--drawer-swipe-strength` | A scalar (0.1-1) used to scale the swipe release transition duration in CSS. `number` |
| `--nested-drawers` | The number of nested drawers that are currently open. `number` |

### Drawer.Content

A container for the drawer contents. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Drawer.Content.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.Content.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.Content.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Drawer.Title

A heading that labels the drawer. Renders an `<h2>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Drawer.Title.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.Title.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.Title.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Drawer.Description

A paragraph with additional information about the drawer. Renders a `<p>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Drawer.Description.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.Description.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.Description.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Drawer.Close

A button that closes the drawer. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `className` | `string \| ((state: Drawer.Close.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.Close.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.Close.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the button is disabled. |

### Drawer.Viewport

A positioning container for the drawer popup that can be made scrollable. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Drawer.Viewport.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.Viewport.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.Viewport.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the drawer is open. |
| `data-closed` | Present when the drawer is closed. |
| `data-nested` | Present when the drawer is nested within another drawer. |
| `data-starting-style` | Present when the drawer begins animating in. |
| `data-ending-style` | Present when the drawer is animating out. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--drawer-keyboard-inset` | The software keyboard inset, measured from the bottom edge of the layout viewport. Present only when the drawer is wrapped in `Drawer.VirtualKeyboardProvider`. `CSS` |

### Drawer.Indent

A wrapper element intended to contain your app's main UI. Applies `data-active` when any drawer within the nearest `<Drawer.Provider>` is open. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Drawer.Indent.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.Indent.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.Indent.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Drawer.IndentBackground

An element placed before `<Drawer.Indent>` to render a background layer that can be styled based on whether any drawer is open. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Drawer.IndentBackground.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.IndentBackground.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.IndentBackground.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Drawer.SwipeArea

An invisible area that listens for swipe gestures to open the drawer. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `swipeDirection` | `DrawerSwipeDirection` |  | The swipe direction that opens the drawer. Defaults to the opposite of `Drawer.Root` `swipeDirection`. |
| `disabled` | `boolean` | `false` | Whether the swipe area is disabled. |
| `className` | `string \| ((state: Drawer.SwipeArea.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Drawer.SwipeArea.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Drawer.SwipeArea.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the drawer is open. |
| `data-closed` | Present when the drawer is closed. |
| `data-disabled` | Present when the swipe area is disabled. |
| `data-swipe-direction` | Indicates the swipe direction. `'up' \| 'down' \| 'left' \| 'right'` |
| `data-swiping` | Present when the drawer is being swiped. |

### Drawer.VirtualKeyboardProvider

Provides keyboard-aware focus and scroll handling for bottom-sheet drawers with form fields.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` |  |  |

</details>

Before: [Dialog](dialog.md). Next: [Field](field.md).
