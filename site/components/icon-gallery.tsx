import * as icons from '@briar-ui/react/icons';
import { CopyName } from './copy-name';

/** Three times the size it was drawn for, lines and all, to show how it is made. */
const large = { size: 48, stroke: 4.5 };

/** Every default glyph, drawn large and then as it is used: at 16px, beside the name it is imported by. */
export function IconGallery() {
  return (
    <ul className="tray icon-gallery">
      {Object.entries(icons).map(([name, Icon]) => (
        <li key={name}>
          <Icon {...large} />
          <CopyName name={name}>
            <Icon />
          </CopyName>
        </li>
      ))}
    </ul>
  );
}

export const iconNames = Object.keys(icons);
