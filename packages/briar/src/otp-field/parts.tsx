'use client';

import { OTPField as Base } from '@base-ui/react/otp-field';
import { RECESSED, styled } from '../internal/styled';

export const Input = styled(Base.Input, `${RECESSED} briar-input briar-otp-field-input`);
export const Root = styled(Base.Root, 'briar-otp-field');
export const Separator = styled(Base.Separator, 'briar-otp-field-separator');
