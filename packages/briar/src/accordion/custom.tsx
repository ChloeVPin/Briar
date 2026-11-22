'use client';

import * as React from 'react';
import { Accordion as Base } from '@base-ui/react/accordion';
import { styled } from '../internal/styled';
import { ChevronRightIcon } from '../icons';

const StyledTrigger = styled(Base.Trigger, 'briar-disclosure briar-accordion-trigger');

/**
 * Adds the leading chevron that turns when the panel opens: the mark the platform's
 * own `<details>` uses. Hide `.briar-disclosure-chevron` to remove it.
 */
export const Trigger = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Base.Trigger>>(
  function Trigger({ children, ...props }, ref) {
    return (
      <StyledTrigger ref={ref} {...props}>
        <ChevronRightIcon className="briar-disclosure-chevron" />
        {children}
      </StyledTrigger>
    );
  },
) as typeof Base.Trigger;
