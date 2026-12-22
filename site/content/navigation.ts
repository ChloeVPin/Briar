import { components } from './components';
import { pages } from './docs/pages';

/* The lists of pages, for the rail, the menu, the search and the footer. */
export type Place = { href: string; label: string; hint?: string; also?: string };
export type Section = { title: string; places: Place[] };

/** What else people call these things, by the last part of the address. For the search: nobody sees it. */
export const also: Record<string, string> = {
  'quick-start': 'install setup npm start',
  tokens: 'theme customise variables dark light size density',
  colour: 'theme palette dark light',
  motion: 'animation transition easing',
  icons: 'glyphs',
  accessibility: 'a11y keyboard screen reader',
  brand: 'logo',
  accordion: 'disclosure faq expand',
  'alert-dialog': 'modal confirm',
  autocomplete: 'typeahead suggestions',
  avatar: 'profile photo user',
  checkbox: 'tick',
  collapsible: 'disclosure expand',
  combobox: 'dropdown typeahead multiselect tags',
  'context-menu': 'right click',
  dialog: 'modal lightbox',
  drawer: 'bottom sheet sidebar panel',
  input: 'text field textbox',
  menu: 'dropdown actions',
  'navigation-menu': 'header mega',
  'number-field': 'stepper spinner',
  'otp-field': 'pin verification password',
  popover: 'popup flyout',
  'preview-card': 'hover card',
  progress: 'loading bar',
  'scroll-area': 'scrollbar overflow',
  select: 'dropdown picker listbox',
  separator: 'divider rule',
  slider: 'range',
  switch: 'toggle on off',
  toast: 'notification snackbar alert',
  'toggle-group': 'segmented control',
  tooltip: 'hint',
};

const filed = (section: string): Place[] =>
  pages
    .filter((place) => place.section === section)
    .map((place) => ({ href: `/docs/${place.slug}`, label: place.title, hint: place.hint, also: also[place.slug] }));

const [quickStart, ...otherGuides] = filed('Guides');

export const guides: Place[] = [
  quickStart,
  { href: '/docs/components', label: 'All components', hint: `All ${components.length} on one page` },
  ...otherGuides,
];

export const design: Place[] = filed('Design');

export const examples: Place[] = filed('Examples');

export const componentPlaces: Place[] = components.map((component) => ({
  href: `/docs/components/${component.slug}`,
  label: component.name,
  hint: component.summary,
  also: also[component.slug],
}));

export const sections: Section[] = [
  { title: 'Guides', places: guides },
  { title: 'Design', places: design },
  { title: 'Examples', places: examples },
  { title: 'Components', places: componentPlaces },
];
