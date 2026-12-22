/**
 * What Briar promises, and what its parts rely on without saying so. Where the cases can be
 * counted, every one is tried. Where a value is continuous, the test says why the ends are
 * enough. design/07-invariants.md has the list, with what each search turned up.
 */
import { expect, test } from 'bun:test';
import { existsSync, readdirSync } from 'node:fs';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as BaseUI from '@base-ui/react';
import * as Library from '../src';
import { contrast } from '../scripts/lib/contrast';
import { shifts } from '../scripts/stability';
import { styled } from '../src/internal/styled';
import { holds, usePage, type Page } from './page';
import { css, holdsInText, parts, read, rules, withClass } from './sheet';

declare const host: HTMLElement;
declare const each: (list: string[], attributes?: string, around?: string) => HTMLElement[];
declare const part: (classes: string, attributes?: string, around?: string) => HTMLElement;
declare const html: (classes: string, attributes?: string) => string;
declare const mount: (node: unknown) => Promise<void>;
declare const frame: () => Promise<void>;
declare const follow: (popup: HTMLElement) => () => void;
declare const h: any;
declare const Briar: any;
declare const demos: Record<string, unknown>;
declare const everything: () => unknown;

const shared = usePage();
const cut = (text: string | RegExp) => (source: string) => source.replace(text, '');
const swap = (from: string | RegExp, to: string) => (source: string) => source.replace(from, to);

/** What someone can do to a part, and what its value can make of it. */
const STATES = ['is-hover', 'is-active', 'is-focus', 'is-disabled', 'pressed', 'checked', 'indeterminate', 'popup-open', 'highlighted', 'selected', 'active', 'invalid', 'disabled', 'placeholder', 'open', 'filled', 'readonly', 'panel-open', 'swiping', 'dragging', 'side="none"', 'instant="click"']
  .map((name) => `data-${name}`)
  .concat('aria-invalid="true"');
const LEAVING = ['data-starting-style', 'data-ending-style'];

/* ── The same parts and props as Base UI ────────────────────────────────────── */

type Any = Record<string, any>;
/** Everything a module exports, a namespace's parts as `Menu.Item`. */
const flat = (module: Any) =>
  new Map(Object.entries(module).flatMap(([name, value]) => (Object.prototype.toString.call(value) === '[object Module]' ? Object.entries(value as Any).map(([part, inner]): [string, any] => [`${name}.${part}`, inner]) : [[name, value] as [string, any]])));
const [theirs, ours] = [flat(BaseUI), flat(Library)];

