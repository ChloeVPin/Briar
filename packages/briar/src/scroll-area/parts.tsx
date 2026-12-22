'use client';

import { ScrollArea as Base } from '@base-ui/react/scroll-area';
import { styled } from '../internal/styled';

export const Content = styled(Base.Content, 'briar-scroll-area-content');
export const Corner = styled(Base.Corner, 'briar-scroll-area-corner');
export const Root = styled(Base.Root, 'briar-scroll-area');
export const Scrollbar = styled(Base.Scrollbar, 'briar-scroll-area-scrollbar');
export const Thumb = styled(Base.Thumb, 'briar-scroll-area-thumb');
export const Viewport = styled(Base.Viewport, 'briar-scroll-area-viewport');
