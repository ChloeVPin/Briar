/** The search in the header, asked what people ask. */
import { expect, test } from 'bun:test';
import { search } from '../lib/search';

const best = (typed: string) => search(typed)[0].places[0].label;

test('a thing is found by its name, and by what else it is called', () => {
  const asked = {
    but: 'Button', 'num f': 'Number Field', color: 'Colour', colors: 'Colour', tokens: 'Tokens', brand: 'Brand', studio: 'Print studio',
    modal: 'Alert Dialog', lightbox: 'Dialog', dropdown: 'Combobox', notification: 'Toast', snackbar: 'Toast', divider: 'Separator',
    pin: 'OTP Field', 'right click': 'Context Menu', 'hover card': 'Preview Card', stepper: 'Number Field', range: 'Slider',
    install: 'Quick start', theme: 'Tokens', dark: 'Tokens', logo: 'Brand', keyboard: 'Accessibility', animation: 'Motion',
  };
  expect(Object.fromEntries(Object.keys(asked).map((typed) => [typed, best(typed)]))).toEqual(asked);
});

test('the name comes before the sentence, and what starts with it before what holds it', () => {
  const names = (typed: string) => search(typed).flatMap(({ places }) => places.map(({ label }) => label));
  expect(names('motion').slice(0, 2)).toEqual(['Motion', 'Internal motion']);
  expect(names('menu')[0]).toBe('Menu');
  // Two letters are in nearly every sentence, so they only look at names.
  expect(names('se')).toEqual(names('se').filter((name) => /se/i.test(name)));
});

test('with nothing to show it says so, and offers every component', () => {
  expect(search('zzz')).toMatchObject([{ title: 'Nothing matches that.', places: [{ href: '/docs/components' }] }]);
  expect(search('  ')).toHaveLength(1);
});
