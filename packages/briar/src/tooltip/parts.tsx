'use client';

import { Tooltip as Base } from '@base-ui/react/tooltip';
import { RAISED, TOOLTIP_GAP, styled } from '../internal/styled';

export const Arrow = styled(Base.Arrow, 'briar-arrow');
export const Popup = styled(Base.Popup, 'briar-floating briar-tooltip-popup');
/** Stands 6px off its trigger. Any `sideOffset` you pass wins. */
export const Positioner = styled(Base.Positioner, 'briar-positioner', { defaults: { sideOffset: TOOLTIP_GAP } });
export const Trigger = styled(Base.Trigger, 'briar-tooltip-trigger', { posture: RAISED });
export const Viewport = styled(Base.Viewport, 'briar-popup-viewport');
