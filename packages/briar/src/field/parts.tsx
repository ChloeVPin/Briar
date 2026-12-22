'use client';

import { Field as Base } from '@base-ui/react/field';
import { RECESSED, styled } from '../internal/styled';

export const Control = styled(Base.Control, `${RECESSED} briar-input`);
export const Description = styled(Base.Description, 'briar-field-description');
export const Error = styled(Base.Error, 'briar-field-error');
export const Item = styled(Base.Item, 'briar-field-item');
export const Label = styled(Base.Label, 'briar-field-label');
export const Root = styled(Base.Root, 'briar-field');
