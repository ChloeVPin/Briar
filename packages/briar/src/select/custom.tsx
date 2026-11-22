'use client';

import * as React from 'react';
import { Select as Base } from '@base-ui/react/select';
import { styled } from '../internal/styled';
import { withListBehaviour } from '../internal/modality';
import { POPUP_GAP } from '../internal/constants';
import { CheckIcon, ChevronsUpDownIcon } from '../icons';

/**
 * Two chevrons, because a select opens over itself in both directions. Pass children
 * to use your own glyph.
 */
export const Icon = styled(Base.Icon, 'briar-select-icon', { defaults: { children: <ChevronsUpDownIcon /> } });

/** A check beside the current value. Pass children to use your own glyph. */
export const ItemIndicator = styled(Base.ItemIndicator, 'briar-item-indicator', {
  defaults: { children: <CheckIcon /> },
});

/** Sits 4px from the trigger whenever the list does not open over it. */
export const Positioner = styled(Base.Positioner, 'briar-positioner', { defaults: { sideOffset: POPUP_GAP } });

/** The floating surface. It also carries the paint-only state internal motion needs. */
export const Popup = withListBehaviour(styled(Base.Popup, 'briar-floating briar-popup briar-select-popup'));
