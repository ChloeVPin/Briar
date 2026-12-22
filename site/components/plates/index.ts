import type { ReactNode } from 'react';
import { actions } from './actions';
import { fields } from './fields';
import { panels } from './panels';
import { popups } from './popups';

/** The drawing of each component, by its slug. Every one of them has one; a test says so. */
export const plates: Record<string, () => ReactNode> = { ...actions, ...fields, ...panels, ...popups };
