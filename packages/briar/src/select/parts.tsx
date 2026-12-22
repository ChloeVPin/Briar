'use client';

import { Select as Base } from '@base-ui/react/select';
import { CheckIcon, ChevronsUpDownIcon } from '../icons';
import { useTravellingHighlight } from '../internal/modality';
import { POPUP_GAP, RAISED, styled } from '../internal/styled';

export const Arrow = styled(Base.Arrow, 'briar-arrow');
export const Backdrop = styled(Base.Backdrop, 'briar-backdrop');
export const Group = styled(Base.Group, 'briar-group');
export const GroupLabel = styled(Base.GroupLabel, 'briar-group-label');
/** Two chevrons, because a select opens over itself in both directions. Pass children to use your own glyph. */
export const Icon = styled(Base.Icon, 'briar-select-icon', { defaults: { children: <ChevronsUpDownIcon /> } });
export const Item = styled(Base.Item, 'briar-item briar-select-item');
/** A check beside the current value. Pass children to use your own glyph. */
export const ItemIndicator = styled(Base.ItemIndicator, 'briar-item-indicator', {
  defaults: { children: <CheckIcon /> },
});
export const ItemText = styled(Base.ItemText, 'briar-item-text');
export const Label = styled(Base.Label, 'briar-field-label');
export const List = styled(Base.List, 'briar-select-list');
/** The floating surface. It also carries the paint-only state internal motion needs. */
export const Popup = styled(Base.Popup, 'briar-floating briar-popup briar-select-popup', {
  attach: useTravellingHighlight,
});
/** Sits 4px from the trigger whenever the list does not open over it. */
export const Positioner = styled(Base.Positioner, 'briar-positioner', { defaults: { sideOffset: POPUP_GAP } });
export const ScrollDownArrow = styled(Base.ScrollDownArrow, 'briar-select-scroll-arrow');
export const ScrollUpArrow = styled(Base.ScrollUpArrow, 'briar-select-scroll-arrow');
export const Separator = styled(Base.Separator, 'briar-popup-separator');
export const Trigger = styled(Base.Trigger, 'briar-select-trigger', { posture: RAISED });
export const Value = styled(Base.Value, 'briar-select-value');
