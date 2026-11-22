'use client';

import { PreviewCard as Base } from '@base-ui/react/preview-card';
import { styled } from '../internal/styled';
import { TOOLTIP_GAP } from '../internal/constants';

/** Stands 6px off its link, like a tooltip. Any `sideOffset` you pass wins. */
export const Positioner = styled(Base.Positioner, 'briar-positioner', { defaults: { sideOffset: TOOLTIP_GAP } });
