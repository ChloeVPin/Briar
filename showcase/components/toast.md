[Showcase](../README.md) / Components

# Toast

A short message that leaves by itself. Posture: floating.

<a href="https://briar.vercel.app/docs/components/toast"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/toast-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/toast-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/toast-dark.webp"><img src="../media/components/toast.webp" width="800" alt="Save changes is pressed, and a short message comes up in the corner. The second press adds another."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/toast). This is the source of what is in the picture.

```tsx
'use client';

import { Button } from '@briar-ui/react/button';
import { Input } from '@briar-ui/react/input';
import { Toast } from '@briar-ui/react/toast';

const saved = { title: 'Changes saved', description: 'The printer can see them now.' };

function Editor() {
  const { add, toasts } = Toast.useToastManager();

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      <img src="/earth-studies/fans-thumb.webp" alt="" width={100} height={64} />
      <div style={{ display: 'grid', justifyItems: 'start', gap: 8 }}>
        <Input defaultValue="Above the tree line" aria-label="Title" />
        <Button onClick={() => add(saved)}>Save changes</Button>
      </div>
      <Toast.Portal>
        <Toast.Viewport>
          {toasts.map((toast) => (
            <Toast.Root key={toast.id} toast={toast}>
              <Toast.Content>
                <Toast.Title />
                <Toast.Description />
                <Toast.Close />
              </Toast.Content>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      </Toast.Portal>
    </div>
  );
}

export default function ToastDemo() {
  return (
    <Toast.Provider>
      <Editor />
    </Toast.Provider>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/toast`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Toast } from '@briar-ui/react/toast';

<Toast.Provider>
  <Toast.Portal>
    <Toast.Viewport>
      {/* Stacked toasts */}
      <Toast.Root>
        <Toast.Content>
          <Toast.Title />
          <Toast.Description />
          <Toast.Action />
          <Toast.Close />
        </Toast.Content>
      </Toast.Root>

      {/* Anchored toasts */}
      <Toast.Positioner>
        <Toast.Root>
          <Toast.Arrow />
          <Toast.Content>
            <Toast.Title />
            <Toast.Description />
            <Toast.Action />
            <Toast.Close />
          </Toast.Content>
        </Toast.Root>
      </Toast.Positioner>
    </Toast.Viewport>
  </Toast.Portal>
