'use client';

import { Toolbar as Base } from '@base-ui/react/toolbar';
import { styled } from '../internal/styled';

/** Quiet by default: no face until hovered or pressed. Pass `data-variant` to change it. */
export const Button = styled(Base.Button, 'briar-toolbar-button', {
  posture: 'briar-control briar-raised',
  defaults: { 'data-variant': 'ghost' },
});