/** What a wrapper hands on, without putting it on a page: the element it returns, and theirs inside it. */
function unwrap(part: any, props: Any, ref: unknown = null): React.ReactElement<Any> {
  let element: any;
  renderToStaticMarkup(React.createElement(() => ((element = part.render(props, ref)), null)));
  return element.type.render && /^Briar\(/.test(element.type.displayName ?? '') ? unwrap(element.type, element.props, element.props.ref) : element;
}
const wrappers = [...ours].filter(([name, part]) => part?.render && part !== theirs.get(name));

test('everything Base UI exports is here, by the same name and by the same path', () => {
  expect([...theirs.keys()].filter((name) => !ours.has(name))).toEqual([]);
  // The icons are the one thing Briar has and Base UI has not.
  const paths = Object.keys(require('@base-ui/react/package.json').exports).filter((path) => !/^\.$|package\.json|internals\//.test(path));
  expect(paths.length).toBeGreaterThan(35);
  expect(paths.filter((path) => !existsSync(`${import.meta.dir}/../src/${path}/index.ts`) || !existsSync(`${import.meta.dir}/../types/${path}.d.ts`))).toEqual([]);
});

test('each part is Base UI’s own part of that name, dressed or as it is', () => {
  // A submenu is told that it is one, so its root is a component and not a wrapper.
  const others = [...ours].filter(([name, part]) => theirs.has(name) && theirs.get(name) !== part && !(part.render && unwrap(part, {}).type === theirs.get(name)));
  expect(others.map(([name]) => name).filter((name) => !name.endsWith('.SubmenuRoot'))).toEqual([]);
  expect(wrappers.length).toBeGreaterThan(150);
});

/** What is lost when a part is given everything a caller could pass. */
function lost(all: Array<[string, any]>) {
  const found: string[] = [];
  const ref = { current: null };
  for (const [name, part] of all) {
    const given: Any = { id: 'x', style: { color: 'red' }, onClick() {}, children: 'Mine', align: 'end', side: 'left', sideOffset: 9, alignOffset: 3, render: undefined, 'aria-label': 'Mine', 'data-variant': 'danger', 'data-size': 'lg', 'data-mine': '', nonsense: 0 };
    const element = unwrap(part, { ...given, className: 'mine' }, ref);
    for (const key in given) {
      // A glyph Briar adds stands before or after what the caller passes.
      const kept = key === 'children' ? [element.props.children].flat().includes('Mine') : element.props[key] === given[key];
      if (!kept) found.push(`${name} loses ${key}`);
    }
    const own = element.props.className.split(' ').filter((one: string) => one !== 'mine');
    if (!own.length || !own.every((one: string) => one.startsWith('briar-')) || !element.props.className.endsWith(' mine')) found.push(`${name} is "${element.props.className}"`);
    if (element.props.ref !== ref && typeof element.props.ref !== 'function') found.push(`${name} loses its ref`);
    const byState = unwrap(part, { className: (state: string) => state }).props.className;
    if (typeof byState !== 'function' || byState('on') !== [...own, 'on'].join(' ') || byState(undefined) !== own.join(' ')) found.push(`${name} does not take a className that is a function`);
    // Your own element is yours to dress. It keeps the name that says which part it is.
    const bare = unwrap(part, { render: 'a' }).props.className;
    if (!Library.Button || (name !== 'Button' && !own.join(' ').endsWith(bare)) || !bare) found.push(`${name} with your own element is "${bare}"`);
    // Leaving a prop out and passing undefined are the same thing.
    const [left, empty] = [unwrap(part, {}).props, unwrap(part, Object.fromEntries(Object.keys(given).map((key) => [key, undefined]))).props];
    for (const key in left) if (!['className', 'ref'].includes(key) && JSON.stringify(left[key]) !== JSON.stringify(empty[key])) found.push(`${name} given undefined for ${key}`);
  }
  return found;
}

test('whatever you pass to a part reaches Base UI, and wins over Briar', () => {
  expect(lost(wrappers)).toEqual([]);
  // The check has to notice a part that keeps something to itself.
  const greedy = Object.assign(styled('div', 'briar-greedy'), {});
  const render = (greedy as any).render;
  for (const spoil of [({ style, ...rest }: Any) => rest, ({ ...rest }: Any) => ({ ...rest, className: 'mine' }), (props: Any) => ({ ...props, sideOffset: 4 })]) {
    const spoiled = { render: (props: Any, ref: unknown) => { const element = render(props, ref); return React.createElement(element.type, spoil(element.props)); } };
    expect(lost([['Greedy', spoiled]])).not.toEqual([]);
  }
});

test('what is called and not rendered stays callable on a server', () => {
  // A file that says 'use client' hands a server reference where a function should be.
  const files = readdirSync(`${import.meta.dir}/../src`).filter((name) => !['internal', 'styles', 'icons'].includes(name) && !name.includes('.'));
  const client = (file: string) => existsSync(`${import.meta.dir}/../${file}`) && /^'use client'/.test(read(`packages/briar/${file}`));
  const index = files.filter((name) => client(`src/${name}/index.ts`) || client(`src/${name}/index.parts.ts`));
  const exported = files.filter((name) => existsSync(`${import.meta.dir}/../src/${name}/parts.tsx`)).flatMap((name) => [...read(`packages/briar/src/${name}/parts.tsx`).matchAll(/^export const (\w+) = (\w+)/gm)].filter(([, , made]) => !['styled', 'submenuRoot', 'React'].includes(made)).map(([, part]) => `${name}: ${part}`));
  expect([index, exported]).toEqual([[], []]);
});

/* ── The text of the stylesheet ─────────────────────────────────────────────── */

holdsInText('any rule of yours wins: every rule is in a layer, and none is !important', css, swap('@layer briar.base {', '@media all {'), (text) => [
  ...rules(text)
    .filter(({ within }) => !within.some((rule) => /^@layer briar\.\w+$|^@keyframes/.test(rule)))
    .map(({ selector }) => `${selector} is in no layer`),
  ...rules(text).flatMap(({ selector, declarations }) => declarations.filter(([, value]) => value.includes('!important')).map(([name]) => `${selector}: ${name}`)),
]);

holdsInText('a hover style is only for a pointer that can hover', css, swap('@media (hover: hover) and (pointer: fine) {', '@media all {'), (text) =>
  rules(text)
    .filter(({ selector, within }) => /:hover/.test(selector) && !within.some((rule) => /\(hover: hover\) and \(pointer: fine\)/.test(rule)))
    .map(({ selector }) => selector),
);

holdsInText('surfaces are opaque and light comes from above: no blur behind, no shadow to a side', css, swap('0 8px 20px', '2px 8px 20px'), (text) => {
  // Leaves a shadow's own numbers: what is in brackets is a colour or a reference.
  const bare = (value: string): string => ((next) => (next === value ? value : bare(next)))(value.replace(/[\w-]*\([^()]*\)/g, ''));
  const aside = (value: string) => bare(value.replace(/drop-shadow\(((?:[^()]|\([^()]*\))*)\)/g, '$1')).split(',').some((shadow) => parseFloat(shadow.replace('inset', '')) > 0 || parseFloat(shadow.replace('inset', '')) < 0);
  return rules(text).flatMap(({ selector, declarations }) =>
    declarations
      .filter(([name, value]) => /backdrop-filter/.test(name) || /\bblur\(/.test(value) || (/shadow|filter/.test(name) && aside(value)))
      .map(([name, value]) => `${selector}: ${name}: ${value}`),
  );
});

/*
 * A cubic Bézier is an average of its four control points with weights that are never
 * negative and add up to 1. Its first and last points are 0 and 1, so if the two in the
 * middle lie between them, so does every point of the curve.
 */
holdsInText('nothing bounces: no curve leaves the range it runs over', css, swap('cubic-bezier(0.23, 1, 0.32, 1)', 'cubic-bezier(0.23, 1.2, 0.32, 1)'), (text) =>
  [...text.matchAll(/cubic-bezier\(([^)]+)\)|linear\(\s*[\d]/g)].filter((match) => !match[1] || match[1].split(',').some((point) => Number(point) < 0 || Number(point) > 1)).map((match) => match[0]),
);

/* An inherited property that is written on the popup has every row of a list styled again: 4ms a move in one of 2,000. */
holdsInText('where the travelling highlight is stays on the popup, and is not passed down to the rows', css, swap("--briar-hl-y { syntax: '<length>'; inherits: false;", "--briar-hl-y { syntax: '<length>'; inherits: true;"), (text) => {
  const written = [...read('packages/briar/src/internal/modality.tsx').matchAll(/write\('(\w+)'/g)].map(([, name]) => name);
  return ['x', 'y', 'w', 'h'].filter((name) => !written.includes(name)).concat(written.filter((name) => !new RegExp(`@property --briar-hl-${name} \\{[^}]*inherits: false`).test(text)));
});

const sources = [...new Bun.Glob('packages/briar/src/**/*.tsx').scanSync(`${import.meta.dir}/../../..`)].map(read).join('\n');
holdsInText('every class in the stylesheet is on a part, and every token changes something', css, (text) => `${text} @layer briar.base { .briar-gone { --briar-gone: 1 } }`, (text) => {
  const rules = text.replace(/\/\*[\s\S]*?\*\//g, '');
  const classes = [...new Set(rules.match(/\.briar-[a-z-]+/g))].filter((name) => !new RegExp(`${name.slice(1)}(?![\\w-])`).test(sources));
  // The accent as ink is for links, and Briar has no link of its own.
  const tokens = [...new Set(Array.from(rules.matchAll(/(--briar-[\w-]+)\s*:/g), ([, name]) => name))].filter((name) => !rules.includes(`var(${name}`) && name !== '--briar-accent-ink');
  return [...classes, ...tokens];
});

/* ── Nothing moves ──────────────────────────────────────────────────────────── */

test('the lint sees a declaration wherever it can stand', () => {
  // Every nesting of a rule, a state and a condition up to four deep, with the declaration first, last and between other rules.
  const around = [(inside: string) => `.a { ${inside} }`, (inside: string) => `&:hover { ${inside} }`, (inside: string) => `@media all { ${inside} }`];
  const inside = ['height: 1px', 'height: 1px; .b { color: red }', '.b { color: red } height: 1px;', '@media all { color: red } height: 1px; .b { color: red }'];
  let nested = inside.map((css) => ({ css, state: false }));
  for (let depth = 1; depth <= 4; depth++) {
    nested = nested.flatMap(({ css, state }) => around.map((wrap) => ({ css: wrap(css), state: state || wrap === around[1] })));
    expect(nested.filter(({ css, state }) => shifts(css).problems.length !== Number(state)).map(({ css }) => css)).toEqual([]);
  }
});

holdsInText('D8 no rule for a state sets what could change layout', css, swap(/translate: 0 calc\(1px \* var\(--briar-travel\)\);\s*transition-duration: 0s;/, '$& padding: 9px;'), (text) => shifts(text).problems);

holds(
  'D8 no state moves or resizes anything, in any size, for a mouse or a finger',
  shared,
  swap('.briar-tabs-tab {\n    block-size', '.briar-tabs-tab:where([data-active]) {\n    font-weight: 600;\n  }\n\n  .briar-tabs-tab {\n    block-size'),
  async (page) => {
    const found: string[] = [];
    for (const media of ['light', 'touch'] as const) {
      await page.media(media);
      found.push(
        ...(await page.run(
          (all, states) => {
            // Everything a browser computes counts, except what is known only to paint.
            const paints = /^(color|background|border-.*-(color|style)|border-(color|style)|box-shadow|outline|opacity|cursor|translate|scale|rotate|transform|transition|animation|text-decoration|visibility|(-webkit-)?user-select|pointer-events|z-index|fill|stroke|caret|accent|(column|row)-rule|text-emphasis|-webkit-text|--|clip-path|will-change|touch-action|perspective-origin|(lighting|flood|stop)-color|forced-color|overlay|appearance|-webkit-tap|interactivity)/;
            const names = [...getComputedStyle(document.body)].filter((name) => !paints.test(name));
            // These grow and shrink by design: a panel that opens, a value that fills, a panel that leaves.
            const kept = all.filter((classes) => !/disclosure-panel|progress-indicator/.test(classes));
            for (const size of ['sm', 'md', 'lg']) {
              const look = (state: string) => each(kept, state, `<div style="width:300px" data-size="${size}">@</div>`).map((element) => { const style = getComputedStyle(element); return names.map((name) => style.getPropertyValue(name)); });
              const rest = look('');
              const found = states.flatMap((state) => look(state).flatMap((now, index) => { const changed = names.filter((_, at) => now[at] !== rest[index][at]); return changed.length ? [`${kept[index]} ${state} at ${size}: ${changed}`] : []; }));
              if (found.length) return found;
            }
            return [];
          },
          parts,
          STATES,
        )),
      );
    }
    return found;
  },
);

holds('D9 every control is as tall as its band: 24, 28 or 32px', shared, swap(/block-size: var\(--briar-h\);/, 'block-size: 1.875rem;'), (page) =>
  page.run(
    (all) => [['sm', 24], ['md', 28], ['lg', 32]].flatMap(([size, high]) => each(all, '', `<div data-size="${size}" style="display:flex;align-items:flex-start;width:200px">@</div>`).flatMap((element, index) => (element.offsetHeight === high ? [] : [`${all[index]} at ${size}: ${element.offsetHeight}px`]))),
    withClass('briar-control', 'briar-slider-control', 'briar-toolbar-link', 'briar-avatar'),
  ),
);

/* A size is a·rem + b·px. Two font sizes give both. Only hairlines may stay in px. */
holds('sizes grow with the reader’s font size', shared, swap('--briar-h: 1.75rem;', '--briar-h: 28px;'), (page) =>
  page.run((all) => {
    const names = ['block-size', 'min-block-size', 'padding-left', 'padding-right', 'padding-top', 'padding-bottom', 'font-size', 'line-height', 'column-gap', 'row-gap'];
    const look = (size: string, font: number) => {
      document.documentElement.style.fontSize = `${font}px`;
      return each(all, '', `<div data-size="${size}" style="display:flex;align-items:flex-start;width:60rem;font-size:.8125rem;line-height:1.25">@</div>`).map((element) => names.map((name) => parseFloat(getComputedStyle(element).getPropertyValue(name)) || 0));
    };
    const found = ['sm', 'md', 'lg'].flatMap((size) => {
      const [normal, large] = [look(size, 16), look(size, 32)];
      return all.flatMap((classes, index) => names.flatMap((name, at) => (Math.abs(2 * normal[index][at] - large[index][at]) <= 6 ? [] : [`${classes} at ${size}, ${name}: ${normal[index][at]} and ${large[index][at]}px`])));
    });
    document.documentElement.style.fontSize = '';
    return found;
  }, parts.filter((classes) => !/backdrop|viewport|chip-remove|item-indicator/.test(classes))), // These fill the window or their row.
);

holds('text in a menu, and in a select over its trigger, starts where the trigger’s does', shared, swap('--briar-item-pad: calc(var(--briar-inset) - var(--briar-popup-pad) - 1px);', '--briar-item-pad: 0.5rem;'), (page) =>
  page.run(async () => {
    const { Menu, Select } = Briar;
    const starts = (element: Element) => {
      const text = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, (node) => (/\w/.test(node.textContent!) ? 1 : 2)).nextNode()!;
      const range = document.createRange();
      range.selectNodeContents(text);
      return range.getBoundingClientRect().left;
    };
    const items = ['Allspice', 'Basil', 'Cumin'].map((label) => ({ value: label, label }));
    const found: string[] = [];
    for (const size of ['sm', 'md', 'lg'])
      for (const style of [{}, { '--briar-popup-pad': '0.5rem' }, { '--briar-inset': '1rem' }]) {
        const given = { 'data-size': size, style };
        const popups: Array<[any, string]> = [
          [h(Menu.Root, { defaultOpen: true }, h(Menu.Trigger, {}, 'Open'), h(Menu.Portal, {}, h(Menu.Positioner, given, h(Menu.Popup, {}, h(Menu.Item, {}, 'Cut'))))), '.briar-menu-trigger'],
          [h(Select.Root, { defaultOpen: true, items, defaultValue: 'Basil' }, h(Select.Trigger, {}, h(Select.Value)), h(Select.Portal, {}, h(Select.Positioner, given, h(Select.Popup, {}, h(Select.List, {}, items.map((item) => h(Select.Item, { key: item.value, value: item.value }, h(Select.ItemText, {}, item.label)))))))), '.briar-select-value'],
        ];
        for (const [popup, trigger] of popups) {
          await mount(h('div', { ...given, style: { ...style, padding: '80px 200px' } }, popup));
          await new Promise((done) => setTimeout(done, 30));
          const off = starts(document.querySelector('.briar-item')!) - starts(document.querySelector(trigger)!);
          if (Math.abs(off) > 0.6) found.push(`${trigger} at ${size} ${JSON.stringify(style)}: ${off}px off`);
        }
      }
    await mount(null);
    return found;
  }),
);

holds('a list that hangs from its field starts and ends where the field does', shared, swap(".briar-select-popup:where([data-side='none'])", '.briar-select-popup'), (page) =>
  page.run(async () => {
    const { Autocomplete, Combobox, DirectionProvider, Select } = Briar;
    const items = ['Allspice', 'Basil', 'Cumin'];
    const list = (Part: any, given: object) => h(Part.Portal, {}, h(Part.Positioner, given, h(Part.Popup, {}, h(Part.List, {}, items.map((item) => h(Part.Item, { key: item, value: item }, item))))));
    const found: string[] = [];
    for (const direction of ['ltr', 'rtl'])
      for (const size of ['sm', 'md', 'lg']) {
        const given = { 'data-size': size };
        const fields: Record<string, unknown> = {
          'a select': h(Select.Root, { open: true, modal: false }, h(Select.Trigger, given, h(Select.Value), h(Select.Icon)), list(Select, { ...given, alignItemWithTrigger: false })),
          'a combobox': h(Combobox.Root, { open: true, items }, h(Combobox.InputGroup, given, h(Combobox.Input), h(Combobox.Trigger)), list(Combobox, given)),
          'an autocomplete': h(Autocomplete.Root, { open: true, items }, h(Autocomplete.InputGroup, given, h(Autocomplete.Input)), list(Autocomplete, given)),
        };
        for (const [name, field] of Object.entries(fields)) {
          document.documentElement.dir = direction;
          await mount(h(DirectionProvider, { direction }, h('div', { style: { padding: '80px 200px' } }, field)));
          await new Promise((done) => setTimeout(done, 30));
          const [trigger, popup] = [host.querySelector('.briar-control')!, document.querySelector('.briar-popup')!].map((element) => element.getBoundingClientRect());
          if (Math.abs(trigger.left - popup.left) > 0.6 || Math.abs(trigger.right - popup.right) > 0.6) found.push(`${name}, ${size}, ${direction}: ${popup.left - trigger.left}px and ${popup.right - trigger.right}px off`);
        }
      }
    document.documentElement.dir = '';
    await mount(null);
    return found;
  }),
);

holds('a submenu’s first row is level with the row that opened it, at any text size', shared, { 'packages/briar/src/internal/submenu.tsx': swap('alignOffset: popupInset', 'alignOffset: -5') }, (page) =>
  page.run(async () => {
    const { Menu, DirectionProvider } = Briar;
    const found: string[] = [];
    for (const font of [16, 20, 32])
      for (const direction of ['ltr', 'rtl']) {
        Object.assign(document.documentElement, { dir: direction }).style.fontSize = `${font}px`;
        const inner = h(Menu.SubmenuRoot, { open: true }, h(Menu.SubmenuTrigger, {}, 'Export'), h(Menu.Portal, {}, h(Menu.Positioner, {}, h(Menu.Popup, {}, h(Menu.Item, { id: 'first' }, 'As text')))));
        await mount(h(DirectionProvider, { direction }, h(Menu.Root, { open: true }, h(Menu.Trigger, {}, 'File'), h(Menu.Portal, {}, h(Menu.Positioner, {}, h(Menu.Popup, {}, h(Menu.Item, {}, 'New'), inner))))));
        await new Promise((done) => setTimeout(done, 30));
        const [opener, first] = ['.briar-submenu-trigger', '#first'].map((selector) => document.querySelector(selector)!.getBoundingClientRect().top);
        if (Math.abs(opener - first) > 0.5) found.push(`${font}px, ${direction}: ${first - opener}px off`);
      }
    Object.assign(document.documentElement, { dir: '' }).style.fontSize = '';
    await mount(null);
    return found;
  }),
);

/* ── Shape ──────────────────────────────────────────────────────────────────── */

holds('a radius of 0 squares everything that is not round by nature', shared, swap('min(2px, var(--briar-radius))', '2px'), (page) =>
  page.run((all) => {
    host.style.setProperty('--briar-radius', '0px');
    const round = each(all).map((element) => getComputedStyle(element).borderRadius);
    host.style.removeProperty('--briar-radius');
    return all.flatMap((classes, index) => (/^(0px ?)+$|%|999px/.test(round[index]) ? [] : [`${classes}: ${round[index]}`]));
  }, parts),
);

/* Its rows stand one padding and one border inside it. Three times their radius is as far as it goes. */
holds('H18 a popup’s corner runs parallel to its rows’, at every radius and padding', shared, swap('(var(--briar-popup-pad) + 1px) * var(--briar-concentric)', '4px * var(--briar-concentric)'), (page) =>
  page.run((popups) => {
    const found: string[] = [];
    host.innerHTML = popups.map((classes) => `<div class="briar-positioner"><div class="${classes}" style="width:200px"><div class="briar-item">Cut</div></div></div>`).join('');
    const all = [...host.children] as HTMLElement[];
    for (const pad of ['0px', '0.25rem', '0.5rem'])
      for (let radius = 0; radius <= 20; radius += 0.25) {
        host.style.cssText = `--briar-radius:${radius}px;--briar-popup-pad:${pad}`;
        for (const element of all) {
          const [popup, row] = [element.firstElementChild!, element.querySelector('.briar-item')!];
          const [outer, inner] = [popup, row].map((one) => parseFloat(getComputedStyle(one).borderTopLeftRadius));
          const gap = row.getBoundingClientRect().left - popup.getBoundingClientRect().left;
          if (Math.abs(outer - Math.min(inner + gap, 3 * inner)) > 0.01) found.push(`${popup.className} at ${radius}px, ${pad} inside: ${outer}px around ${inner}px`);
        }
      }
    host.style.cssText = '';
    host.innerHTML = '';
    return found;
  }, withClass('briar-popup').filter((classes) => !/popover/.test(classes))), // A popover holds what you like, not rows.
);

/* Every shade is a multiple of the relief, so at 0 there is none. What floats keeps its shadow. */
holds('H3 at relief 0 nothing is shaded but what floats', shared, swap('min(var(--briar-relief) * 0.7, 0.08 + var(--briar-relief) * 0.3)', 'calc(0.08 + var(--briar-relief) * 0.3)'), (page) =>
  page.run((all, states) => {
    const COLOUR = /(?:rgba?|color)\([^)]*\)/g;
    /** The colours in a value, however the browser writes them, without the clear ones. */
    const colours = (value: string) => (value.match(COLOUR) ?? []).flatMap((colour) => {
      const [r, g, b, alpha = 1] = colour.match(/[\d.]+/g)!.map(Number);
      const top = colour.startsWith('color') ? 1 : 255;
      return alpha === 0 ? [] : [[r / top, g / top, b / top, alpha].map((share) => share.toFixed(2)).join(' ')];
    });
    const variants = ['', 'data-variant="primary"', 'data-variant="danger"', 'data-variant="ghost"'];
    return variants.flatMap((variant) => ['', ...states].flatMap((state) => each(all, `${variant} ${state}`, '<div style="--briar-relief:0">@</div>').flatMap((element, index) => {
      const style = getComputedStyle(element);
      // A shadow with no blur is a ring or a hairline.
      const shadow = style.boxShadow.split(/,(?![^(]*\))/).some((layer) => colours(layer).length > 0 && parseFloat(layer.replace(COLOUR, '').trim().split(' ')[2]) > 0);
      const gradient = new Set(colours(style.backgroundImage)).size > 1;
      const edges = (['Top', 'Right', 'Bottom', 'Left'] as const).filter((side) => parseFloat(style[`border${side}Width`]) > 0).flatMap((side) => colours(style[`border${side}Color`]));
      return shadow || gradient || new Set(edges).size > 1 ? [`${all[index]} ${variant} ${state} is shaded`] : [];
    })));
  }, parts.filter((classes) => !/floating|briar-popup|dialog-popup|drawer-popup|navigation-menu-popup|toast$|icon/.test(classes)), STATES),
);

/* One edge is a share of the relief darker than the rest, so if it is right at 0 and at 1 it is right between. */
holds('H2 the light comes from above: the darkest edge is the bottom one of what stands up, and the top one of what is pressed in', shared, swap('--_ink: var(--briar-on-accent);', '$& --_edge-low: color-mix(in srgb, var(--_fill), black calc(var(--briar-relief) * 50%));'), async (page) => {
  const found: string[] = [];
  for (const scheme of ['light', 'dark'] as const) {
    await page.media(scheme);
    found.push(...(await page.run((all, states, scheme) => {
      const light = (colour: string) => colour.match(/[\d.]+/g)!.slice(0, 3).reduce((sum, share) => sum + Number(share) * (colour.startsWith('color') ? 255 : 1), 0);
      return ['0', '0.2', '1'].flatMap((relief) => ['', 'data-variant="primary"', 'data-variant="danger"'].flatMap((variant) => ['', ...states].flatMap((state) => each(all, `${variant} ${state}`, `<div style="--briar-relief:${relief}">@</div>`).flatMap((element, index) => {
        const down = /is-active|pressed/.test(state) || (/popup-open/.test(state) && !element.matches('.briar-tooltip-trigger'));
        const filled = /-checked/.test(state) || (/indeterminate/.test(state) && element.matches('.briar-checkbox'));
        const raised = element.matches('.briar-raised') ? !down : filled && element.matches('.briar-checkbox, .briar-radio, .briar-switch');
        const { borderTopColor, borderLeftColor, borderBottomColor } = getComputedStyle(element);
        const [top, side, bottom] = [borderTopColor, borderLeftColor, borderBottomColor].map(light);
        const right = raised ? bottom <= side + 0.01 && Math.abs(top - side) < 0.01 : top <= side + 0.01 && Math.abs(bottom - side) < 0.01;
        return right ? [] : [`${all[index]} ${variant} ${state} at relief ${relief} in ${scheme}: ${[top, side, bottom].map(Math.round)}`];
      }))));
    }, parts.filter((classes) => /briar-(raised|recessed|checkbox|radio|switch)( |$)/.test(classes)), STATES, scheme)));
  }
  return found;
});

holds('in forced colours every surface has an edge for the system to paint', shared, swap(/\.briar-raised,\s*\.briar-recessed,\s*\.briar-floating \{\s*background-image: none;\s*border-color: ButtonBorder;/, '.briar-raised, .briar-recessed, .briar-floating {\n border: 0;'), async (page) => {
  const found: string[] = [];
  // The system's edge is black in the light and white in the dark. Unasked, it is the one the computer is in.
  for (const scheme of ['light', 'dark'] as const) {
    await page.media(scheme, 'forced');
    found.push(...(await page.run((all) => ['', 'data-variant="ghost"', 'data-variant="primary"', 'data-disabled', 'data-pressed', 'data-checked', 'data-invalid'].flatMap((state) => each(all, state).flatMap((element, index) => {
      const { borderTopWidth, borderTopStyle, borderTopColor } = getComputedStyle(element);
      return parseFloat(borderTopWidth) >= 1 && borderTopStyle !== 'none' && !/^rgba.*, 0\)$/.test(borderTopColor) ? [] : [`${all[index]} ${state}: ${borderTopWidth} ${borderTopStyle} ${borderTopColor}`];
    })), withClass('briar-raised', 'briar-recessed', 'briar-floating', 'briar-combobox-chip'))));
  }
  return found;
});

/* ── Reading direction ──────────────────────────────────────────────────────── */

holds('read from right to left, every component is its own mirror image', shared, swap('left: 50%; /*', 'inset-inline-start: 50%; /*'), async (page) => {
  await page.media('reduced'); // Nothing is measured on its way in.
  return page.run(async () => {
    const look = () => {
      const wide = document.documentElement.clientWidth;
      return [...document.body.querySelectorAll<HTMLElement>('[class*=briar-]')]
        // A link in a sentence follows the words, and a bar of unknown length is on its way.
        .filter((element) => element.offsetParent !== null && !element.matches('p *, .briar-progress-indicator, svg'))
        .map((element) => { const box = element.getBoundingClientRect(); return { name: `${element.closest('section')?.id ?? 'popup'}: ${element.getAttribute('class')}`, start: box.left, end: wide - box.right, top: box.top }; });
    };
    const { DirectionProvider } = Briar;
    /** The page both ways round, and with one popup open if a selector for its trigger is given. */
    const differ = async (content: () => unknown, opener?: string) => {
      const seen = [];
      for (const direction of ['ltr', 'rtl']) {
        document.documentElement.dir = direction;
        await mount(h(DirectionProvider, { direction }, content()));
        if (opener) {
          const trigger = host.querySelector<HTMLElement>(opener)!;
          trigger.focus();
          trigger.click();
          await new Promise((done) => setTimeout(done, 20));
        }
        seen.push(look());
      }
      document.documentElement.dir = '';
      const [left, right] = seen;
      if (left.length !== right.length) return [`${left.length} parts one way and ${right.length} the other`];
      return left.flatMap((one, index) => {
        const other = right[index];
        const same = Math.abs(one.start - other.end) <= 1.5 && Math.abs(one.end - other.start) <= 1.5 && Math.abs(one.top - other.top) <= 1;
        return same ? [] : [`${one.name} is ${one.start.toFixed()}px from the start, and ${other.end.toFixed()}px when mirrored`];
      });
    };
    let found = await differ(everything);
    const opener = '[aria-haspopup], [role=combobox]';
    for (const id of [...host.querySelectorAll('section')].filter((section) => section.querySelector(opener)).map((section) => section.id)) if (!found.length) found = await differ(() => h(demos[id]), opener);
    await mount(null);
    return found;
  });
});

holds('a part told to stand upright does', shared, cut(/\.briar-slider:where\(\[data-orientation='vertical'\]\) \{[\s\S]*?\n  \}\n/), (page) =>
  page.run(async () => {
    const { Tabs, Toolbar, ToggleGroup, Toggle, Slider, Separator, Menubar, Menu } = Briar;
    const upright = { orientation: 'vertical' };
    const all: Record<string, [any, string]> = {
      tabs: [h(Tabs.Root, { ...upright, defaultValue: 1 }, h(Tabs.List, {}, [1, 2, 3].map((value) => h(Tabs.Tab, { key: value, value }, 'Tab')), h(Tabs.Indicator))), '[role=tablist]'],
      toolbar: [h(Toolbar.Root, upright, [1, 2, 3].map((key) => h(Toolbar.Button, { key }, 'Cut'))), '[role=toolbar]'],
      'toggle group': [h(ToggleGroup, upright, [1, 2, 3].map((key) => h(Toggle, { key, value: `${key}` }, 'Bold'))), '[role=group]'],
      menubar: [h(Menubar, upright, [1, 2, 3].map((key) => h(Menu.Root, { key }, h(Menu.Trigger, {}, 'File')))), '[role=menubar]'],
      slider: [h(Slider.Root, { ...upright, defaultValue: 40 }, h(Slider.Control, {}, h(Slider.Track, {}, h(Slider.Indicator), h(Slider.Thumb)))), '.briar-slider-track'],
      separator: [h('div', { style: { display: 'flex', height: 60 } }, h(Separator, upright)), '[role=separator]'],
    };
    const found: string[] = [];
    for (const [name, [node, selector]] of Object.entries(all)) {
      await mount(node);
      const { width, height } = host.querySelector(selector)!.getBoundingClientRect();
      if (height <= width) found.push(`${name}: ${width} by ${height}`);
    }
    // The mark is beside the chosen tab, and the fill inside its track.
    await mount(all.tabs[0]);
    await frame();
    const [mark, tab] = ['.briar-tabs-indicator', '[data-active]'].map((selector) => host.querySelector(selector)!.getBoundingClientRect());
    if (mark.top !== tab.top || mark.height !== tab.height) found.push(`the mark is at ${mark.top}, ${mark.height}px long; the tab at ${tab.top}, ${tab.height}px`);
    await mount(null);
    return found;
  }),
);

holds('a slider’s fill stays inside the edge of its track', shared, cut(/max-inline-size: 100%;\s*max-block-size: 100%;/), (page) =>
  page.run(async () => {
    const { Slider } = Briar;
    const found: string[] = [];
    for (const orientation of ['horizontal', 'vertical'])
      for (const value of [0, 1, 40, 99, 100, [20, 70]]) {
        await mount(h(Slider.Root, { orientation, defaultValue: value }, h(Slider.Control, {}, h(Slider.Track, {}, h(Slider.Indicator), [value].flat().map((_, index) => h(Slider.Thumb, { key: index, index }))))));
        const [track, fill] = ['track', 'indicator'].map((name) => host.querySelector(`.briar-slider-${name}`)!.getBoundingClientRect());
        if (fill.top < track.top + 0.9 || fill.bottom > track.bottom - 0.9 || fill.left < track.left + 0.9 || fill.right > track.right - 0.9) found.push(`${orientation} at ${value}: ${fill.top}–${fill.bottom} in ${track.top}–${track.bottom}`);
      }
    await mount(null);
    return found;
  }),
);

/* ── Motion ─────────────────────────────────────────────────────────────────── */

holds('feedback is never eased: what a press or a pointer changes, changes at once', shared, swap(/translate: 0 calc\(1px \* var\(--briar-travel\)\);\s*transition-duration: 0s;/, 'translate: 0 calc(1px * var(--briar-travel));'), (page) =>
  page.run((all, states) => {
    const look = (state: string) => each(all, state).map((element) => {
      const style = getComputedStyle(element);
      const times = style.transitionDuration.split(', ');
      const names = style.transitionProperty.split(', ');
      return { slow: names.filter((_, index) => parseFloat(times[index % times.length]) > 0), at: Object.fromEntries(['translate', 'opacity', 'scale', 'rotate', 'color', 'background-color', 'width', 'height', 'visibility'].map((name) => [name, style.getPropertyValue(name)])) };
    });
    const rest = look('');
    // The one thing that takes its time is a switch crossing over, and the turn of a chevron.
    return states.flatMap((state) => look(state).flatMap(({ slow, at }, index) => slow.filter((name) => name in at && at[name] !== rest[index].at[name]).map((name) => `${all[index]} ${state} eases its ${name}`)));
  }, parts.filter((classes) => !/switch-thumb|progress-indicator/.test(classes)), STATES),
);

holds('nothing leaves more slowly than it came', shared, swap('--_out: calc(150ms * var(--briar-motion));', '--_out: calc(450ms * var(--briar-motion));'), (page) =>
  page.run((all) => {
    const longest = (state: string) => each(all, state).map((element) => { const { transitionDuration, transitionDelay } = getComputedStyle(element); const delays = transitionDelay.split(', ').map(parseFloat); return Math.max(...transitionDuration.split(', ').map((time, index) => parseFloat(time) + delays[index % delays.length])); });
    const [comes, goes] = [longest(''), longest('data-ending-style')];
    return all.filter((_, index) => goes[index] > comes[index]).map((classes) => classes);
  }, parts),
);

holds('nothing that is being dragged has a transition on it', shared, cut(/\.briar-drawer-popup,\s*\.briar-drawer-backdrop,\s*\.briar-toast \{\s*&:where\(\[data-swiping\]\) \{\s*transition-duration: 0s;\s*\}\s*\}/), (page) =>
  page.run((dragged) => dragged.flatMap(([classes, state]) => (getComputedStyle(part(classes, state)).transitionDuration.split(', ').some((time) => parseFloat(time) > 0) ? [`${classes} ${state}`] : [])), [
    ...withClass('briar-drawer-popup', 'briar-drawer-backdrop', 'briar-toast').map((classes) => [classes, 'data-swiping']),
    ...withClass('briar-slider-thumb', 'briar-slider-indicator', 'briar-slider-track', 'briar-slider-control').map((classes) => [classes, 'data-dragging']),
    ...withClass('briar-scroll-area-thumb', 'briar-number-field-cursor').map((classes) => [classes, '']),
  ]),
);

/* Every time is a number times the token, so it is right everywhere if it is right at a few values. */
holds('--briar-motion multiplies every duration', shared, swap('calc(1600ms * var(--briar-motion))', 'calc(1600ms / max(var(--briar-motion), 0.001))'), (page) =>
  page.run((all, states) => {
    const look = (state: string, motion: number) => {
      host.style.setProperty('--briar-motion', `${motion}`);
      return each(all, state).map((element) => { const style = getComputedStyle(element); return [style.transitionDuration, style.transitionDelay, style.animationDuration].join(', ').split(', ').map(parseFloat); });
    };
    const found = states.flatMap((state) => {
      const normal = look(state, 1);
      return [0, 0.25, 0.5, 2, 3].flatMap((motion) => look(state, motion).flatMap((times, index) => (times.every((time, at) => Math.abs(time - motion * normal[index][at]) < 1e-4) ? [] : [`${all[index]} ${state} at ${motion}: ${times}, from ${normal[index]}`])));
    });
    host.style.removeProperty('--briar-motion');
    return found;
  }, parts, ['', ...LEAVING, ...STATES]),
);

holds('D7 internal motion is off unless it is asked for: nothing slides, and no popup is measured or marked', shared, swap('--briar-internal-motion: 0;', '--briar-internal-motion: 1;'), (page) =>
  page.run(async () => {
    const { Menu, Select } = Briar;
    const found = parseFloat(getComputedStyle(part('briar-tabs-indicator')).transitionDuration) > 0 ? ['the mark under a tab slides'] : [];
    for (const [name, popup] of [
      ['menu', h(Menu.Root, { defaultOpen: true }, h(Menu.Trigger, {}, 'Open'), h(Menu.Portal, {}, h(Menu.Positioner, {}, h(Menu.Popup, {}, h(Menu.Item, {}, 'Cut')))))],
      ['select', h(Select.Root, { defaultOpen: true, items: { a: 'A' } }, h(Select.Trigger), h(Select.Portal, {}, h(Select.Positioner, {}, h(Select.Popup, {}, h(Select.Item, { value: 'a' }, 'A')))))],
    ] as const) {
      await mount(popup);
      const element = document.querySelector<HTMLElement>('.briar-popup')!;
      element.querySelector('.briar-item')!.setAttribute('data-highlighted', '');
      await frame();
      if (element.hasAttribute('data-briar-highlight') || element.style.getPropertyValue('--briar-hl-y')) found.push(`the ${name} is measured`);
    }
    await mount(null);
    return found;
  }),
);

/*
 * The travelling highlight has few states: how it is marked, whether a frame is awaited,
 * which row it was last on, and whether the keys were used last. From each one that can be
 * reached, everything that can happen is tried, until no new state turns up. So this covers
 * every sequence of events, however long.
 */
holds('the travelling highlight does what it says after any sequence of events', shared, { 'packages/briar/src/internal/modality.tsx': swap('if (!last || last === row || !last.isConnected) {', 'if (!last || last === row) {') }, (page) =>
  page.run(async () => {
    type Model = { mark: 'off' | 'place' | 'on'; waits: boolean; on: number | null; gone: string; keys: boolean };
    const real = { frame: requestAnimationFrame, cancel: cancelAnimationFrame, size: ResizeObserver };
    let queue: Array<[number, () => void]> = [];
    let ids = 0;
    let resized = () => {};
    window.requestAnimationFrame = ((run: () => void) => (queue.push([++ids, run]), ids)) as never;
    window.cancelAnimationFrame = (id) => void (queue = queue.filter(([other]) => other !== id));
    window.ResizeObserver = class { constructor(run: () => void) { resized = run; } observe() {} disconnect() {} } as never;

    const landed = (was: Model, row: number): Model => {
      // Only a move from one row that is still there to another one travels.
      const travels = was.on !== null && was.on !== row && !was.gone.includes(`${was.on}`);
      return { ...was, on: row, mark: travels ? was.mark : 'place', waits: travels ? was.waits : true };
    };
    const left = (was: Model): Model => ({ ...was, on: null, mark: 'off' });
    const events: Record<string, [(rows: HTMLElement[], popup: HTMLElement) => void, (was: Model) => Model]> = {
      ...Object.fromEntries([0, 1].map((row) => [`row ${row}`, [
        (rows: HTMLElement[]) => rows.forEach((other, index) => other.toggleAttribute('data-highlighted', index === row)),
        // A row that already has the highlight is not told again.
        (was: Model) => (was.gone.includes(`${row}`) ? left(was) : was.on === row ? was : landed(was, row)),
      ]])),
      'a disabled row': [(rows) => rows.forEach((row, index) => row.toggleAttribute('data-highlighted', index === 2)), left],
      'no row': [(rows) => rows.forEach((row) => row.removeAttribute('data-highlighted')), left],
      // A list that is filtered: the row under the highlight goes, and the next one gets it at once.
      'row 0 goes, row 1 is next': [
        (rows) => { rows[0].remove(); rows.forEach((row, index) => row.toggleAttribute('data-highlighted', index === 1)); },
        (was) => (was.gone && was.on === 1 ? was : landed({ ...was, gone: '0' }, 1)),
      ],
      'a frame passes': [() => { const due = queue; queue = []; due.forEach(([, run]) => run()); }, (was) => ({ ...was, waits: false, mark: was.waits && was.mark === 'place' ? 'on' : was.mark })],
      'the popup is resized': [(_, popup) => { popup.style.width = `${popup.offsetWidth + 7}px`; resized(); }, (was) => (was.on === null ? left(was) : landed(was, was.on))],
      'a key': [() => document.dispatchEvent(new KeyboardEvent('keydown')), (was) => ({ ...was, keys: true })],
      'the pointer moves': [() => document.dispatchEvent(new PointerEvent('pointermove')), (was) => ({ ...was, keys: false })],
    };
    const found: string[] = [];
    const start: Model = { mark: 'off', waits: false, on: null, gone: '', keys: false };
    const reached = new Map([[JSON.stringify(start), { model: start, path: [] as string[] }]]);
    for (const { model, path } of reached.values())
      for (const [name, [, expected]] of Object.entries(events)) {
        host.innerHTML = '<div class="briar-popup" style="position:relative;width:200px;overflow:auto"><div class="briar-item">0</div><div class="briar-item">1</div><div class="briar-item" data-disabled>2</div></div>';
        const popup = host.firstElementChild as HTMLElement;
        const rows = [...popup.children] as HTMLElement[];
        queue = [];
        const stop = follow(popup);
        for (const step of [...path, name]) {
          events[step][0](rows, popup);
          await 0; // The observer of the rows is told.
        }
        const next = expected(model);
        const box = (name: string) => parseFloat(popup.style.getPropertyValue(`--briar-hl-${name}`));
        const row = next.on === null ? null : rows[next.on];
        const seen = [popup.getAttribute('data-briar-highlight'), popup.hasAttribute('data-briar-keyboard'), !row || (box('y') === row.offsetTop && box('x') === row.offsetLeft && box('w') === row.offsetWidth && box('h') === row.offsetHeight)];
        if (`${seen}` !== `${[next.mark, next.keys, true]}`) found.push(`${[...path, name].join(', ')}: ${seen}, not ${next.mark}, ${next.keys}, true`);
        stop();
        if (popup.hasAttribute('data-briar-highlight') || popup.hasAttribute('data-briar-keyboard')) found.push(`${name}: the popup is still marked after it stops`);
        const key = JSON.stringify(next);
        if (!reached.has(key)) reached.set(key, { model: next, path: [...path, name] });
        if (found.length > 3) break;
      }
    Object.assign(window, { requestAnimationFrame: real.frame, cancelAnimationFrame: real.cancel, ResizeObserver: real.size });
    host.innerHTML = '';
    if (reached.size < 12) found.push(`only ${reached.size} states were reached`);
    return found;
  }),
);

/* ── Text can be read ───────────────────────────────────────────────────────── */

const RAISED = 'briar-control briar-raised';
/** Everything that holds text, and what it can be while the text is read. */
const READ: Array<[classes: string, states: string[], inner?: string]> = [
  ...['', 'data-variant="primary"', 'data-variant="danger"', 'data-variant="ghost"'].map((kind): [string, string[]] => [RAISED, ['', 'data-is-hover', 'data-is-active', 'data-pressed', 'data-popup-open data-is-hover', 'data-disabled', 'data-is-focus'].map((state) => `${kind} ${state}`)]),
  ...['', 'data-placeholder'].map((empty): [string, string[], string] => [`${RAISED} briar-select-trigger`, ['', 'data-is-hover', 'data-popup-open', 'data-disabled', 'data-invalid'], `<span class="briar-select-value" ${empty}>Ag</span>`]),
  ['briar-control briar-recessed', ['', 'data-is-focus', 'data-disabled', 'data-invalid']],
  ['briar-tabs-tab', ['', 'data-is-hover', 'data-active', 'data-disabled']],
  ['briar-item', ['', 'data-highlighted', 'data-disabled', 'data-highlighted data-disabled']],
  ['briar-item briar-submenu-trigger', ['data-popup-open']],
  ['briar-combobox-chip', ['', 'data-highlighted', 'data-disabled']],
  ['briar-navigation-menu-link', ['', 'data-is-hover', 'data-active']],
  ['briar-toolbar-link', ['', 'data-is-hover']],
  ...parts.filter((classes) => /label|legend|description|error|title|empty|status|value|avatar$|disclosure|panel|tooltip/.test(classes) && !/select-value/.test(classes)).map((classes): [string, string[]] => [classes, ['']]),
];

/*
 * The relief token can be anything from 0 to 1. At one point of a face, each channel of its
 * colour is a straight line in it, up to where the sheen is capped, and another from there.
 * Luminance is convex in the channels, so along a line it is greatest at an end, which is
 * the worst for a light label. Under a dark one there is no sheen, only shade, and it is
 * least at an end. So three values stand for all of them: 0, the cap, and 1. A browser
 * dithers a gradient by one level, which the pixels have in them and arithmetic has not.
 */
holds('text reaches 4.5:1 on what is really behind it, at every relief, and quiet text 7:1 when more is asked for', shared, swap('var(--_sheen), 0.07)', 'var(--_sheen), 0.1)'), async (page) => {
  const sheen = Number(/--_sheen: (0\.\d+);/.exec(css)![1]);
  const cap = Number(/var\(--_sheen\), ([\d.]+)\)/.exec(css)![1]);
  const cells = ['page', 'float', 'well'].flatMap((surface) => ['sm', 'md', 'lg'].flatMap((size) => READ.flatMap(([classes, states, inner = 'Ag']) => states.map((state) => ({ surface, size, classes, state, inner })))));
  const [wide, high, across] = [64, 40, 24];
  await page.view.resize(wide * across, Math.ceil(cells.length / across) * high);
  const found = new Set<string>();
  for (const media of [['light'], ['dark'], ['contrast', 'light'], ['contrast', 'dark']] as const) {
    await page.media(...media);
    for (const relief of [0, cap / sheen, 1]) {
      const texts = await page.run(
        async (cells, relief, wide, high, across) => {
          host.innerHTML = `<style>[data-part], [data-part] * { -webkit-text-fill-color: transparent; }</style>${cells.map(({ surface, size, classes, state, inner }, index) => `<div data-size="${size}" style="--briar-relief:${relief};position:fixed;left:${(index % across) * wide}px;top:${Math.floor(index / across) * high}px;width:${wide}px;height:${high}px;background:var(--briar-${surface})"><div data-part class="${classes}" ${state} style="min-width:0;width:52px;margin:2px">${inner}</div></div>`).join('')}`;
          await frame();
          const probe = host.appendChild(document.createElement('i'));
          const quiet = ['ink-2', 'ink-3'].map((name) => ((probe.style.color = `var(--briar-${name})`), getComputedStyle(probe).color));
          return [...host.querySelectorAll<HTMLElement>('[data-part]')].map((element) => {
            const text = document.createTreeWalker(element, NodeFilter.SHOW_TEXT).nextNode()!;
            const range = document.createRange();
            range.selectNodeContents(text);
            const { left, top, right, bottom } = range.getBoundingClientRect();
            const { color } = getComputedStyle(text.parentElement!);
            return { left, top, right, bottom, color: color.match(/[\d.]+/g)!.map(Number), quiet: quiet.includes(color) };
          });
        },
        cells,
        relief,
        wide,
        high,
        across,
      );
      const colour = await page.pixels();
      texts.forEach(({ left, top, right, bottom, color: [r, g, b], quiet }, index) => {
        const needs = quiet && media.length > 1 ? 7 : 4.5;
        let least = 21;
        for (let y = Math.ceil(top); y < Math.floor(bottom); y++)
          for (let x = Math.ceil(left); x < Math.floor(right); x += 2) {
            const [red, green, blue] = colour(x, y);
            least = Math.min(least, contrast({ r, g, b, a: 1 }, { r: red, g: green, b: blue, a: 1 }));
          }
        const { surface, size, classes, state } = cells[index];
        if (least < needs) found.add(`${media}: ${classes} ${state} at ${size} on ${surface}, relief ${relief.toFixed(2)}: ${least.toFixed(2)}`);
      });
    }
  }
  await page.run(() => void (host.innerHTML = ''));
  await page.view.resize(1000, 800);
  return [...found];
});

/* ── Every state can be seen ────────────────────────────────────────────────── */

/** Pairs of the same part drawn side by side, and how many pixels tell them apart. */
const apart = async (page: Page, pairs: Array<[classes: string, before: string, after: string]>) => {
  const [step, high, across] = [100, 56, 5];
  const spot = (index: number) => ({ x: 8 + (index % across) * 2 * step, y: 8 + Math.floor(index / across) * high });
  await page.view.resize(across * 2 * step + 8, Math.ceil(pairs.length / across) * high + 16);
  await page.run(
    (all, spots, step) => {
      const at = (x: number, y: number, inside: string) => `<div style="position:fixed;left:${x}px;top:${y}px;width:70px">${inside}</div>`;
      host.innerHTML = `<div style="position:fixed;inset:0;background:var(--briar-page)"></div>${all.map(([classes, ...states], index) => states.map((state, side) => at(spots[index].x + side * step, spots[index].y, html(classes, state))).join('')).join('')}`;
      return frame();
    },
    pairs,
    pairs.map((_, index) => spot(index)),
    step,
  );
  const colour = await page.pixels();
  const counts = pairs.map((_, index) => {
    const { x, y } = spot(index);
    let count = 0;
    for (let down = -4; down < high - 8; down++)
      for (let along = -4; along < step - 8; along++) {
        const other = colour(x + along + step, y + down);
        if (colour(x + along, y + down).some((channel, at) => Math.abs(channel - other[at]) > 12)) count++;
      }
    return count;
  });
  await page.run(() => void (host.innerHTML = ''));
  await page.view.resize(1000, 800);
  return counts;
};

/** What each part can be, and has to show. `on` is a state it keeps the others in. */
const SHOWN: Array<[classes: string, on: string[], states: string[]]> = [
  ['briar-control briar-raised', ['', 'data-variant="primary"', 'data-variant="danger"', 'data-variant="ghost"'], ['is-active', 'pressed', 'popup-open', 'disabled', 'is-focus']],
  ['briar-control briar-recessed', ['', 'data-invalid'], ['disabled', 'is-focus']],
  ['briar-control briar-recessed', [''], ['invalid']],
  ...['checkbox', 'radio', 'switch'].map((name): [string, string[], string[]] => [`briar-recessed briar-${name}`, ['', 'data-checked'], ['disabled', 'invalid', 'is-focus']]),
  ...['checkbox', 'radio', 'switch'].map((name): [string, string[], string[]] => [`briar-recessed briar-${name}`, ['', 'data-disabled'], ['checked']]),
  ['briar-recessed briar-checkbox', ['', 'data-disabled'], ['indeterminate']],
  ['briar-item', ['', 'data-disabled'], ['highlighted']],
  ['briar-item', [''], ['disabled']],
  ['briar-item briar-submenu-trigger', [''], ['popup-open']],
  ['briar-tabs-tab', [''], ['disabled', 'is-focus']],
  ['briar-disclosure', [''], ['disabled', 'is-focus']],
  ['briar-input-action briar-combobox-trigger', [''], ['popup-open', 'disabled', 'is-focus']],
  ['briar-input-action briar-combobox-clear', [''], ['disabled', 'is-focus']],
  ['briar-toolbar-link', [''], ['is-focus']],
  ['briar-navigation-menu-link', [''], ['active', 'is-focus']],
  ['briar-combobox-chip', [''], ['highlighted', 'is-focus', 'disabled']],
  ['briar-slider-thumb', [''], ['disabled']],
  ['briar-slider-indicator', ['style="height:4px"'], ['disabled']],
  ['briar-tabs-panel', [''], ['is-focus']],
  ['briar-scroll-area-viewport', [''], ['is-focus']],
];

holds('every state shows, in light, in dark, with more contrast and in forced colours', shared, swap(/\.briar-slider-indicator \{\s*&:where\(\[data-disabled\]\) \{\s*color: Canvas;/, '.briar-slider-indicator {\n      &:where([data-gone]) {\n        color: Canvas;'), async (page) => {
  const pairs = SHOWN.flatMap(([classes, on, states]) => on.flatMap((kept) => states.map((state): [string, string, string] => [classes, kept, `${kept} data-${state}`])));
  const found: string[] = [];
  for (const media of ['light', 'dark', 'contrast', 'forced'] as const) {
    await page.media(media);
    const counts = await apart(page, pairs);
    found.push(...pairs.flatMap(([classes, kept, state], index) => (counts[index] >= 12 ? [] : [`${media}: ${classes} ${state} looks like ${kept || 'rest'}`])));
  }
  return found;
});

/* Pressed for real, through every demo at once, until it comes round to where it began. */
holds('every stop of the Tab key wears a ring', shared, cut(/  \.briar-disclosure,(?=\s*\.briar-scroll-area-viewport,\s*\.briar-toolbar-link)/), async (page) => {
  await page.run(async () => {
    await mount(everything());
    // Tab goes on from here, wherever the last test left the focus.
    host.tabIndex = -1;
    host.focus();
  });
  const found: string[] = [];
  const seen: string[] = [];
  for (;;) {
    await page.view.press('Tab');
    const stop = await page.run(() => {
      const at = document.activeElement as HTMLElement;
      if (!at || at === document.body) return null;
      // A field wears the ring of the well it is in, and a slider's thumb that of its input.
      const ringed = [at, at.parentElement!].some((element) => parseFloat(getComputedStyle(element).outlineWidth) >= 2 && getComputedStyle(element).outlineStyle === 'solid');
      const stops = ((window as any).stops ??= new Map<Element, number>());
      if (!stops.has(at)) stops.set(at, stops.size);
      return { id: `${stops.get(at)}`, name: `${at.closest('section')?.id}: ${at.className || at.tagName}`, ringed };
    });
    if (!stop || seen.includes(stop.id)) break;
    seen.push(stop.id);
    if (!stop.ringed) found.push(stop.name);
  }
  await page.run(() => ((window as any).stops = undefined, host.removeAttribute('tabindex'), mount(null)));
  return seen.length < 40 ? [...found, `only ${seen.length} stops`] : found;
});

/* The parts above are shown their state. Here Base UI has to pass it on, and not every part is told. */
holds('every kind of field shows that it is disabled, and that it is wrong', shared, cut(/, :has\(> \.briar-input:disabled\)/g), async (page) => {
  const found: string[] = [];
  const [wide, high] = [270, 56];
  await page.view.resize(3 * wide, 14 * high);
  for (const media of ['light', 'dark', 'contrast', 'forced'] as const) {
    await page.media(media);
    const fields = await page.run(
      async (wide, high) => {
        const { Autocomplete, Checkbox, Combobox, Field, Input, NumberField, OTPField, Radio, RadioGroup, Select, Slider, Switch } = Briar;
        const items = ['Pear', 'Plum'];
        const fields: Record<string, () => unknown> = {
          'an input': () => h(Input, { defaultValue: 'Ann' }),
          'a control': () => h(Field.Control, { defaultValue: 'Ann' }),
          'an autocomplete': () => h(Autocomplete.Root, { items }, h(Autocomplete.InputGroup, {}, h(Autocomplete.Input), h(Autocomplete.Trigger))),
          'a combobox': () => h(Combobox.Root, { items, defaultValue: 'Pear' }, h(Combobox.InputGroup, {}, h(Combobox.Input), h(Combobox.Trigger))),
          chips: () => h(Combobox.Root, { items, multiple: true, defaultValue: ['Pear'] }, h(Combobox.Chips, {}, h(Combobox.Chip, {}, 'Pear', h(Combobox.ChipRemove)), h(Combobox.Input))),
          'a checkbox': () => h(Checkbox.Root, {}, h(Checkbox.Indicator)),
          'a checked box': () => h(Checkbox.Root, { defaultChecked: true }, h(Checkbox.Indicator)),
          radios: () => h(RadioGroup, { defaultValue: 1 }, [1, 2].map((value) => h(Radio.Root, { key: value, value }, h(Radio.Indicator)))),
          'a switch': () => h(Switch.Root, {}, h(Switch.Thumb)),
          'a switch that is on': () => h(Switch.Root, { defaultChecked: true }, h(Switch.Thumb)),
          'a select': () => h(Select.Root, { items: { a: 'Pear' }, defaultValue: 'a' }, h(Select.Trigger, {}, h(Select.Value), h(Select.Icon))),
          'a number': () => h(NumberField.Root, { defaultValue: 4 }, h(NumberField.Group, {}, h(NumberField.Decrement), h(NumberField.Input), h(NumberField.Increment))),
          'a code': () => h(OTPField.Root, { length: 3 }, [0, 1, 2].map((key) => h(OTPField.Input, { key }))),
          'a slider': () => h(Slider.Root, { defaultValue: 40 }, h(Slider.Control, {}, h(Slider.Track, {}, h(Slider.Indicator), h(Slider.Thumb)))),
        };
        const states = [{}, { disabled: true }, { invalid: true }];
        await mount(Object.entries(fields).map(([name, field], row) => states.map((state, column) => h('div', { key: name + column, style: { position: 'fixed', left: 10 + column * wide, top: 10 + row * high, width: wide - 30 } }, h(Field.Root, state, field())))));
        // The well or face itself: what is in it may change without it. Its edge, or the row inside that.
        const edges = [...host.children].filter((_, index) => index % states.length === 0).map((field) => field.querySelector('.briar-recessed, .briar-select-trigger')!.getBoundingClientRect());
        return Object.keys(fields).map((name, row) => ({ name, y: Math.round(edges[row].top), from: Math.ceil(edges[row].left + edges[row].width / 4), to: Math.floor(edges[row].right - edges[row].width / 4) }));
      },
      wide,
      high,
    );
    const colour = await page.pixels();
    for (const { name, y, from, to } of fields)
      ['disabled', 'wrong'].forEach((state, at) => {
        const apart = [y, y + 1].map((row) => {
          let count = 0;
          for (let x = from; x < to; x++) {
            const other = colour(x + (at + 1) * wide, row);
            if (colour(x, row).some((channel, index) => Math.abs(channel - other[index]) > 4)) count++;
          }
          return count;
        });
        // A dashed edge differs from a whole one only in its gaps.
        if (Math.max(...apart) < (to - from) / 5) found.push(`${media}: ${name} that is ${state} looks as it does at rest`);
      });
  }
  await page.run(() => mount(null));
  await page.view.resize(1000, 800);
  return found;
});
