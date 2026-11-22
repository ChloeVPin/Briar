'use client';

import { Tooltip as Base } from '@base-ui/react/tooltip';
import { styled } from '../internal/styled';
import { TOOLTIP_GAP } from '../internal/constants';

/** Stands 6px off its trigger. Any `sideOffset` you pass wins. */
export const Positioner = styled(Base.Positioner, 'briar-positioner', { defaults: { sideOffset: TOOLTIP_GAP } });
