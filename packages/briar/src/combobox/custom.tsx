'use client';

import { Combobox as Base } from '@base-ui/react/combobox';
import { styled } from '../internal/styled';
import { withListBehaviour } from '../internal/modality';
import { POPUP_GAP } from '../internal/constants';
import { CheckIcon, ChevronDownIcon, CloseIcon } from '../icons';

/** Opens the list. A chevron unless you pass children. */
export const Trigger = styled(Base.Trigger, 'briar-input-action briar-combobox-trigger', {
  defaults: { children: <ChevronDownIcon />, 'aria-label': 'Open' },
});

/** A chevron. Pass children to use your own glyph. */
export const Icon = styled(Base.Icon, 'briar-select-icon', { defaults: { children: <ChevronDownIcon /> } });

/** Clears the value. A cross unless you pass children. */
export const Clear = styled(Base.Clear, 'briar-input-action briar-combobox-clear', {
  defaults: { children: <CloseIcon />, 'aria-label': 'Clear' },
});

/** Removes one chip. A cross unless you pass children. */
export const ChipRemove = styled(Base.ChipRemove, 'briar-combobox-chip-remove', {
  defaults: { children: <CloseIcon />, 'aria-label': 'Remove' },
});

/** A check beside each chosen value. Pass children to use your own glyph. */
export const ItemIndicator = styled(Base.ItemIndicator, 'briar-item-indicator', {
  defaults: { children: <CheckIcon /> },
});

/** Sits 4px below the field. Any `sideOffset` you pass wins. */
export const Positioner = styled(Base.Positioner, 'briar-positioner', { defaults: { sideOffset: POPUP_GAP } });

/** The floating surface. It also carries the paint-only state internal motion needs. */
export const Popup = withListBehaviour(styled(Base.Popup, 'briar-floating briar-popup briar-combobox-popup'));
