import { components } from './components';
import { pages } from './docs/pages';

/* The lists of pages, for the rail, the menu, the search and the footer. */
export type Place = { href: string; label: string; hint?: string };
export type Section = { title: string; places: Place[] };

const filed = (section: string): Place[] =>
  pages
    .filter((place) => place.section === section)
    .map((place) => ({ href: `/docs/${place.slug}`, label: place.title, hint: place.hint }));

const [quickStart, ...otherGuides] = filed('Guides');

export const guides: Place[] = [
  quickStart,
  { href: '/docs/components', label: 'All components', hint: `All ${components.length}, one row each` },
  ...otherGuides,
];

export const design: Place[] = filed('Design');

export const examples: Place[] = filed('Examples');

export const componentPlaces: Place[] = components.map((component) => ({
  href: `/docs/components/${component.slug}`,
  label: component.name,
  hint: component.summary,
}));

export const sections: Section[] = [
  { title: 'Guides', places: guides },
  { title: 'Design', places: design },
  { title: 'Examples', places: examples },
  { title: 'Components', places: componentPlaces },
];
