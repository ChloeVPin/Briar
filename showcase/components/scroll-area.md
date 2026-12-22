[Showcase](../README.md) / Components

# Scroll Area

A scrolling region with its own scrollbar. Posture: flush.

<a href="https://briar.vercel.app/docs/components/scroll-area"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="../media/components/scroll-area-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="../media/components/scroll-area-still.webp"><source media="(prefers-color-scheme: dark)" srcset="../media/components/scroll-area-dark.webp"><img src="../media/components/scroll-area.webp" width="800" alt="A list longer than its frame is scrolled with the wheel, and its scrollbar with the pointer."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/scroll-area). This is the source of what is in the picture.

```tsx
'use client';

import { ScrollArea } from '@briar-ui/react/scroll-area';

const index = [
  'Heather, 28',
  'Hedgehogs, 14',
  'Lapwing, 31',
  'Larch, 30',
  'Lichen, 14–17',
  'Limestone, 13, 22',
  'Merlin, 31, 50',
  'Moss, 16, 26',
  'Oxbow lakes, 22',
];

export default function ScrollAreaDemo() {
  return (
    <ScrollArea.Root
      style={{
        width: '14rem',
        height: '8.75rem',
        border: '1px solid var(--briar-edge)',
        borderRadius: 'var(--briar-radius)',
      }}
    >
      <ScrollArea.Viewport role="region" aria-label="Index">
        <ScrollArea.Content style={{ padding: '8px 12px', lineHeight: '24px' }}>
          {index.map((entry) => (
            <div key={entry}>{entry}</div>
          ))}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/scroll-area`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { ScrollArea } from '@briar-ui/react/scroll-area';

<ScrollArea.Root>
  <ScrollArea.Viewport>
    <ScrollArea.Content />
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar>
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
  <ScrollArea.Corner />
</ScrollArea.Root>
```

## What Briar decides

- The bar lies over the content and takes no room, so nothing reflows when it shows.
- It is there the moment you scroll or point. It fades 400 ms after the pointer leaves, or about a second after scrolling stops.
- The thumb does not grow on hover.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Scroll Area on base-ui.com](https://base-ui.com/react/components/scroll-area)

### ScrollArea.Root

Groups all parts of the scroll area. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `overflowEdgeThreshold` | `number \| Partial<{ xStart: number; xEnd: number; yStart: number; yEnd: number }>` | `0` | The threshold in pixels that must be passed before the overflow edge attributes are applied. Accepts a single number for all edges or an object to configure them individually. |
| `className` | `string \| ((state: ScrollArea.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: ScrollArea.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: ScrollArea.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-has-overflow-x` | Present when the scroll area content is wider than the viewport. |
| `data-has-overflow-y` | Present when the scroll area content is taller than the viewport. |
| `data-overflow-x-end` | Present when there is overflow on the horizontal end side. |
| `data-overflow-x-start` | Present when there is overflow on the horizontal start side. |
| `data-overflow-y-end` | Present when there is overflow on the vertical end side. |
| `data-overflow-y-start` | Present when there is overflow on the vertical start side. |
| `data-scrolling` | Present when the user scrolls inside the scroll area. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--scroll-area-corner-height` | The scroll area's corner height. `number` |
| `--scroll-area-corner-width` | The scroll area's corner width. `number` |

### ScrollArea.Content

A container for the content of the scroll area. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: ScrollArea.Content.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: ScrollArea.Content.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: ScrollArea.Content.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-has-overflow-x` | Present when the scroll area content is wider than the viewport. |
| `data-has-overflow-y` | Present when the scroll area content is taller than the viewport. |
| `data-overflow-x-end` | Present when there is overflow on the horizontal end side. |
| `data-overflow-x-start` | Present when there is overflow on the horizontal start side. |
| `data-overflow-y-end` | Present when there is overflow on the vertical end side. |
| `data-overflow-y-start` | Present when there is overflow on the vertical start side. |
| `data-scrolling` | Present when the user scrolls inside the scroll area. |

### ScrollArea.Viewport

The actual scrollable container of the scroll area. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: ScrollArea.Viewport.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: ScrollArea.Viewport.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: ScrollArea.Viewport.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-has-overflow-x` | Present when the scroll area content is wider than the viewport. |
| `data-has-overflow-y` | Present when the scroll area content is taller than the viewport. |
| `data-overflow-x-end` | Present when there is overflow on the horizontal end side. |
| `data-overflow-x-start` | Present when there is overflow on the horizontal start side. |
| `data-overflow-y-end` | Present when there is overflow on the vertical end side. |
| `data-overflow-y-start` | Present when there is overflow on the vertical start side. |
| `data-scrolling` | Present when the user scrolls inside the scroll area. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--scroll-area-overflow-x-end` | The distance from the horizontal end edge in pixels. `number` |
| `--scroll-area-overflow-x-start` | The distance from the horizontal start edge in pixels. `number` |
| `--scroll-area-overflow-y-end` | The distance from the vertical end edge in pixels. `number` |
| `--scroll-area-overflow-y-start` | The distance from the vertical start edge in pixels. `number` |

### ScrollArea.Thumb

The draggable part of the scrollbar that indicates the current scroll position. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: ScrollArea.Thumb.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: ScrollArea.Thumb.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: ScrollArea.Thumb.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the scrollbar. `'horizontal' \| 'vertical'` |
| `data-scrolling` | Present when the user scrolls inside the scroll area. |

### ScrollArea.Scrollbar

A vertical or horizontal scrollbar for the scroll area. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Whether the scrollbar controls vertical or horizontal scroll. |
| `className` | `string \| ((state: ScrollArea.Scrollbar.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: ScrollArea.Scrollbar.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether to keep the HTML element in the DOM when the viewport isn't scrollable. |
| `render` | `ReactElement \| ((props: HTMLProps, state: ScrollArea.Scrollbar.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-orientation` | Indicates the orientation of the scrollbar. `'horizontal' \| 'vertical'` |
| `data-has-overflow-x` | Present when the scroll area content is wider than the viewport. |
| `data-has-overflow-y` | Present when the scroll area content is taller than the viewport. |
| `data-hovering` | Present when the pointer is over the scroll area. |
| `data-overflow-x-end` | Present when there is overflow on the horizontal end side. |
| `data-overflow-x-start` | Present when there is overflow on the horizontal start side. |
| `data-overflow-y-end` | Present when there is overflow on the vertical end side. |
| `data-overflow-y-start` | Present when there is overflow on the vertical start side. |
| `data-scrolling` | Present when the user scrolls inside the scroll area. |

**CSS variables**

| Variable | Description |
| --- | --- |
| `--scroll-area-thumb-height` | The scroll area thumb's height. `number` |
| `--scroll-area-thumb-width` | The scroll area thumb's width. `number` |

### ScrollArea.Corner

A small rectangular area that appears at the intersection of horizontal and vertical scrollbars. Renders a `<div>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: ScrollArea.Corner.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: ScrollArea.Corner.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: ScrollArea.Corner.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

</details>

Before: [Radio](radio.md). Next: [Select](select.md).
