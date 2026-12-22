import * as React from 'react';
import { POPUP_GAP } from './styled';

/** Popup padding, which grows with the reader's font size, plus its border: how far a submenu shifts. */
const popupInset = () => -parseFloat(getComputedStyle(document.documentElement).fontSize) / 4 - 1;

const InSubmenu = React.createContext(false);

/** Base UI's SubmenuRoot, with a marker so the submenu's positioner can line up its rows. */
export function submenuRoot<C extends React.ElementType>(Root: C): C {
  return function SubmenuRoot(props: React.ComponentProps<C>) {
    return <InSubmenu.Provider value>{React.createElement(Root, props)}</InSubmenu.Provider>;
  } as unknown as C;
}

/**
 * Where a menu stands. A submenu overlaps its parent slightly and shifts up, so its first
 * row is level with the row that opened it.
 */
export const placement = (root: Record<string, unknown>) => () =>
  React.useContext(InSubmenu) ? { ...root, sideOffset: -POPUP_GAP, alignOffset: popupInset } : root;
