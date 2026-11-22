'use client';

import { Toast as Base } from '@base-ui/react/toast';
import { styled } from '../internal/styled';
import { CloseIcon } from '../icons';

/** A quiet square with a cross. Pass children, `aria-label` or `data-variant` to change it. */
export const Close = styled(Base.Close, 'briar-toast-close', {
  posture: 'briar-control briar-raised',
  defaults: { children: <CloseIcon />, 'aria-label': 'Close', 'data-variant': 'ghost', 'data-icon-only': '', 'data-size': 'sm' },
});
