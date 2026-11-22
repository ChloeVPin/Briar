'use client';

import { NavigationMenu as Base } from '@base-ui/react/navigation-menu';
import { styled } from '../internal/styled';
import { POPUP_GAP } from '../internal/constants';
import { ChevronDownIcon } from '../icons';

/** Quiet by default, like a menubar title. Pass `data-variant` to change it. */
export const Trigger = styled(Base.Trigger, 'briar-navigation-menu-trigger', {
  posture: 'briar-control briar-raised',
  defaults: { 'data-variant': 'ghost' },
});

/** A chevron. Pass children to use your own glyph. */
export const Icon = styled(Base.Icon, 'briar-navigation-menu-icon', { defaults: { children: <ChevronDownIcon /> } });

/** Hangs from its title's leading corner, 4px below the bar, as a menu does. Any `align` or `sideOffset` you pass wins. */
export const Positioner = styled(Base.Positioner, 'briar-positioner briar-navigation-menu-positioner', {
  defaults: { sideOffset: POPUP_GAP, align: 'start' },
});
