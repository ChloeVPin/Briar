[Showcase](../README.md) / Components

# Tooltip

A name for a control, shown on hover or focus. Posture: floating.

<a href="https://briar.vercel.app/docs/components/tooltip"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/tooltip-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/tooltip-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/tooltip-dark.webp"><img src="../media/components/tooltip.webp" width="800" alt="Three buttons with an icon each. The pointer rests on one and its name appears, and the names of the others follow at once."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/tooltip). This is the source of what is in the picture.

```tsx
'use client';

import { ArrowUpRightIcon, CopyIcon, SearchIcon } from '@briar-ui/react/icons';
import { Tooltip } from '@briar-ui/react/tooltip';

const tools = [
  { name: 'Look closer', icon: <SearchIcon /> },
  { name: 'Copy link', icon: <CopyIcon /> },
  { name: 'Open in a new window', icon: <ArrowUpRightIcon /> },
];

export default function TooltipDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <img src="/earth-studies/fans-thumb.webp" alt="" width={125} height={80} />
      <div>
        <strong>Fans of the Arctic</strong>
        <div>Pages 28 and 29</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <Tooltip.Provider>
            {tools.map(({ name, icon }) => (
              <Tooltip.Root key={name}>
                <Tooltip.Trigger data-icon-only aria-label={name}>
                  {icon}
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Positioner side="bottom">
                    <Tooltip.Popup>{name}</Tooltip.Popup>
                  </Tooltip.Positioner>
                </Tooltip.Portal>
              </Tooltip.Root>
            ))}
          </Tooltip.Provider>
        </div>
      </div>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/tooltip`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Tooltip } from '@briar-ui/react/tooltip';

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger />
    <Tooltip.Portal>
      <Tooltip.Positioner>
        <Tooltip.Popup>
          <Tooltip.Arrow />
          <Tooltip.Viewport />
        </Tooltip.Popup>
      </Tooltip.Positioner>
    </Tooltip.Portal>
  </Tooltip.Root>
