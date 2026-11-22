'use client';

import { Popover as Base } from '@base-ui/react/popover';
import { styled } from '../internal/styled';
import { POPUP_GAP } from '../internal/constants';

/** Sits 4px from its trigger. Any `sideOffset` you pass wins. */
export const Positioner = styled(Base.Positioner, 'briar-positioner', { defaults: { sideOffset: POPUP_GAP } });
