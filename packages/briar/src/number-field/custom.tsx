'use client';

import { NumberField as Base } from '@base-ui/react/number-field';
import { styled } from '../internal/styled';
import { MinusIcon, PlusIcon } from '../icons';

const STEP = 'briar-control briar-raised briar-number-field-step';

/** A minus sign. Pass children to use your own glyph. */
export const Decrement = styled(Base.Decrement, STEP, { defaults: { children: <MinusIcon /> } });

/** A plus sign. Pass children to use your own glyph. */
export const Increment = styled(Base.Increment, STEP, { defaults: { children: <PlusIcon /> } });
