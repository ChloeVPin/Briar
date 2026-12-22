/**
 * Compiled by `typecheck` and never run. Whoever imports Briar gets Base UI's own types
 * (types/), so each of Briar's exports has to fit wherever Base UI's would. That none is
 * missing is checked in invariants.test.ts.
 */
import type * as Base from '@base-ui/react';
import type * as Briar from '../src';

type Shared = keyof typeof Base & keyof typeof Briar;
declare const briar: Pick<typeof Briar, Shared>;
export const fits: Pick<typeof Base, Shared> = briar;
