'use client';

import { Combobox as Base } from '@base-ui/react/combobox';
import { CheckIcon, ChevronDownIcon, CloseIcon } from '../icons';
import { useTravellingHighlight } from '../internal/modality';
import { POPUP_GAP, RECESSED, styled } from '../internal/styled';

export const Arrow = styled(Base.Arrow, 'briar-arrow');
export const Backdrop = styled(Base.Backdrop, 'briar-backdrop');
export const Chip = styled(Base.Chip, 'briar-combobox-chip');
/** Removes one chip. A cross unless you pass children. */
export const ChipRemove = styled(Base.ChipRemove, 'briar-combobox-chip-remove', {
  defaults: { children: <CloseIcon />, 'aria-label': 'Remove' },
});
export const Chips = styled(Base.Chips, `${RECESSED} briar-input-group briar-combobox-chips`);
/** Clears the value. A cross unless you pass children. */
export const Clear = styled(Base.Clear, 'briar-input-action briar-combobox-clear', {
  defaults: { children: <CloseIcon />, 'aria-label': 'Clear' },
});
export const Empty = styled(Base.Empty, 'briar-popup-empty');
export const Group = styled(Base.Group, 'briar-group');
export const GroupLabel = styled(Base.GroupLabel, 'briar-group-label');
/** A chevron. Pass children to use your own glyph. */
export const Icon = styled(Base.Icon, 'briar-select-icon', { defaults: { children: <ChevronDownIcon /> } });
export const Input = styled(Base.Input, `${RECESSED} briar-input briar-combobox-input`);
export const InputGroup = styled(Base.InputGroup, `${RECESSED} briar-input-group`);
export const Item = styled(Base.Item, 'briar-item briar-select-item');
/** A check beside each chosen value. Pass children to use your own glyph. */
export const ItemIndicator = styled(Base.ItemIndicator, 'briar-item-indicator', {
  defaults: { children: <CheckIcon /> },
});
export const Label = styled(Base.Label, 'briar-field-label');
export const List = styled(Base.List, 'briar-combobox-list');
/** The floating surface. It also carries the paint-only state internal motion needs. */
export const Popup = styled(Base.Popup, 'briar-floating briar-popup briar-combobox-popup', {
  attach: useTravellingHighlight,
});
/** Sits 4px below the field. Any `sideOffset` you pass wins. */
export const Positioner = styled(Base.Positioner, 'briar-positioner', { defaults: { sideOffset: POPUP_GAP } });
export const Row = styled(Base.Row, 'briar-combobox-row');
export const Separator = styled(Base.Separator, 'briar-popup-separator');
export const Status = styled(Base.Status, 'briar-popup-status');
/** Opens the list. A chevron unless you pass children. */
export const Trigger = styled(Base.Trigger, 'briar-input-action briar-combobox-trigger', {
  defaults: { children: <ChevronDownIcon />, 'aria-label': 'Open' },
});
