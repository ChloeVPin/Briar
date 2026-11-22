'use client';

import * as React from 'react';
import { Checkbox as Base } from '@base-ui/react/checkbox';
import { styled } from '../internal/styled';
import { CheckIcon, MinusIcon } from '../icons';

/** Shows a check, or a dash when indeterminate. Pass children to use your own glyph. */
export const Indicator = styled(Base.Indicator, 'briar-checkbox-indicator', {
  defaults: {
    children: (
      <React.Fragment>
        <CheckIcon className="briar-checkbox-check" />
        <MinusIcon className="briar-checkbox-dash" />
      </React.Fragment>
    ),
  },
});
