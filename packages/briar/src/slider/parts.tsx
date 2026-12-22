'use client';

import { Slider as Base } from '@base-ui/react/slider';
import { styled } from '../internal/styled';

export const Control = styled(Base.Control, 'briar-slider-control');
export const Indicator = styled(Base.Indicator, 'briar-slider-indicator');
export const Label = styled(Base.Label, 'briar-field-label');
export const Root = styled(Base.Root, 'briar-slider');
export const Thumb = styled(Base.Thumb, 'briar-slider-thumb');
export const Track = styled(Base.Track, 'briar-recessed briar-slider-track');
export const Value = styled(Base.Value, 'briar-slider-value');
