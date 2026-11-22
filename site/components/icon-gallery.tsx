import * as icons from '@briar-ui/react/icons';

/** Every default glyph at the size it was drawn for, under the name it is imported by. */
export function IconGallery() {
  return (
    <ul className="icon-gallery">
      {Object.entries(icons).map(([name, Icon]) => (
        <li key={name}>
          <Icon />
          <code>{name}</code>
        </li>
      ))}
    </ul>
  );
}

export const iconNames = Object.keys(icons);
