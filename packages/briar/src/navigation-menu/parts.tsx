'use client';

import { NavigationMenu as Base } from '@base-ui/react/navigation-menu';
import { ChevronDownIcon } from '../icons';
import { POPUP_GAP, RAISED, styled } from '../internal/styled';

export const Arrow = styled(Base.Arrow, 'briar-arrow');
export const Backdrop = styled(Base.Backdrop, 'briar-backdrop');
export const Content = styled(Base.Content, 'briar-navigation-menu-content');
/** A chevron. Pass children to use your own glyph. */
export const Icon = styled(Base.Icon, 'briar-navigation-menu-icon', { defaults: { children: <ChevronDownIcon /> } });
export const Item = styled(Base.Item, 'briar-navigation-menu-item');
export const Link = styled(Base.Link, 'briar-navigation-menu-link');
export const List = styled(Base.List, 'briar-navigation-menu-list');
export const Popup = styled(Base.Popup, 'briar-floating briar-navigation-menu-popup');
/** Hangs from its title's leading corner, 4px below the bar, as a menu does. Any `align` or `sideOffset` you pass wins. */
export const Positioner = styled(Base.Positioner, 'briar-positioner briar-navigation-menu-positioner', {
  defaults: { sideOffset: POPUP_GAP, align: 'start' },
});
export const Root = styled(Base.Root, 'briar-navigation-menu');
/** Quiet by default, like a menubar title. Pass `data-variant` to change it. */
export const Trigger = styled(Base.Trigger, 'briar-navigation-menu-trigger', {
  posture: RAISED, defaults: { 'data-variant': 'ghost' },
});
export const Viewport = styled(Base.Viewport, 'briar-navigation-menu-viewport');
