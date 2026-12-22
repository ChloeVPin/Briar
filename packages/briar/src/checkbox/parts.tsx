'use client';

import { Checkbox as Base } from '@base-ui/react/checkbox';
import { CheckIcon, MinusIcon } from '../icons';
import { styled } from '../internal/styled';

/** A check, or a dash when indeterminate. Pass children to use your own glyph. */
export const Indicator = styled(Base.Indicator, 'briar-checkbox-indicator', {
  defaults: { children: <><CheckIcon className="briar-checkbox-check" /><MinusIcon className="briar-checkbox-dash" /></> },
});
export const Root = styled(Base.Root, 'briar-recessed briar-checkbox');
