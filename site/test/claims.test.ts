/**
 * The numbers the docs publish are the ones in the stylesheet. Each table is read from its
 * page as it is written, and measured.
 */
import { expect } from 'bun:test';
import { contrast, measure, parseColour, readTokens, resolve } from '../../packages/briar/scripts/lib/contrast';
import { holds, usePage } from '../../packages/briar/test/page';
import { css, holdsInText, parts as all, read, withClass } from '../../packages/briar/test/sheet';
import { accents, asRule, defaults } from '../components/finish-store';

declare const each: (list: string[], attributes?: string, around?: string) => HTMLElement[];

const shared = usePage();
const swap = (from: string, to: string) => (source: string) => source.replace(from, to);

/** The rows of a table on a page, from the one that starts with these headings. */
function table(page: string, headings: string) {
  const text = read(`site/content/docs/${page}.tsx`);
  const from = text.indexOf(headings);
  expect(from, `${page} has no table ${headings}`).toBeGreaterThan(0);
  const body = text.slice(from + headings.length, text.indexOf('    ),', from));
  return [...body.matchAll(/\[('(?:[^'\\]|\\.)*'(?:, )?)+\]/g)].map(([row]) => [...row.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(([, cell]) => cell));
}

const [START, END] = ['data-starting-style', 'data-ending-style'];
/** The parts that a row of the timing table is about, and what they come from and go to if they do not arrive and leave. */
const SURFACES: Record<string, [parts: string[], states?: [string, string], also?: string]> = {
  'Button press': [['briar-button'], ['', 'data-is-active']],
  'Highlight, focus ring': [['briar-item'], ['', 'data-highlighted']],
  'Menu, select list, combobox list': [['briar-menu-popup', 'briar-select-popup', 'briar-combobox-popup']],
  'Popover, preview card': [['briar-popover-popup', 'briar-preview-card-popup']],
  Tooltip: [['briar-tooltip-popup']],
  'Tooltip, the next one within 400 ms': [['briar-tooltip-popup'], undefined, 'data-instant="delay"'],
  Dialog: [['briar-dialog-popup']],
  'Dialog backdrop': [['briar-backdrop briar-backdrop-dim']],
  Drawer: [['briar-drawer-popup', 'briar-drawer-backdrop']],
  Toast: [['briar-toast']],
  'Switch thumb': [['briar-switch-thumb'], ['', 'data-checked']],
  'Accordion, collapsible': [['briar-accordion-panel', 'briar-collapsible-panel'], undefined, 'style="--accordion-panel-height:40px;--collapsible-panel-height:40px"'],
};

holds('the table of timings is what the stylesheet does', shared, swap('--briar-dur-dialog-out: calc(140ms', '--briar-dur-dialog-out: calc(150ms'), async (page) => {
  const rows = table('motion', "['Surface', 'In', 'Out'],");
  expect(rows.map(([name]) => name)).toEqual(Object.keys(SURFACES));
  const found: string[] = [];
  for (const [name, ...cells] of rows) {
    const [parts, states, also = ''] = SURFACES[name];
    const [comes, goes] = states ? [states, [...states].reverse()] : [[START, ''], ['', END]];
    for (const [at, [from, to]] of [comes, goes].entries()) {
      // The longest that anything takes which is not the same before and after.
      const takes = await page.run((parts, from, to) => {
        const [before, after] = [from, to].map((state) => each(parts, state).map((element) => ({ ...Object.fromEntries([...getComputedStyle(element)].map((name) => [name, getComputedStyle(element).getPropertyValue(name)])) })));
        return after.map((style, index) => {
          const times = style['transition-duration'].split(', ');
          return Math.max(0, ...style['transition-property'].split(', ').flatMap((name, place) => (style[name] !== undefined && style[name] !== before[index][name] ? [parseFloat(times[place % times.length]) * 1000] : [])));
        });
      }, parts.flatMap((name) => { const named = all.includes(name) ? [name] : withClass(name); expect(named, `no part is ${name}`).not.toEqual([]); return named; }), `${from} ${also}`, `${to} ${also}`);
      const says = Number(/(\d+) ms(?!.*\d ms)/.exec(cells[at])![1]);
      if (takes.some((time) => Math.abs(time - says) > 0.5)) found.push(`${name}, ${['in', 'out'][at]}: says ${says} ms, takes ${takes}`);
    }
  }
  return found;
});

holdsInText('the token tables give the defaults', css, swap('--briar-radius: 6px;', '--briar-radius: 5px;'), (text) => {
  const tokens = readTokens(text);
  // Two of them have no value of their own, and what they fall back to is in words.
  const rows = [...table('tokens', "['Token', 'Default', 'What it does'],"), ...table('tokens', "h2('focus', 'Focus'),")].filter(([name, value]) => name.startsWith('`--briar-') && !value.startsWith('the '));
  expect(rows.length).toBeGreaterThan(9);
  return rows.flatMap(([name, value]) => {
    const is = tokens.get(name.replaceAll('`', ''));
    return is === value ? [] : [`${name} is ${is}, not ${value}`];
  });
});

holdsInText('every accent on offer can be read, and so can what is written on it', accents.map(({ name }) => asRule({ ...defaults, accent: name })).join('\n'), swap('#1b7f4d', '#4fbf83'), (rules) =>
  // The rule comes first: the first value a token is given is the one that is measured.
  rules.split(/(?=:root)/).flatMap((rule) => measure(rule + css)
    .filter(({ fore, back, passes }) => !passes && /accent/.test(fore + back))
    .map(({ what, scheme, ratio, foreColour }) => `${foreColour}, ${what}, ${scheme}: ${ratio.toFixed(2)}`)));

holdsInText('every kind of word in code can be read on its paper', read('site/app/styles/code.css'), swap('#647d43', '#6f894e'), (text) => {
  const kinds = Array.from(text.matchAll(/--_word: light-dark\((#\w+), (#\w+)\)/g), ([, light, dark]) => ({ light, dark }));
  expect(kinds.length).toBeGreaterThan(8);
  return kinds.flatMap((kind) =>
    (['light', 'dark'] as const).flatMap((scheme) => {
      const ratio = contrast(parseColour(kind[scheme]), parseColour(resolve(readTokens(css), '--briar-well', scheme)));
      return ratio < 4.5 ? [`${kind[scheme]}, ${scheme}: ${ratio.toFixed(2)}`] : [];
    }),
  );
});

holdsInText('every character is in one of the two Allo files, and in one only', read('site/app/globals.css'), swap('U+2022, ', ''), (text) => {
  const ranges = Array.from(text.matchAll(/U\+([\da-f]+)(?:-([\da-f]+))?/g), ([, from, to = from]) => [parseInt(from, 16), parseInt(to, 16)]).sort(([a], [b]) => a - b);
  const starts = [0, ...ranges.map(([, to]) => to + 1)];
  return [...ranges, [0x110000]].flatMap(([from], index) => (from === starts[index] ? [] : [`U+${from.toString(16)} should be U+${starts[index].toString(16)}`]));
});

holds('the table of sizes is what a control measures', shared, swap("--briar-font: 0.75rem;", "--briar-font: 0.7rem;"), async (page) => {
  const rows = table('tokens', "['`data-size`', 'Height', 'Text', 'Radius'],");
  expect(rows.length).toBe(3);
  const measured = await page.run((sizes) => sizes.map((size) => {
    const button = each(['briar-control briar-raised briar-button'], `data-size="${size}"`)[0];
    const { fontSize, borderRadius } = getComputedStyle(button);
    return [`${button.offsetHeight}px`, fontSize, borderRadius];
  }), rows.map(([size]) => size.replaceAll('`', '')));
  return rows.flatMap(([size, ...says], index) => (`${says}` === `${measured[index]}` ? [] : [`${size}: says ${says}, measures ${measured[index]}`]));
});

holds('the table of relief is what is painted', shared, swap('--_shade: 0.11;', '--_shade: 0.12;'), async (page) => {
  const says = table('tokens', "['Cue', 'At relief `r`'],").map(([, cell]) => cell).join(' ').match(/(?<=× )\d+(?=%)|(?<=stops at )\d+(?=%)/g)!.map(Number);
  const paints = await page.run(() => {
    const at = (classes: string, attributes: string, relief: number) => {
      const { backgroundImage, backgroundColor, boxShadow, borderTopColor, borderLeftColor, borderBottomColor } = getComputedStyle(each([`briar-control ${classes}`], attributes, `<div style="--briar-relief:${relief}">@</div>`)[0]);
      return { backgroundImage, backgroundColor, boxShadow, borderTopColor, borderLeftColor, borderBottomColor };
    };
    const colours = (value: string) => value.match(/(?:rgba?|color)\([^)]*\)/g)!.map((colour) => colour.match(/[\d.]+/g)!.map((share) => Number(share) * (colour.startsWith('color') ? 255 : 1)));
    /** How see-through each colour in a value is, in the order they are written. */
    const shares = (value: string) => colours(value).map(([, , , share = 1]) => share);
    const darker = (one: string, than: string) => 1 - Math.max(...colours(one)[0].slice(0, 3)) / Math.max(...colours(than)[0].slice(0, 3));
    const [raised, well, filled, faint] = [at('briar-raised briar-button', '', 1), at('briar-recessed briar-input', '', 1), at('briar-raised briar-button', 'data-variant="primary"', 1), at('briar-raised briar-button', 'data-variant="primary"', 0.3)];
    const [light, under] = shares(raised.boxShadow);
    return [
      shares(raised.backgroundImage)[1],
      light,
      darker(raised.borderBottomColor, raised.borderLeftColor),
      darker(well.borderTopColor, well.borderLeftColor),
      under,
      shares(well.boxShadow)[0],
      darker(filled.borderLeftColor, filled.backgroundColor),
      shares(faint.backgroundImage)[0] / 0.3, // Before it stops.
      shares(filled.backgroundImage)[0],
    ].map((share) => Math.round(share * 100));
  });
  return `${says}` === `${paints}` ? [] : [`says ${says}, paints ${paints}`];
});
