[Showcase](../README.md) / Components

# Menu

A list of actions that hangs from a trigger. Posture: floating.

<a href="https://briar.vercel.app/docs/components/menu"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/menu-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/menu-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/menu-dark.webp"><img src="../media/components/menu.webp" width="800" alt="More is pressed. A menu opens under it, Share opens another beside it, and Copy link is chosen."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/menu). This is the source of what is in the picture.

```tsx
'use client';

import { ChevronDownIcon } from '@briar-ui/react/icons';
import { Menu } from '@briar-ui/react/menu';

export default function MenuDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <img src="/earth-studies/delta-thumb.webp" alt="" width={100} height={64} />
      <div>
        <strong>Spring</strong>
        <div>Rivers, 64 pages</div>
      </div>
      <Menu.Root>
        <Menu.Trigger>
          More
          <ChevronDownIcon />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Rename</Menu.Item>
              <Menu.Item>Duplicate</Menu.Item>
              <Menu.SubmenuRoot>
                <Menu.SubmenuTrigger>Share</Menu.SubmenuTrigger>
                <Menu.Portal>
                  <Menu.Positioner>
                    <Menu.Popup>
                      <Menu.Item>Copy link</Menu.Item>
                      <Menu.Item>Send by email</Menu.Item>
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.SubmenuRoot>
              <Menu.Separator />
              <Menu.Item>Archive</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/menu`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Menu } from '@briar-ui/react/menu';

