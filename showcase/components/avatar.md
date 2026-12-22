[Showcase](../README.md) / Components

# Avatar

A person, as a picture or initials. Posture: flush.

<a href="https://briar.vercel.app/docs/components/avatar"><picture><source media="(prefers-color-scheme: dark)" srcset="../media/components/avatar-dark.webp"><img src="../media/components/avatar.webp" width="800" alt="Four people. Three have a picture and one has initials."></picture></a>

[Use it on the site](https://briar.vercel.app/docs/components/avatar). This is the source of what is in the picture.

```tsx
'use client';

import { Avatar } from '@briar-ui/react/avatar';

const people = [
  { name: 'Ada Park', role: 'Editor', initials: 'AP', photo: 'delta' },
  { name: 'Noor Haddad', role: 'Photographer', initials: 'NH', photo: 'dunes' },
  { name: 'Iris Lam', role: 'Illustrator', initials: 'IL', photo: 'fans' },
  { name: 'Tomas Lind', role: 'Printer', initials: 'TL' },
];

export default function AvatarDemo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px 40px' }}>
      {people.map(({ name, role, initials, photo }) => (
        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar.Root>
            <Avatar.Image src={photo && `/earth-studies/${photo}-thumb.webp`} alt="" />
            <Avatar.Fallback aria-hidden="true">{initials}</Avatar.Fallback>
          </Avatar.Root>
          <div>
            <strong>{name}</strong>
            <div>{role}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
```

## Anatomy

The same parts and props as `@base-ui/react/avatar`. Change the package name to `@briar-ui/react` and import [the stylesheet](https://briar.vercel.app/docs/quick-start) once. Briar is [not on npm yet](https://briar.vercel.app/docs/quick-start).

```tsx
import { Avatar } from '@briar-ui/react/avatar';

<Avatar.Root>
  <Avatar.Image src="" />
  <Avatar.Fallback>LT</Avatar.Fallback>
</Avatar.Root>
```

## What Briar decides

- 28px tall, so it lines up with the controls beside it.
- A hairline is drawn over the picture, so a pale photo still has an edge.

## API reference

<details>
<summary>Every part, prop, data attribute and CSS variable</summary>

Read from the installed Base UI 1.9.0. [Avatar on base-ui.com](https://base-ui.com/react/components/avatar)

### Avatar.Root

Displays a user's profile picture, initials, or fallback icon. Renders a `<span>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: Avatar.Root.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Avatar.Root.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Avatar.Root.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

### Avatar.Image

The image to be displayed in the avatar. Renders an `<img>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onLoadingStatusChange` | `((status: ImageLoadingStatus) => void)` |  | Callback fired when the loading status changes. |
| `className` | `string \| ((state: Avatar.Image.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Avatar.Image.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `keepMounted` | `boolean` | `false` | Whether the image element stays mounted and loads in place instead of being preloaded. Supports `loading="lazy"` and optimized image components such as `next/image`. |
| `render` | `ReactElement \| ((props: React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>, state: Avatar.Image.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

**Data attributes**

| Attribute | Description |
| --- | --- |
| `data-error` | Present when the image failed to load. |
| `data-loading` | Present while the image is loading. |
| `data-starting-style` | Present when the image begins animating in. |
| `data-ending-style` | Present when the image is animating out. |

### Avatar.Fallback

Rendered when the image fails to load or when no image is provided. Renders a `<span>` element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `delay` | `number` | `0` | How long to wait before showing the fallback. Specified in milliseconds. |
| `className` | `string \| ((state: Avatar.Fallback.State) => string \| undefined)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `style` | `React.CSSProperties \| ((state: Avatar.Fallback.State) => React.CSSProperties \| undefined)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `render` | `ReactElement \| ((props: HTMLProps, state: Avatar.Fallback.State) => ReactElement)` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |

</details>

Before: [Autocomplete](autocomplete.md). Next: [Button](button.md).