</Toast.Provider>
```

## What Briar decides

- Toasts stand in a column, each one whole. They do not collapse into a stack that opens on hover, because that moves things under the pointer.
- A toast rises into place over 300 ms and the others move up to make room.
- It fades where it stands in 150 ms, or carries on the way it was flicked.
- A toast being dragged has no transition.

## Beyond Base UI

Everything here is optional. A prop of yours wins over Briar’s.

- `Toast.Close` is a quiet 24px square with a cross unless you pass children.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Toast on base-ui.com](https://base-ui.com/react/components/toast)

### Toast.Root

Groups all parts of an individual toast. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `swipeDirection` | `'up' \| 'down' \| 'left' \| 'right' \| ('left' \| 'right' \| 'up' \| 'down')[]` | `['down', 'right']` | Direction(s) in which the toast can be swiped to dismiss. |
| `toast` | `Toast.Root.ToastObject` | Required | The toast to render. |
| `className` | `string \| ((state: Toast.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toast.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toast.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-expanded` | Present when the toast is expanded in the viewport. `boolean` |
| `data-limited` | Present when the toast was limited because the toast limit was exceeded. `boolean` |
| `data-swipe-direction` | The direction the toast was swiped. `'up' \| 'down' \| 'left' \| 'right'` |
| `data-swiping` | Present when the toast is being swiped. `boolean` |
| `data-type` | The type of the toast. `string` |
| `data-starting-style` | Present when the toast begins animating in. |
| `data-ending-style` | Present when the toast is animating out. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--toast-height` | Indicates the measured natural height of the toast in pixels. `number` |
| `--toast-index` | Indicates the index of the toast in the list. `number` |
| `--toast-offset-y` | Indicates the vertical pixels offset of the toast in the list when expanded. `number` |
| `--toast-swipe-movement-x` | Indicates the horizontal swipe movement of the toast. `number` |
| `--toast-swipe-movement-y` | Indicates the vertical swipe movement of the toast. `number` |

### Toast.Provider

Provides a context for creating and managing toasts.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `limit` | `number` | `3` | The maximum number of toasts that can be displayed at once. When the limit is exceeded, the oldest toasts are marked as `limited` (via the `data-limited` attribute) rather than removed, so they can be hidden or animated out. |
| `toastManager` | `ToastManager` |  | A global manager for toasts to use outside of a React component. |
| `timeout` | `number` | `5000` | The default amount of time (in ms) before a toast is auto dismissed. A value of `0` will prevent the toast from being dismissed automatically. |
| `children` | `React.ReactNode` |  |  |

### Toast.Portal

A portal element that moves the viewport to a different part of the DOM. By default, the portal element is appended to `<body>`. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `container` | `HTMLElement \| ShadowRoot \| React.RefObject<HTMLElement \| ShadowRoot \| null> \| null` |  | A parent element to render the portal element into. |
| `className` | `string \| ((state: Toast.Portal.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toast.Portal.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toast.Portal.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Toast.Positioner

Positions the toast against the anchor. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disableAnchorTracking` | `boolean` | `false` | Whether to disable the popup from tracking any layout shift of its positioning anchor. |
| `toast` | `ToastObject<any>` | Required | The toast object associated with the positioner. |
| `align` | `Align` | `'center'` | How to align the popup relative to the specified side. |
| `alignOffset` | `number \| OffsetFunction` | `0` | Additional offset along the alignment axis in pixels. Also accepts a function that returns the offset to read the dimensions of the anchor and positioner elements, along with its side and alignment. The function takes a `data` object parameter with the following properties: `data.anchor`: the dimensions of the anchor element with properties `width` and `height`. `data.positioner`: the dimensions of the positioner element with properties `width` and `height`. `data.side`: which side of the anchor element the positioner is aligned against. `data.align`: how the positioner is aligned relative to the specified side. |
| `side` | `Side` | `'top'` | Which side of the anchor element to align the toast against. May automatically change to avoid collisions. |
| `sideOffset` | `number \| OffsetFunction` | `0` | Distance between the anchor and the popup in pixels. Also accepts a function that returns the distance to read the dimensions of the anchor and positioner elements, along with its side and alignment. The function takes a `data` object parameter with the following properties: `data.anchor`: the dimensions of the anchor element with properties `width` and `height`. `data.positioner`: the dimensions of the positioner element with properties `width` and `height`. `data.side`: which side of the anchor element the positioner is aligned against. `data.align`: how the positioner is aligned relative to the specified side. |
| `arrowPadding` | `number` | `5` | Minimum distance to maintain between the arrow and the edges of the popup. Use it to prevent the arrow element from hanging out of the rounded corners of a popup. |
| `anchor` | `Element \| null` |  | An element to position the toast against. |
| `collisionAvoidance` | `CollisionAvoidance` |  | Determines how to handle collisions when positioning the popup. `side` controls overflow on the preferred placement axis (`top`/`bottom` or `left`/`right`): `'flip'`: keep the requested side when it fits; otherwise try the opposite side (`top` and `bottom`, or `left` and `right`). `'shift'`: never change side; keep the requested side and move the popup within the clipping boundary so it stays visible. `'none'`: do not correct side-axis overflow. `align` controls overflow on the alignment axis (`start`/`center`/`end`): `'flip'`: keep side, but swap `start` and `end` when the requested alignment overflows. `'shift'`: keep side and requested alignment, then nudge the popup along the alignment axis to fit. `'none'`: do not correct alignment-axis overflow. `fallbackAxisSide` controls fallback behavior on the perpendicular axis when the preferred axis cannot fit: `'start'`: allow perpendicular fallback and try the logical start side first (`top` before `bottom`, or `left` before `right` in LTR). `'end'`: allow perpendicular fallback and try the logical end side first (`bottom` before `top`, or `right` before `left` in LTR). `'none'`: do not fallback to the perpendicular axis. When `side` is `'shift'`, explicitly setting `align` only supports `'shift'` or `'none'`. If `align` is omitted, it defaults to `'flip'`. |
| `collisionBoundary` | `Boundary` | `'clipping-ancestors'` | An element or a rectangle that delimits the area that the popup is confined to. |
| `collisionPadding` | `Padding` | `5` | Additional space to maintain from the edge of the collision boundary. |
| `sticky` | `boolean` | `false` | Whether to maintain the popup in the viewport after the anchor element was scrolled out of view. |
| `positionMethod` | `'absolute' \| 'fixed'` | `'absolute'` | Determines which CSS `position` property to use. |
| `className` | `string \| ((state: Toast.Positioner.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toast.Positioner.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toast.Positioner.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-anchor-hidden` | Present when the anchor is hidden. |
| `data-align` | Indicates how the toast is aligned relative to specified side. `'start' \| 'center' \| 'end'` |
| `data-side` | Indicates which side the toast is positioned relative to the trigger. `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-end' \| 'inline-start'` |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--anchor-height` | The anchor's height. `number` |
| `--anchor-width` | The anchor's width. `number` |
| `--available-height` | The available height between the anchor and the edge of the viewport. `number` |
| `--available-width` | The available width between the anchor and the edge of the viewport. `number` |
| `--transform-origin` | The coordinates that this element is anchored to. Used for animations and transitions. `string` |

### Toast.Arrow

Displays an element positioned against the toast anchor. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Toast.Arrow.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toast.Arrow.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toast.Arrow.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-uncentered` | Present when the toast arrow is uncentered. |
| `data-align` | Indicates how the toast is aligned relative to specified side. `'start' \| 'center' \| 'end'` |
| `data-side` | Indicates which side the toast is positioned relative to the anchor. `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-end' \| 'inline-start'` |

### Toast.Content

A container for the contents of a toast. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Toast.Content.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toast.Content.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toast.Content.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-behind` | Present when the toast is behind the frontmost toast in the stack. `boolean` |
| `data-expanded` | Present when the toast viewport is expanded. `boolean` |

### Toast.Title

A title that labels the toast. Renders an `<h2>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Toast.Title.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toast.Title.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toast.Title.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-type` | The type of the toast. `string` |

### Toast.Description

A description that describes the toast. Can be used as the default message for the toast when no title is provided. Renders a `<p>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Toast.Description.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toast.Description.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toast.Description.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-type` | The type of the toast. `string` |

### Toast.Close

Closes the toast when clicked. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `className` | `string \| ((state: Toast.Close.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toast.Close.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toast.Close.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-type` | The type of the toast. `string` |

### Toast.Action

Performs an action when clicked. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `className` | `string \| ((state: Toast.Action.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toast.Action.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toast.Action.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-type` | The type of the toast. `string` |

### Toast.Viewport

A container viewport for toasts. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Toast.Viewport.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Toast.Viewport.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Toast.Viewport.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-expanded` | Indicates toasts are expanded in the viewport. `boolean` |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--toast-frontmost-height` | Indicates the height of the frontmost toast. `number` |

</details>

Before: [Tabs](tabs.md). Next: [Toggle](toggle.md).