<Menu.FilterProvider>
  <Menu.Root>
    <Menu.Trigger />
    <Menu.Portal>
      <Menu.Backdrop />
      <Menu.Positioner>
        <Menu.Popup>
          <Menu.Arrow />
          <Menu.Input />
          <Menu.Clear />
          <Menu.Empty />

          <Menu.List>
            <Menu.Item />
            <Menu.LinkItem />
            <Menu.Separator />

            <Menu.SubmenuRoot>
              <Menu.SubmenuTrigger />
            </Menu.SubmenuRoot>

            <Menu.Group>
              <Menu.GroupLabel />
            </Menu.Group>

            <Menu.RadioGroup>
              <Menu.GroupLabel />
              <Menu.RadioItem>
                <Menu.RadioItemIndicator />
              </Menu.RadioItem>
            </Menu.RadioGroup>

            <Menu.CheckboxItem>
              <Menu.CheckboxItemIndicator />
            </Menu.CheckboxItem>
          </Menu.List>

          <Menu.Viewport />
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
</Menu.FilterProvider>
```

## What Briar decides

- Opens complete, with no entrance. Leaves with a 100 ms fade. Closed from the keyboard, it skips the fade too.
- The trigger stays pressed for as long as its menu is open.
- Its leading edge meets the trigger’s, 4px away, and item text starts on the same vertical line as the trigger’s text.
- The highlight follows the pointer with no transition.
- A submenu overlaps its parent and shifts so its first row is level with the row that opened it.
- If any row can be checked, every row reserves the mark column, so text stays aligned.

## Internal motion

The highlight slides from the row you left to the row you are on. It is off until `--briar-internal-motion` is 1. [See it off and on](https://briar.vercel.app/docs/internal-motion).

## Beyond Base UI

Everything here is optional. A prop of yours wins over Briar’s.

- `Menu.Positioner` defaults to `align="start"` and `sideOffset={4}`.
- `Menu.SubmenuTrigger` appends a chevron. Hide `.briar-submenu-chevron` to remove it.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Menu on base-ui.com](https://base-ui.com/react/components/menu)

### Menu.Root

Groups all parts of the menu. Doesn't render its own HTML element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether the menu is initially open. To render a controlled menu, use the `open` prop instead. |
| `open` | `boolean` |  | Whether the menu is currently open. |
| `onOpenChange` | `((open: boolean, eventDetails: Menu.Root.ChangeEventDetails) => void)` |  | Event handler called when the menu is opened or closed. |
| `highlightItemOnHover` | `boolean` | `true` | Whether moving the pointer over items should highlight them. Disabling this prop allows CSS `:hover` to be differentiated from the `:focus` (`data-highlighted`) state. |
| `actionsRef` | `React.RefObject<Menu.Root.Actions \| null>` |  | A ref to imperative actions. `unmount`: Ends the closing phase of the menu after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the menu completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. `close`: Closes the menu imperatively when called. |
| `closeParentOnEsc` | `boolean` | `false` | When in a submenu, determines whether pressing the Escape key closes the entire menu, or only the current child menu. |
| `defaultTriggerId` | `string \| null` |  | ID of the trigger that the menu is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open menu. |
| `handle` | `Menu.Handle<Payload>` |  | A handle to associate the menu with a trigger. If specified, allows external triggers to control the menu's open state. |
| `loopFocus` | `boolean` | `true` | Whether to loop keyboard focus back to the first item when the end of the list is reached while using the arrow keys. |
| `modal` | `boolean` | `true` | Determines if the menu enters a modal state when open. `true`: user interaction is limited to the menu: document page scroll is locked and pointer interactions on outside elements are disabled. `false`: user interaction with the rest of the document is allowed. On touch devices, a `true` modal blocks outside taps but leaves the page scrollable unless the popup spans nearly the full viewport width, matching native iOS behavior. Nested menus ignore this prop, and menus opened by hover are never modal. |
| `onItemHighlighted` | `((highlightedItem: HTMLElement \| undefined, eventDetails: Menu.Root.HighlightEventDetails) => void)` |  | Callback fired when an item is highlighted or unhighlighted. Receives the highlighted item element (or `undefined` if no item is highlighted) and details containing the reason for the change, the event, and the item's text label. The `reason` can be: `'keyboard'`: the highlight changed due to keyboard navigation. `'pointer'`: the highlight changed due to pointer hovering. The event may be a `MouseEvent` rather than a `PointerEvent`. `'none'`: the highlight changed for another reason, such as automatic highlighting while filtering, the item list changing, or the popup opening or closing. |
| `onOpenChangeComplete` | `((open: boolean) => void)` |  | Event handler called after any animations complete when the menu is opened or closed. |
| `triggerId` | `string \| null` |  | ID of the trigger that the menu is associated with. This is useful in conjunction with the `open` prop to create a controlled menu. There's no need to specify this prop when the menu is uncontrolled (that is, when the `open` prop is not set). |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `orientation` | `Menu.Root.Orientation` | `'vertical'` | The visual orientation of the menu. Controls whether roving focus uses up/down or left/right arrow keys. |
| `children` | `React.ReactNode \| PayloadChildRenderFunction<Payload>` |  | The content of the menu. This can be a regular React node or a render function that receives the `payload` of the active trigger. |

### Menu.Trigger

A button that opens the menu. Renders a `<button>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `handle` | `Menu.Handle<Payload>` |  | A handle to associate the trigger with a menu. |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `payload` | `Payload` |  | A payload to pass to the menu when it is opened. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `openOnHover` | `boolean` |  | Whether the menu should also open when the trigger is hovered. |
| `delay` | `number` | `100` | How long to wait before the menu may be opened on hover. Specified in milliseconds. Requires the `openOnHover` prop. |
| `closeDelay` | `number` | `0` | How long to wait before closing the menu that was opened on hover. Specified in milliseconds. Requires the `openOnHover` prop. |
| `children` | `React.ReactNode` |  |  |
| `className` | `string \| ((state: Menu.Trigger.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Trigger.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Trigger.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the corresponding menu is open. |
| `data-pressed` | Present when the trigger is pressed. |
| `data-disabled` | Present when the trigger is disabled. |

### Menu.Input

A search field that filters the menu items. Requires the menu to be wrapped in `Menu.FilterProvider`. Renders an `<input>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Menu.Input.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Input.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Input.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-highlighted` | Present while the input shows its focus ring. Cleared when keyboard navigation highlights an item. |

### Menu.Clear

A button that clears the input text. Requires the menu to be wrapped in `Menu.FilterProvider`. Renders a `<button>` element when the input has text.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `className` | `string \| ((state: Menu.Clear.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Clear.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Clear.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the button is disabled. |

### Menu.List

Groups menu items so other content, such as a filter input, can share the popup. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Menu.List.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.List.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.List.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Menu.Portal

A portal element that moves the popup to a different part of the DOM. By default, the portal element is appended to `<body>`. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `container` | `HTMLElement \| ShadowRoot \| React.RefObject<HTMLElement \| ShadowRoot \| null> \| null` |  | A parent element to render the portal element into. |
| `className` | `string \| ((state: Menu.Portal.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Portal.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the portal mounted in the DOM while the popup is hidden. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Portal.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Menu.Backdrop

An overlay displayed beneath the menu popup. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Menu.Backdrop.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Backdrop.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Backdrop.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the menu is open. |
| `data-closed` | Present when the menu is closed. |
| `data-starting-style` | Present when the menu begins animating in. |
| `data-ending-style` | Present when the menu is animating out. |

### Menu.Positioner

Positions the menu popup against the trigger. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disableAnchorTracking` | `boolean` | `false` | Whether to disable the popup from tracking any layout shift of its positioning anchor. |
| `align` | `Align` | `'center'` | How to align the popup relative to the specified side. Submenus and menubars default to `'start'`. |
| `alignOffset` | `number \| OffsetFunction` | `0` | Additional offset along the alignment axis in pixels. Also accepts a function that returns the offset to read the dimensions of the anchor and positioner elements, along with its side and alignment. The function takes a `data` object parameter with the following properties: `data.anchor`: the dimensions of the anchor element with properties `width` and `height`. `data.positioner`: the dimensions of the positioner element with properties `width` and `height`. `data.side`: which side of the anchor element the positioner is aligned against. `data.align`: how the positioner is aligned relative to the specified side. |
| `side` | `Side` | `'bottom'` | Which side of the anchor element to align the popup against. May automatically change to avoid collisions. Submenus and vertical menubars default to `'inline-end'`. |
| `sideOffset` | `number \| OffsetFunction` | `0` | Distance between the anchor and the popup in pixels. Also accepts a function that returns the distance to read the dimensions of the anchor and positioner elements, along with its side and alignment. The function takes a `data` object parameter with the following properties: `data.anchor`: the dimensions of the anchor element with properties `width` and `height`. `data.positioner`: the dimensions of the positioner element with properties `width` and `height`. `data.side`: which side of the anchor element the positioner is aligned against. `data.align`: how the positioner is aligned relative to the specified side. |
| `arrowPadding` | `number` | `5` | Minimum distance to maintain between the arrow and the edges of the popup. Use it to prevent the arrow element from hanging out of the rounded corners of a popup. |
| `anchor` | `Element \| VirtualElement \| React.RefObject<Element \| null> \| (() => Element \| VirtualElement \| null) \| null` |  | An element to position the popup against. By default, the popup will be positioned against the trigger. |
| `collisionAvoidance` | `CollisionAvoidance` |  | Determines how to handle collisions when positioning the popup. `side` controls overflow on the preferred placement axis (`top`/`bottom` or `left`/`right`): `'flip'`: keep the requested side when it fits; otherwise try the opposite side (`top` and `bottom`, or `left` and `right`). `'shift'`: never change side; keep the requested side and move the popup within the clipping boundary so it stays visible. `'none'`: do not correct side-axis overflow. `align` controls overflow on the alignment axis (`start`/`center`/`end`): `'flip'`: keep side, but swap `start` and `end` when the requested alignment overflows. `'shift'`: keep side and requested alignment, then nudge the popup along the alignment axis to fit. `'none'`: do not correct alignment-axis overflow. `fallbackAxisSide` controls fallback behavior on the perpendicular axis when the preferred axis cannot fit: `'start'`: allow perpendicular fallback and try the logical start side first (`top` before `bottom`, or `left` before `right` in LTR). `'end'`: allow perpendicular fallback and try the logical end side first (`bottom` before `top`, or `right` before `left` in LTR). `'none'`: do not fallback to the perpendicular axis. When `side` is `'shift'`, explicitly setting `align` only supports `'shift'` or `'none'`. If `align` is omitted, it defaults to `'flip'`. |
| `collisionBoundary` | `Boundary` | `'clipping-ancestors'` | An element or a rectangle that delimits the area that the popup is confined to. |
| `collisionPadding` | `Padding` | `5` | Additional space to maintain from the edge of the collision boundary. |
| `sticky` | `boolean` | `false` | Whether to maintain the popup in the viewport after the anchor element was scrolled out of view. |
| `positionMethod` | `'absolute' \| 'fixed'` | `'absolute'` | Determines which CSS `position` property to use. |
| `className` | `string \| ((state: Menu.Positioner.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Positioner.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Positioner.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the menu popup is open. |
| `data-closed` | Present when the menu popup is closed. |
| `data-anchor-hidden` | Present when the anchor is hidden. |
| `data-align` | Indicates how the popup is aligned relative to the specified side. `'start' \| 'center' \| 'end'` |
| `data-side` | Indicates which side the popup is positioned relative to the anchor. `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-end' \| 'inline-start'` |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--anchor-height` | The anchor's height. `number` |
| `--anchor-width` | The anchor's width. `number` |
| `--available-height` | The available height between the anchor and the edge of the viewport. `number` |
| `--available-width` | The available width between the anchor and the edge of the viewport. `number` |
| `--positioner-height` | The height of the menu's positioner. It is important to set `height` to this value when using CSS to animate size changes. `number` |
| `--positioner-width` | The width of the menu's positioner. It is important to set `width` to this value when using CSS to animate size changes. `number` |
| `--transform-origin` | The coordinates that this element is anchored to. Used for animations and transitions. `string` |

### Menu.Popup

A container for the menu items. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `finalFocus` | `boolean \| React.RefObject<HTMLElement \| null> \| ((closeType: InteractionType) => boolean \| void \| HTMLElement \| null)` |  | Determines the element to focus when the menu is closed. `false`: Do not move focus. `true`: Move focus based on the default behavior (trigger or previously focused element). `RefObject`: Move focus to the ref element. `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing. |
| `children` | `React.ReactNode` |  |  |
| `className` | `string \| ((state: Menu.Popup.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Popup.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Popup.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the menu is open. |
| `data-closed` | Present when the menu is closed. |
| `data-align` | Indicates how the popup is aligned relative to specified side. `'start' \| 'center' \| 'end'` |
| `data-instant` | Present if animations should be instant. `'click' \| 'dismiss' \| 'group' \| 'trigger-change'` |
| `data-side` | Indicates which side the popup is positioned relative to the anchor. `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-end' \| 'inline-start'` |
| `data-starting-style` | Present when the menu begins animating in. |
| `data-ending-style` | Present when the menu is animating out. |

### Menu.Arrow

Displays an element positioned against the menu anchor. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Menu.Arrow.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Arrow.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Arrow.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the menu popup is open. |
| `data-closed` | Present when the menu popup is closed. |
| `data-uncentered` | Present when the menu arrow is uncentered. |
| `data-align` | Indicates how the popup is aligned relative to specified side. `'start' \| 'center' \| 'end'` |
| `data-side` | Indicates which side the popup is positioned relative to the anchor. `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-end' \| 'inline-start'` |

### Menu.Item

An individual interactive item in the menu. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Overrides the text used for keyboard text navigation and filtering. Falls back to the rendered text when not provided. |
| `onClick` | `((event: BaseUIEvent<React.MouseEvent<HTMLDivElement, MouseEvent>>) => void)` |  | The click handler for the menu item. |
| `closeOnClick` | `boolean` | `true` | Whether to close the menu when the item is clicked. |
| `nativeButton` | `boolean` | `false` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `true` if the rendered element is a native button. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `className` | `string \| ((state: Menu.Item.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Item.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Item.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-highlighted` | Present when the menu item is highlighted. |
| `data-disabled` | Present when the menu item is disabled. |

### Menu.Viewport

A viewport for displaying content transitions. This component is only required if one popup can be opened by multiple triggers, its content changes based on the trigger, and switching between them is animated. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` |  | The content to render inside the transition container. |
| `className` | `string \| ((state: Menu.Viewport.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Viewport.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Viewport.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-activation-direction` | Indicates the direction from which the popup was activated. This can be used to create directional animations based on how the popup was triggered. Contains space-separated values for both horizontal and vertical axes. `` `${'left' \| 'right' \| ''} ${'down' \| 'up' \| ''}` `` |
| `data-current` | Applied to the direct child of the viewport when no transitions are present or the new content when it's entering. |
| `data-instant` | Present if animations should be instant. `'click' \| 'dismiss' \| 'group' \| 'trigger-change'` |
| `data-previous` | Applied to the direct child of the viewport that contains the exiting content when transitions are present. |
| `data-transitioning` | Indicates that the viewport is currently transitioning between old and new content. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--popup-height` | The height of the parent popup. This variable is placed on the 'previous' container and stores the height of the popup when the previous content was rendered. It can be used to freeze the dimensions of the popup when animating between different content. |
| `--popup-width` | The width of the parent popup. This variable is placed on the 'previous' container and stores the width of the popup when the previous content was rendered. It can be used to freeze the dimensions of the popup when animating between different content. |

### Menu.Group

Groups related menu items with the corresponding label. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` |  | The content of the component. |
| `className` | `string \| ((state: Menu.Group.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Group.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Group.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Menu.GroupLabel

An accessible label that is automatically associated with its parent group. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Menu.GroupLabel.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.GroupLabel.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.GroupLabel.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Menu.Separator

A separator element accessible to screen readers. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `Orientation` | `'horizontal'` | The orientation of the separator. |
| `className` | `string \| ((state: SeparatorState) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: SeparatorState) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: SeparatorState) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the separator. `'horizontal' \| 'vertical'` |

### Menu.Empty

A message shown when the menu has no matching items. Requires the menu to be wrapped in `Menu.FilterProvider`. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Menu.Empty.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.Empty.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.Empty.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Menu.SubmenuRoot

Groups all parts of a submenu. Doesn't render its own HTML element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether the menu is initially open. To render a controlled menu, use the `open` prop instead. |
| `open` | `boolean` |  | Whether the menu is currently open. |
| `onOpenChange` | `((open: boolean, eventDetails: Menu.SubmenuRoot.ChangeEventDetails) => void)` |  | Event handler called when the menu is opened or closed. |
| `highlightItemOnHover` | `boolean` | `true` | Whether moving the pointer over items should highlight them. Disabling this prop allows CSS `:hover` to be differentiated from the `:focus` (`data-highlighted`) state. |
| `actionsRef` | `React.RefObject<Menu.Root.Actions \| null>` |  | A ref to imperative actions. `unmount`: Ends the closing phase of the menu after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the menu completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. `close`: Closes the menu imperatively when called. |
| `closeParentOnEsc` | `boolean` | `false` | When in a submenu, determines whether pressing the Escape key closes the entire menu, or only the current child menu. |
| `loopFocus` | `boolean` | `true` | Whether to loop keyboard focus back to the first item when the end of the list is reached while using the arrow keys. |
| `onItemHighlighted` | `((highlightedItem: HTMLElement \| undefined, eventDetails: Menu.Root.HighlightEventDetails) => void)` |  | Callback fired when an item is highlighted or unhighlighted. Receives the highlighted item element (or `undefined` if no item is highlighted) and details containing the reason for the change, the event, and the item's text label. The `reason` can be: `'keyboard'`: the highlight changed due to keyboard navigation. `'pointer'`: the highlight changed due to pointer hovering. The event may be a `MouseEvent` rather than a `PointerEvent`. `'none'`: the highlight changed for another reason, such as automatic highlighting while filtering, the item list changing, or the popup opening or closing. |
| `onOpenChangeComplete` | `((open: boolean) => void)` |  | Event handler called after any animations complete when the menu is opened or closed. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `orientation` | `Menu.Root.Orientation` | `'vertical'` | The visual orientation of the menu. Controls whether roving focus uses up/down or left/right arrow keys. |
| `children` | `React.ReactNode` |  | The content of the submenu. |

### Menu.SubmenuTrigger

A menu item that opens a submenu. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Overrides the text used for keyboard text navigation and filtering. Falls back to the rendered text when not provided. |
| `onClick` | `((event: BaseUIEvent<React.MouseEvent<HTMLDivElement, MouseEvent>>) => void)` |  |  |
| `nativeButton` | `boolean` | `false` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `true` if the rendered element is a native button. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `openOnHover` | `boolean` | `true` | Whether the menu should also open when the trigger is hovered. |
| `delay` | `number` | `100` | How long to wait before the menu may be opened on hover. Specified in milliseconds. Requires the `openOnHover` prop. |
| `closeDelay` | `number` | `0` | How long to wait before closing the menu that was opened on hover. Specified in milliseconds. Requires the `openOnHover` prop. |
| `className` | `string \| ((state: Menu.SubmenuTrigger.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.SubmenuTrigger.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.SubmenuTrigger.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the corresponding submenu is open. |
| `data-highlighted` | Present when the submenu trigger is highlighted. |
| `data-disabled` | Present when the submenu trigger is disabled. |

### Menu.RadioGroup

Groups related radio items. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `any` |  | The uncontrolled value of the radio item that should be initially selected. To render a controlled radio group, use the `value` prop instead. |
| `value` | `any` |  | The controlled value of the radio item that should be currently selected. To render an uncontrolled radio group, use the `defaultValue` prop instead. |
| `onValueChange` | `((value: any, eventDetails: Menu.RadioGroup.ChangeEventDetails) => void)` |  | Function called when the selected value changes. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `children` | `React.ReactNode` |  | The content of the component. |
| `className` | `string \| ((state: Menu.RadioGroup.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.RadioGroup.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.RadioGroup.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Menu.RadioItem

A menu item that works like a radio button in a given group. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Overrides the text used for keyboard text navigation and filtering. Falls back to the rendered text when not provided. |
| `value` | `any` | Required | Value of the radio item. This is the value that will be set in the Menu.RadioGroup when the item is selected. |
| `onClick` | `((event: BaseUIEvent<React.MouseEvent<HTMLDivElement, MouseEvent>>) => void)` |  | The click handler for the menu item. |
| `closeOnClick` | `boolean` | `false` | Whether to close the menu when the item is clicked. |
| `nativeButton` | `boolean` | `false` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `true` if the rendered element is a native button. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `className` | `string \| ((state: Menu.RadioItem.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.RadioItem.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.RadioItem.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when the menu radio item is selected. |
| `data-unchecked` | Present when the menu radio item is not selected. |
| `data-highlighted` | Present when the menu radio item is highlighted. |
| `data-disabled` | Present when the menu radio item is disabled. |

### Menu.RadioItemIndicator

Indicates whether the radio item is selected. Renders a `<span>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Menu.RadioItemIndicator.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.RadioItemIndicator.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the HTML element in the DOM when the radio item is inactive. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.RadioItemIndicator.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when the menu radio item is selected. |
| `data-unchecked` | Present when the menu radio item is not selected. |
| `data-disabled` | Present when the menu radio item is disabled. |
| `data-starting-style` | Present when the radio indicator begins animating in. |
| `data-ending-style` | Present when the radio indicator is animating out. |

### Menu.CheckboxItem

A menu item that toggles a setting on or off. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Overrides the text used for keyboard text navigation and filtering. Falls back to the rendered text when not provided. |
| `defaultChecked` | `boolean` | `false` | Whether the checkbox item is initially ticked. To render a controlled checkbox item, use the `checked` prop instead. |
| `checked` | `boolean` |  | Whether the checkbox item is currently ticked. To render an uncontrolled checkbox item, use the `defaultChecked` prop instead. |
| `onCheckedChange` | `((checked: boolean, eventDetails: Menu.CheckboxItem.ChangeEventDetails) => void)` |  | Event handler called when the checkbox item is ticked or unticked. |
| `onClick` | `((event: BaseUIEvent<React.MouseEvent<HTMLDivElement, MouseEvent>>) => void)` |  | The click handler for the menu item. |
| `closeOnClick` | `boolean` | `false` | Whether to close the menu when the item is clicked. |
| `nativeButton` | `boolean` | `false` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `true` if the rendered element is a native button. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. |
| `className` | `string \| ((state: Menu.CheckboxItem.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.CheckboxItem.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.CheckboxItem.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when the menu checkbox item is checked. |
| `data-unchecked` | Present when the menu checkbox item is not checked. |
| `data-highlighted` | Present when the menu checkbox item is highlighted. |
| `data-disabled` | Present when the menu checkbox item is disabled. |

### Menu.CheckboxItemIndicator

Indicates whether the checkbox item is ticked. Renders a `<span>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Menu.CheckboxItemIndicator.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.CheckboxItemIndicator.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the HTML element in the DOM when the checkbox item is not checked. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menu.CheckboxItemIndicator.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when the menu checkbox item is checked. |
| `data-unchecked` | Present when the menu checkbox item is not checked. |
| `data-disabled` | Present when the menu checkbox item is disabled. |
| `data-starting-style` | Present when the indicator begins animating in. |
| `data-ending-style` | Present when the indicator is animating out. |

### Menu.FilterProvider

Enables filtering for the menu or submenu it wraps. Add `Menu.Input` to the popup and place its items in `Menu.List`. Wrap each searchable submenu in its own provider. Doesn't render its own HTML element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string` |  | The uncontrolled filter query when the menu is initially rendered. To render a controlled query, use the `value` prop instead. |
| `value` | `string` |  | The filter query. Use when controlled. When the popup closes, `onValueChange` is called with an empty query. The controlled value changes only when the consumer updates this prop. |
| `onValueChange` | `((value: string, eventDetails: Menu.FilterProvider.ChangeEventDetails) => void)` |  | Event handler called when the filter query changes. |
| `autoHighlight` | `boolean \| 'always'` | `false` | Whether filtering highlights the first matching item automatically. `true`: highlight it while the query is not empty. `'always'`: highlight it even when the query is empty. Opening the menu from the keyboard highlights the first item either way, and the arrow keys can move the highlight to another item. With either value, the arrow keys wrap within the list rather than returning to the input, and with `'always'` a pointer highlight stays when the pointer leaves. |
| `filter` | `((text: string, query: string) => boolean) \| null` |  | MenuFilter function used to match items against the query. Receives each item's `label` (or its rendered text) and the trimmed query, and keeps the item when it returns `true`. By default, items match when they contain the query, ignoring case, accents, and punctuation. Pass `null` when rendering filtered items yourself. |
| `locale` | `Intl.LocalesArgument` |  | The locale the default `filter` uses for string comparison. Defaults to the user's runtime locale. |
| `children` | `React.ReactNode` |  | The `<Menu.Root>` or `<Menu.SubmenuRoot>` to make filterable. |

### Menu.LinkItem

A link in the menu that can be used to navigate to a different page or section. Renders an `<a>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Overrides the text used for keyboard text navigation and filtering. Falls back to the rendered text when not provided. |
| `closeOnClick` | `boolean` | `false` | Whether to close the menu when the item is clicked. |
| `className` | `string \| ((state: Menu.LinkItem.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menu.LinkItem.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: React.DetailedHTMLProps<React.AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>, state: Menu.LinkItem.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-highlighted` | Present when the link is highlighted. |

</details>

Before: [Input](input.md). Next: [Menubar](menubar.md).
