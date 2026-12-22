'use client';

import { Toolbar as Base } from '@base-ui/react/toolbar';
import { RAISED, RECESSED, styled } from '../internal/styled';

/** Quiet by default: no face until hovered or pressed. Pass `data-variant` to change it. */
export const Button = styled(Base.Button, 'briar-toolbar-button', {
  posture: RAISED, defaults: { 'data-variant': 'ghost' },
});
export const Group = styled(Base.Group, 'briar-toolbar-group');
export const Input = styled(Base.Input, `${RECESSED} briar-input briar-toolbar-input`);
export const Link = styled(Base.Link, 'briar-toolbar-link');
export const Root = styled(Base.Root, 'briar-toolbar');
export const Separator = styled(Base.Separator, 'briar-toolbar-separator');
