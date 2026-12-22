'use client';

import { Drawer as Base } from '@base-ui/react/drawer';
import { RAISED, styled } from '../internal/styled';

export const Backdrop = styled(Base.Backdrop, 'briar-backdrop briar-backdrop-dim briar-drawer-backdrop');
export const Close = styled(Base.Close, 'briar-drawer-close', { posture: RAISED });
export const Content = styled(Base.Content, 'briar-drawer-content');
export const Description = styled(Base.Description, 'briar-dialog-description');
export const Indent = styled(Base.Indent, 'briar-drawer-indent');
export const IndentBackground = styled(Base.IndentBackground, 'briar-drawer-indent-background');
export const Popup = styled(Base.Popup, 'briar-floating briar-drawer-popup');
export const SwipeArea = styled(Base.SwipeArea, 'briar-drawer-swipe-area');
export const Title = styled(Base.Title, 'briar-dialog-title');
export const Trigger = styled(Base.Trigger, 'briar-drawer-trigger', { posture: RAISED });
export const Viewport = styled(Base.Viewport, 'briar-drawer-viewport');
