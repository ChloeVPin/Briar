'use client';

import * as React from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import type { ButtonProps as BaseButtonProps } from '@base-ui/react/button';
import { styled } from '../internal/styled';

const StyledButton = styled(BaseButton, 'briar-control briar-raised briar-button');

export interface BriarButtonProps extends BaseButtonProps {
  /**
   * `primary` is the one default action on a surface. `danger` is for destruction.
   * `ghost` has no face until hovered, for toolbars.
   * @default 'default'
   */
  variant?: 'default' | 'primary' | 'danger' | 'ghost';
  /**
   * Height band: 24, 28 or 32px.
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Base UI's Button with a raised posture. The two extra props only set
 * `data-variant` and `data-size`, which you can also write by hand.
 */
export const Button = React.forwardRef<HTMLElement, BriarButtonProps>(function Button(
  { variant, size, ...props },
  ref,
) {
  return (
    <StyledButton
      ref={ref}
      data-variant={variant === 'default' ? undefined : variant}
      data-size={size === 'md' ? undefined : size}
      {...props}
    />
  );
});
