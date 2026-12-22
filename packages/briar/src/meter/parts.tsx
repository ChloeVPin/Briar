'use client';

import { Meter as Base } from '@base-ui/react/meter';
import { styled } from '../internal/styled';

export const Indicator = styled(Base.Indicator, 'briar-meter-indicator');
export const Label = styled(Base.Label, 'briar-field-label');
export const Root = styled(Base.Root, 'briar-meter');
export const Track = styled(Base.Track, 'briar-recessed briar-meter-track');
export const Value = styled(Base.Value, 'briar-slider-value');
