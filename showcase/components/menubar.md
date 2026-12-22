[Showcase](../README.md) / Components

# Menubar

A row of menus that open one after another. Posture: raised.

<a href="https://briar.vercel.app/docs/components/menubar"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/menubar-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/menubar-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/menubar-dark.webp"><img src="../media/components/menubar.webp" width="800" alt="Four menu titles in a bar. One is pressed, and the others open as the pointer passes over them."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/menubar). This is the source of what is in the picture.

```tsx
'use client';

import { Menu } from '@briar-ui/react/menu';
import { Menubar } from '@briar-ui/react/menubar';

const menus = {
  File: ['New issue', 'Open…', 'Save', 'Export…'],
  Page: ['Insert…', 'Move…', 'Rotate'],
  View: ['Zoom in', 'Zoom out', 'Whole page'],
  Help: ['How to fold a page', 'About'],
};

export default function MenubarDemo() {
  return (
    <div style={{ width: 'min(20rem, 100%)' }}>
      <Menubar aria-label="Editor">
        {Object.entries(menus).map(([title, items]) => (
          <Menu.Root key={title}>
            <Menu.Trigger>{title}</Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  {items.map((item) => (
                    <Menu.Item key={item}>{item}</Menu.Item>
                  ))}
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        ))}
      </Menubar>
      <div style={{ display: 'flex', gap: 16, padding: 12 }}>
        <img src="/earth-studies/fans-thumb.webp" alt="" width={100} height={64} />
        <div>
          <strong>Above the tree line</strong>
          <div>Up by the stream, and home along the wall.</div>
        </div>
      </div>
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/menubar`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Menubar } from '@briar-ui/react/menubar';
import { Menu } from '@briar-ui/react/menu';

<Menubar>
  <Menu.Root>
    <Menu.Trigger />
    <Menu.Portal>
      <Menu.Backdrop />
      <Menu.Positioner>
        <Menu.Popup>
          <Menu.Arrow />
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
            <Menu.RadioItem>
              <Menu.RadioItemIndicator />
            </Menu.RadioItem>
          </Menu.RadioGroup>

          <Menu.CheckboxItem>
            <Menu.CheckboxItemIndicator />
          </Menu.CheckboxItem>

          <Menu.Viewport />
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
</Menubar>
```

## What Briar decides

- Titles are quiet: no face until hovered or open.
- Titles do not sink when pressed. The pointer runs along a menubar, and titles dipping in turn would read as text shifting.
- Each menu hangs from its title’s leading corner, 4px below.

## Internal motion

Inside each menu, the highlight slides between rows. It is off until `--briar-internal-motion` is 1. [See it off and on](https://briar.vercel.app/docs/internal-motion).

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Menubar on base-ui.com](https://base-ui.com/react/components/menubar)

### Menubar

The container for menus.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loopFocus` | `boolean` | `true` | Whether to loop keyboard focus back to the first item when the end of the list is reached while using the arrow keys. |
| `modal` | `boolean` | `true` | Whether the menubar is modal. |
| `disabled` | `boolean` | `false` | Whether the whole menubar is disabled. |
| `orientation` | `MenuRoot.Orientation` | `'horizontal'` | The orientation of the menubar. |
| `className` | `string \| ((state: Menubar.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Menubar.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Menubar.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Determines the orientation of the menubar. `'horizontal' \| 'vertical'` |
| `data-has-submenu-open` | Present when any submenu within the menubar is open. |
| `data-modal` | Present when the corresponding menubar is modal. |

</details>

Before: [Menu](menu.md). Next: [Meter](meter.md).
