'use client';

import { Collapsible as Base } from '@base-ui/react/collapsible';
import { ChevronRightIcon } from '../icons';
import { styled } from '../internal/styled';

export const Panel = styled(Base.Panel, 'briar-disclosure-panel briar-collapsible-panel');
export const Root = styled(Base.Root, 'briar-collapsible');
/**
 * The leading chevron turns when the panel opens: the mark the platform's own `<details>` uses.
 * Hide `.briar-disclosure-chevron` to remove it.
 */
export const Trigger = styled(Base.Trigger, 'briar-disclosure briar-collapsible-trigger', {
  before: <ChevronRightIcon className="briar-disclosure-chevron" />,
});
