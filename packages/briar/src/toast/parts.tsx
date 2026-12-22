'use client';

import { Toast as Base } from '@base-ui/react/toast';
import { CloseIcon } from '../icons';
import { RAISED, styled } from '../internal/styled';

export const Action = styled(Base.Action, 'briar-toast-action', { posture: RAISED });
export const Arrow = styled(Base.Arrow, 'briar-arrow');
/** A quiet square with a cross. Pass children, `aria-label` or `data-variant` to change it. */
export const Close = styled(Base.Close, 'briar-toast-close', {
  posture: RAISED, defaults: { children: <CloseIcon />, 'aria-label': 'Close', 'data-variant': 'ghost', 'data-icon-only': '', 'data-size': 'sm' },
});
export const Content = styled(Base.Content, 'briar-toast-content');
export const Description = styled(Base.Description, 'briar-toast-description');
export const Positioner = styled(Base.Positioner, 'briar-positioner');
export const Root = styled(Base.Root, 'briar-floating briar-toast');
export const Title = styled(Base.Title, 'briar-toast-title');
export const Viewport = styled(Base.Viewport, 'briar-toast-viewport');
