'use client';

import { Accordion as Base } from '@base-ui/react/accordion';
import { ChevronRightIcon } from '../icons';
import { styled } from '../internal/styled';

export const Header = styled(Base.Header, 'briar-accordion-header');
export const Item = styled(Base.Item, 'briar-accordion-item');
export const Panel = styled(Base.Panel, 'briar-disclosure-panel briar-accordion-panel');
export const Root = styled(Base.Root, 'briar-accordion');
/**
 * The leading chevron turns when the panel opens: the mark the platform's own `<details>` uses.
 * Hide `.briar-disclosure-chevron` to remove it.
 */
export const Trigger = styled(Base.Trigger, 'briar-disclosure briar-accordion-trigger', {
  before: <ChevronRightIcon className="briar-disclosure-chevron" />,
});
