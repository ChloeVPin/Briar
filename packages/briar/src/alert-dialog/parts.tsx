'use client';

import { AlertDialog as Base } from '@base-ui/react/alert-dialog';
import { RAISED, styled } from '../internal/styled';

export const Backdrop = styled(Base.Backdrop, 'briar-backdrop briar-backdrop-dim');
export const Close = styled(Base.Close, 'briar-dialog-close', { posture: RAISED });
export const Description = styled(Base.Description, 'briar-dialog-description');
export const Popup = styled(Base.Popup, 'briar-floating briar-dialog-popup');
export const Title = styled(Base.Title, 'briar-dialog-title');
export const Trigger = styled(Base.Trigger, 'briar-dialog-trigger', { posture: RAISED });
export const Viewport = styled(Base.Viewport, 'briar-dialog-viewport');
