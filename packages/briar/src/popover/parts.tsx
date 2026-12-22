'use client';

import { Popover as Base } from '@base-ui/react/popover';
import { POPUP_GAP, RAISED, styled } from '../internal/styled';

export const Arrow = styled(Base.Arrow, 'briar-arrow');
export const Backdrop = styled(Base.Backdrop, 'briar-backdrop');
export const Close = styled(Base.Close, 'briar-popover-close', { posture: RAISED });
export const Description = styled(Base.Description, 'briar-popover-description');
export const Popup = styled(Base.Popup, 'briar-floating briar-popup briar-popover-popup');
/** Sits 4px from its trigger. Any `sideOffset` you pass wins. */
export const Positioner = styled(Base.Positioner, 'briar-positioner', { defaults: { sideOffset: POPUP_GAP } });
export const Title = styled(Base.Title, 'briar-popover-title');
export const Trigger = styled(Base.Trigger, 'briar-popover-trigger', { posture: RAISED });
export const Viewport = styled(Base.Viewport, 'briar-popup-viewport');
