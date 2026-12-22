'use client';

import { Menu as Base } from '@base-ui/react/menu';
import { CheckIcon, ChevronRightIcon } from '../icons';
import { useTravellingHighlight } from '../internal/modality';
import { POPUP_GAP, RAISED, styled } from '../internal/styled';
import { placement, submenuRoot } from '../internal/submenu';

export const Arrow = styled(Base.Arrow, 'briar-arrow');
export const Backdrop = styled(Base.Backdrop, 'briar-backdrop');
export const CheckboxItem = styled(Base.CheckboxItem, 'briar-item');
/** A check when the item is on. Pass children to use your own glyph. */
export const CheckboxItemIndicator = styled(Base.CheckboxItemIndicator, 'briar-item-indicator', {
  defaults: { children: <CheckIcon /> },
});
export const Clear = styled(Base.Clear, 'briar-menu-clear');
export const Empty = styled(Base.Empty, 'briar-menu-empty');
export const Group = styled(Base.Group, 'briar-group');
export const GroupLabel = styled(Base.GroupLabel, 'briar-group-label');
export const Input = styled(Base.Input, 'briar-menu-input');
export const Item = styled(Base.Item, 'briar-item');
export const LinkItem = styled(Base.LinkItem, 'briar-item');
export const List = styled(Base.List, 'briar-menu-list');
/** The floating surface. It also carries the paint-only state internal motion needs. */
export const Popup = styled(Base.Popup, 'briar-floating briar-popup briar-menu-popup', {
  attach: useTravellingHighlight,
});
/** Hangs from its trigger's leading corner, 4px away. Any `side`, `align` or offset you pass wins. */
export const Positioner = styled(Base.Positioner, 'briar-positioner', {
  defaults: placement({ align: 'start', sideOffset: POPUP_GAP, alignOffset: 0 }),
});
export const RadioGroup = styled(Base.RadioGroup, 'briar-group');
export const RadioItem = styled(Base.RadioItem, 'briar-item');
/** A dot when the item is the chosen one. Pass children to use your own glyph. */
export const RadioItemIndicator = styled(Base.RadioItemIndicator, 'briar-item-indicator', {
  defaults: { children: <span className="briar-item-dot" /> },
});
export const Separator = styled(Base.Separator, 'briar-popup-separator');
export const SubmenuRoot = submenuRoot(Base.SubmenuRoot);
/** The trailing chevron says a submenu follows. Hide `.briar-submenu-chevron` to remove it. */
export const SubmenuTrigger = styled(Base.SubmenuTrigger, 'briar-item briar-submenu-trigger', {
  after: <ChevronRightIcon className="briar-submenu-chevron" />,
});
export const Trigger = styled(Base.Trigger, 'briar-menu-trigger', { posture: RAISED });
export const Viewport = styled(Base.Viewport, 'briar-popup-viewport');