</Tooltip.Provider>
```

## What Briar decides

- The same surface as a menu or a dialog, with a hairline and a shadow.
- Waits 600 ms before the first one, as Base UI does. A neighbour reached soon after appears at once, with no fade.
- Shown by keyboard focus, it appears immediately.
- A finger cannot hover, so on a touch screen it never shows. Name an icon’s button with `aria-label`, and put nothing in a tooltip that is said nowhere else.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Tooltip on base-ui.com](https://base-ui.com/react/components/tooltip)

### Tooltip.Root

Groups all parts of the tooltip. Doesn't render its own HTML element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether the tooltip is initially open. To render a controlled tooltip, use the `open` prop instead. |
| `open` | `boolean` |  | Whether the tooltip is currently open. |
| `onOpenChange` | `((open: boolean, eventDetails: Tooltip.Root.ChangeEventDetails) => void)` |  | Event handler called when the tooltip is opened or closed. |
| `actionsRef` | `React.RefObject<Tooltip.Root.Actions \| null>` |  | A ref to imperative actions. `unmount`: Ends the closing phase of the tooltip after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the tooltip completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. `close`: Closes the tooltip imperatively when called. |
| `defaultTriggerId` | `string \| null` |  | ID of the trigger that the tooltip is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open tooltip. |
| `handle` | `Tooltip.Handle<Payload>` |  | A handle to associate the tooltip with a trigger. If specified, allows external triggers to control the tooltip's open state. Can be created with the Tooltip.createHandle() method. |
| `onOpenChangeComplete` | `((open: boolean) => void)` |  | Event handler called after any animations complete when the tooltip is opened or closed. |
| `triggerId` | `string \| null` |  | ID of the trigger that the tooltip is associated with. This is useful in conjunction with the `open` prop to create a controlled tooltip. There's no need to specify this prop when the tooltip is uncontrolled (that is, when the `open` prop is not set). |
| `trackCursorAxis` | `'none' \| 'x' \| 'y' \| 'both'` | `'none'` | Determines which axis the tooltip should track the cursor on. |
| `disabled` | `boolean` | `false` | Whether the tooltip is disabled. |
| `disableHoverablePopup` | `boolean` | `false` | Whether the tooltip contents can be hovered without closing the tooltip. |
| `children` | `React.ReactNode \| PayloadChildRenderFunction<Payload>` |  | The content of the tooltip. This can be a regular React node or a render function that receives the `payload` of the active trigger. |

### Tooltip.Provider

Provides a shared delay for multiple tooltips. The grouping logic ensures that once a tooltip becomes visible, the adjacent tooltips will be shown instantly.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `delay` | `number` |  | How long to wait before opening the tooltip on hover. Specified in milliseconds. |
| `closeDelay` | `number` |  | How long to wait before closing a tooltip. Specified in milliseconds. |
| `timeout` | `number` | `400` | Another tooltip will open instantly if the previous tooltip is closed within this timeout. Specified in milliseconds. |
| `children` | `React.ReactNode` |  |  |

### Tooltip.Trigger

An element to attach the tooltip to. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `closeOnClick` | `boolean` | `true` | Whether the tooltip should close when this trigger is clicked. |
| `handle` | `Tooltip.Handle<Payload>` |  | A handle to associate the trigger with a tooltip. |
| `payload` | `Payload` |  | A payload to pass to the tooltip when it is opened. |
| `disabled` | `boolean` | `false` | If `true`, the tooltip will not open when interacting with this trigger. Note that this doesn't apply the `disabled` attribute to the trigger element. If you want to disable the trigger element itself, you can pass the `disabled` prop to the trigger element via the `render` prop. |
| `delay` | `number` | `600` | How long to wait before opening the tooltip on hover. Specified in milliseconds. |
| `closeDelay` | `number` | `0` | How long to wait before closing the tooltip. Specified in milliseconds. |
| `className` | `string \| ((state: Tooltip.Trigger.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Tooltip.Trigger.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Tooltip.Trigger.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the corresponding tooltip is open. |
| `data-trigger-disabled` | Present when the trigger is disabled, either by the `disabled` prop or by a parent `<Tooltip.Root>` component. |

### Tooltip.Portal

A portal element that moves the popup to a different part of the DOM. By default, the portal element is appended to `<body>`. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `container` | `HTMLElement \| ShadowRoot \| React.RefObject<HTMLElement \| ShadowRoot \| null> \| null` |  | A parent element to render the portal element into. |
| `className` | `string \| ((state: Tooltip.Portal.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Tooltip.Portal.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the portal mounted in the DOM while the popup is hidden. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Tooltip.Portal.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Tooltip.Positioner

Positions the tooltip against the trigger. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disableAnchorTracking` | `boolean` | `false` | Whether to disable the popup from tracking any layout shift of its positioning anchor. |
| `align` | `Align` | `'center'` | How to align the popup relative to the specified side. |
| `alignOffset` | `number \| OffsetFunction` | `0` | Additional offset along the alignment axis in pixels. Also accepts a function that returns the offset to read the dimensions of the anchor and positioner elements, along with its side and alignment. The function takes a `data` object parameter with the following properties: `data.anchor`: the dimensions of the anchor element with properties `width` and `height`. `data.positioner`: the dimensions of the positioner element with properties `width` and `height`. `data.side`: which side of the anchor element the positioner is aligned against. `data.align`: how the positioner is aligned relative to the specified side. |
| `side` | `Side` | `'top'` | Which side of the anchor element to align the popup against. May automatically change to avoid collisions. |
| `sideOffset` | `number \| OffsetFunction` | `0` | Distance between the anchor and the popup in pixels. Also accepts a function that returns the distance to read the dimensions of the anchor and positioner elements, along with its side and alignment. The function takes a `data` object parameter with the following properties: `data.anchor`: the dimensions of the anchor element with properties `width` and `height`. `data.positioner`: the dimensions of the positioner element with properties `width` and `height`. `data.side`: which side of the anchor element the positioner is aligned against. `data.align`: how the positioner is aligned relative to the specified side. |
| `arrowPadding` | `number` | `5` | Minimum distance to maintain between the arrow and the edges of the popup. Use it to prevent the arrow element from hanging out of the rounded corners of a popup. |
| `anchor` | `Element \| VirtualElement \| React.RefObject<Element \| null> \| (() => Element \| VirtualElement \| null) \| null` |  | An element to position the popup against. By default, the popup will be positioned against the trigger. |
| `collisionAvoidance` | `CollisionAvoidance` |  | Determines how to handle collisions when positioning the popup. `side` controls overflow on the preferred placement axis (`top`/`bottom` or `left`/`right`): `'flip'`: keep the requested side when it fits; otherwise try the opposite side (`top` and `bottom`, or `left` and `right`). `'shift'`: never change side; keep the requested side and move the popup within the clipping boundary so it stays visible. `'none'`: do not correct side-axis overflow. `align` controls overflow on the alignment axis (`start`/`center`/`end`): `'flip'`: keep side, but swap `start` and `end` when the requested alignment overflows. `'shift'`: keep side and requested alignment, then nudge the popup along the alignment axis to fit. `'none'`: do not correct alignment-axis overflow. `fallbackAxisSide` controls fallback behavior on the perpendicular axis when the preferred axis cannot fit: `'start'`: allow perpendicular fallback and try the logical start side first (`top` before `bottom`, or `left` before `right` in LTR). `'end'`: allow perpendicular fallback and try the logical end side first (`bottom` before `top`, or `right` before `left` in LTR). `'none'`: do not fallback to the perpendicular axis. When `side` is `'shift'`, explicitly setting `align` only supports `'shift'` or `'none'`. If `align` is omitted, it defaults to `'flip'`. |
| `collisionBoundary` | `Boundary` | `'clipping-ancestors'` | An element or a rectangle that delimits the area that the popup is confined to. |
| `collisionPadding` | `Padding` | `5` | Additional space to maintain from the edge of the collision boundary. |
| `sticky` | `boolean` | `false` | Whether to maintain the popup in the viewport after the anchor element was scrolled out of view. |
| `positionMethod` | `'absolute' \| 'fixed'` | `'absolute'` | Determines which CSS `position` property to use. |
| `className` | `string \| ((state: Tooltip.Positioner.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Tooltip.Positioner.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Tooltip.Positioner.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the tooltip is open. |
| `data-closed` | Present when the tooltip is closed. |
| `data-anchor-hidden` | Present when the anchor is hidden. |
| `data-align` | Indicates how the popup is aligned relative to specified side. `'start' \| 'center' \| 'end'` |
| `data-side` | Indicates which side the popup is positioned relative to the trigger. `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-end' \| 'inline-start'` |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--anchor-height` | The anchor's height. `number` |
| `--anchor-width` | The anchor's width. `number` |
| `--available-height` | The available height between the trigger and the edge of the viewport. `number` |
| `--available-width` | The available width between the trigger and the edge of the viewport. `number` |
| `--positioner-height` | The height of the tooltip's positioner. It is important to set `height` to this value when using CSS to animate size changes. `number` |
| `--positioner-width` | The width of the tooltip's positioner. It is important to set `width` to this value when using CSS to animate size changes. `number` |
| `--transform-origin` | The coordinates that this element is anchored to. Used for animations and transitions. `string` |

### Tooltip.Popup

A container for the tooltip contents. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Tooltip.Popup.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Tooltip.Popup.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Tooltip.Popup.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the tooltip is open. |
| `data-closed` | Present when the tooltip is closed. |
| `data-align` | Indicates how the popup is aligned relative to specified side. `'start' \| 'center' \| 'end'` |
| `data-instant` | Present if animations should be instant. `'delay' \| 'dismiss' \| 'focus'` |
| `data-side` | Indicates which side the popup is positioned relative to the trigger. `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-end' \| 'inline-start'` |
| `data-starting-style` | Present when the tooltip begins animating in. |
| `data-ending-style` | Present when the tooltip is animating out. |

### Tooltip.Arrow

Displays an element positioned against the tooltip anchor. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Tooltip.Arrow.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Tooltip.Arrow.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Tooltip.Arrow.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the tooltip is open. |
| `data-closed` | Present when the tooltip is closed. |
| `data-uncentered` | Present when the tooltip arrow is uncentered. |
| `data-align` | Indicates how the popup is aligned relative to specified side. `'start' \| 'center' \| 'end'` |
| `data-instant` | Present if animations should be instant. `'delay' \| 'dismiss' \| 'focus'` |
| `data-side` | Indicates which side the popup is positioned relative to the trigger. `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-end' \| 'inline-start'` |

### Tooltip.Viewport

A viewport for displaying content transitions. This component is only required if one popup can be opened by multiple triggers, its content changes based on the trigger, and switching between them is animated. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` |  | The content to render inside the transition container. |
| `className` | `string \| ((state: Tooltip.Viewport.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Tooltip.Viewport.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Tooltip.Viewport.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-activation-direction` | Indicates the direction from which the popup was activated. This can be used to create directional animations based on how the popup was triggered. Contains space-separated values for both horizontal and vertical axes. `` `${'left' \| 'right' \| ''} ${'down' \| 'up' \| ''}` `` |
| `data-current` | Applied to the direct child of the viewport when no transitions are present or the new content when it's entering. |
| `data-instant` | Present if animations should be instant. `'delay' \| 'dismiss' \| 'focus'` |
| `data-previous` | Applied to the direct child of the viewport that contains the exiting content when transitions are present. |
| `data-transitioning` | Indicates that the viewport is currently transitioning between old and new content. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--popup-height` | The height of the parent popup. This variable is placed on the 'previous' container and stores the height of the popup when the previous content was rendered. It can be used to freeze the dimensions of the popup when animating between different content. |
| `--popup-width` | The width of the parent popup. This variable is placed on the 'previous' container and stores the width of the popup when the previous content was rendered. It can be used to freeze the dimensions of the popup when animating between different content. |

</details>

Before: [Toolbar](toolbar.md). Next: [Accordion](accordion.md).
