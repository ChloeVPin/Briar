'use client';

import { NumberField as Base } from '@base-ui/react/number-field';
import { MinusIcon, PlusIcon } from '../icons';
import { RAISED, RECESSED, styled } from '../internal/styled';

/** A minus sign. Pass children to use your own glyph. */
export const Decrement = styled(Base.Decrement, `${RAISED} briar-number-field-step`, {
  defaults: { children: <MinusIcon /> },
});
export const Group = styled(Base.Group, 'briar-number-field-group');
/** A plus sign. Pass children to use your own glyph. */
export const Increment = styled(Base.Increment, `${RAISED} briar-number-field-step`, {
  defaults: { children: <PlusIcon /> },
});
export const Input = styled(Base.Input, `${RECESSED} briar-input briar-number-field-input`);
export const Root = styled(Base.Root, 'briar-field briar-number-field');
export const ScrubArea = styled(Base.ScrubArea, 'briar-number-field-scrub');
export const ScrubAreaCursor = styled(Base.ScrubAreaCursor, 'briar-number-field-cursor');
