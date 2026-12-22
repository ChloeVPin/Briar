import { useSyncExternalStore } from 'react';

/**
 * The finish of this site: Briar's own knobs, set on the root element. The whole site is
 * made of the components it documents, so every page answers at once, and the finish stays
 * as it was left while someone goes from page to page. Loading the site again puts the
 * defaults back.
 */
export interface Finish {
  relief: number;
  radius: number;
  accent: string;
}

type Declarations = Record<string, string>;

/** Accents that keep their label at 4.5:1 and themselves at 3:1, on a page and in a dialog, in both schemes. The first is Briar's own. */
export const accents: { name: string; rule: Declarations }[] = [
  { name: 'Blue', rule: { '--briar-accent': '#156cdd' } },
  { name: 'Green', rule: { '--briar-accent': '#1b7f4d', '--briar-accent-ink': 'light-dark(#177243, #5cb98a)' } },
  { name: 'Plum', rule: { '--briar-accent': '#8d53c7', '--briar-accent-ink': 'light-dark(#7c42b4, #bd93e8)' } },
  // The pink of the flower. Any redder, and it is taken for the red of what deletes.
  { name: 'Rose', rule: { '--briar-accent': '#c4387f', '--briar-accent-ink': 'light-dark(#ac2f6f, #f084b6)' } },
  {
    name: 'Ink',
    rule: {
      '--briar-accent': 'light-dark(#2b2b2b, #e4e4e4)',
      '--briar-on-accent': 'light-dark(#ffffff, #161616)',
      '--briar-accent-ink': 'var(--briar-ink)',
    },
  },
];

export const defaults: Finish = { relief: 0.2, radius: 6, accent: accents[0].name };

/** What a finish declares. The accent is left out while it is the default. */
export function declarations({ relief, radius, accent }: Finish): Declarations {
  const colour = accent === defaults.accent ? undefined : accents.find(({ name }) => name === accent);
  return { '--briar-relief': String(relief), '--briar-radius': `${radius}px`, ...colour?.rule };
}

/** The same, as the rule to paste. */
export const asRule = (finish: Finish) =>
  `:root {\n${Object.entries(declarations(finish))
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n')}\n}`;

export const isDefault = (finish: Finish) =>
  finish.relief === defaults.relief && finish.radius === defaults.radius && finish.accent === defaults.accent;

let current = defaults;
let written: string[] = [];
const listeners = new Set<() => void>();

export function setFinish(change: Partial<Finish>) {
  current = { ...current, ...change };
  const { style } = document.documentElement;
  for (const name of written) style.removeProperty(name);
  const next = isDefault(current) ? {} : declarations(current);
  for (const [name, value] of Object.entries(next)) style.setProperty(name, value);
  written = Object.keys(next);
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useFinish = () => useSyncExternalStore(subscribe, () => current, () => defaults);
