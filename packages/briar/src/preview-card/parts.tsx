'use client';

import { PreviewCard as Base } from '@base-ui/react/preview-card';
import { TOOLTIP_GAP, styled } from '../internal/styled';

export const Arrow = styled(Base.Arrow, 'briar-arrow');
export const Backdrop = styled(Base.Backdrop, 'briar-backdrop');
export const Popup = styled(Base.Popup, 'briar-floating briar-popup briar-popover-popup briar-preview-card-popup');
/** Stands 6px off its link, like a tooltip. Any `sideOffset` you pass wins. */
export const Positioner = styled(Base.Positioner, 'briar-positioner', { defaults: { sideOffset: TOOLTIP_GAP } });
export const Trigger = styled(Base.Trigger, 'briar-preview-card-trigger');
export const Viewport = styled(Base.Viewport, 'briar-popup-viewport');
