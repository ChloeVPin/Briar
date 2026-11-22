/**
 * The name, the few words and the list of every page of the docs, in the order the lists
 * show them. This is all the header's search and the rail need, so it is kept apart from
 * the pages themselves: those read files, and this is sent to the browser.
 */
export type DocSection = 'Guides' | 'Design' | 'Examples';

export interface DocPlace {
  /** The last part of the address: `tokens` is /docs/tokens. */
  slug: string;
  /** Its name in lists and in the tab. */
  title: string;
  /** A few words under its name in the search. */
  hint: string;
  /** Which list it is filed in. */
  section: DocSection;
}

export const pages = [
  { slug: 'quick-start', title: 'Quick start', hint: 'Run Briar from this repository', section: 'Guides' },
  { slug: 'tokens', title: 'Tokens', hint: 'Relief, radius, accent, motion', section: 'Guides' },
  { slug: 'postures', title: 'Postures', hint: 'Raised, recessed, floating, flush', section: 'Guides' },
  { slug: 'colour', title: 'Colour', hint: 'Every colour token, and the contrast it holds', section: 'Guides' },
  { slug: 'motion', title: 'Motion', hint: 'What moves, and for how long', section: 'Guides' },
  { slug: 'internal-motion', title: 'Internal motion', hint: 'Highlights and indicators that travel', section: 'Guides' },
  { slug: 'icons', title: 'Icons', hint: 'The default glyphs, and using your own', section: 'Guides' },
  { slug: 'principles', title: 'Principles', hint: 'Why it looks like this, and the evidence', section: 'Design' },
  { slug: 'accessibility', title: 'Accessibility', hint: 'Focus, contrast, motion, target size', section: 'Design' },
  { slug: 'brand', title: 'Brand', hint: 'The mark, the lockup and the files', section: 'Design' },
  { slug: 'print-studio', title: 'Print studio', hint: 'Develop a photograph and export a print', section: 'Examples' },
  { slug: 'rosette', title: 'Rosette press', hint: 'A slider, a select and an SVG export', section: 'Examples' },
  { slug: 'examples/members', title: 'Project members', hint: 'A list with roles and an add form', section: 'Examples' },
  { slug: 'examples/checklist', title: 'Release checklist', hint: 'Checkboxes that drive a progress bar', section: 'Examples' },
] as const satisfies readonly DocPlace[];

export type DocSlug = (typeof pages)[number]['slug'];

/** One page's place in the lists. */
export const page = (slug: DocSlug): DocPlace => pages.find((place) => place.slug === slug)!;
