/**
 * Every bug the library has had, as something that has to hold for every part, size, scheme
 * or value it could have touched. Each test puts its bug back and has to notice. H numbers
 * are entries in design/06-decisions.md.
 */
import { measure } from '../scripts/lib/contrast';
import { holds, usePage, type Page } from './page';
import { css, holdsInText, parts, read, withClass } from './sheet';

// What the page offers to the functions that run in it.
declare const host: HTMLElement;
declare const html: (classes: string, attributes?: string) => string;
declare const part: (classes: string, attributes?: string, around?: string) => HTMLElement;
declare const mount: (node: unknown) => Promise<void>;
declare const frame: () => Promise<void>;
declare const h: any;
declare const Briar: any;
declare const everything: () => unknown;

const shared = usePage();
const cut = (text: string | RegExp) => (source: string) => source.replace(text, '');
const swap = (from: string | RegExp, to: string) => (source: string) => source.replace(from, to);

/** Runs a check in each scheme and says which one a case came from. */
const inBoth = (check: (page: Page) => Promise<string[]>) => async (page: Page) => {
  const found: string[] = [];
  for (const scheme of ['light', 'dark'] as const) {
    await page.media(scheme);
    found.push(...(await check(page)).map((text) => `${scheme}: ${text}`));
  }
  return found;
};

/* ── Focus ──────────────────────────────────────────────────────────────────── */

holds(
  'H21 the gap inside a ring is the colour of the surface the control is on',
  shared,
  cut('--briar-focus-gap: var(--briar-float);'),
  inBoth((page) =>
    page.run(
      (surfaces, controls) =>
        surfaces.flatMap((surface) =>
          controls.flatMap((control) => {
            const element = part(control, 'data-is-focus', `<div class="${surface}">@</div>`);
            const colour = getComputedStyle(element.parentElement!).backgroundColor;
            return getComputedStyle(element).boxShadow.includes(`${colour} 0px 0px 0px 2px`) ? [] : [`${control} in ${surface}`];
          }),
        ),
      withClass('briar-floating'),
      ['briar-control briar-raised', 'briar-control briar-recessed', ...withClass('briar-checkbox', 'briar-radio', 'briar-switch')],
    ),
  ),
);

holds(
  'H33 at rest nothing wears a ring, in forced colours either',
  shared,
  swap('outline: 0 solid var(--briar-focus, var(--briar-accent));', 'outline: 2px solid transparent;'),
  async (page) => {
    await page.media('forced');
    return page.run(
      (all) =>
        all.filter((classes) => {
          const style = getComputedStyle(part(classes));
          return style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0;
        }),
      parts.filter((classes) => classes !== 'briar-avatar'), // Its hairline is an outline on purpose.
    );
  },
);

const RINGED = ['control', 'checkbox', 'radio', 'switch', 'tabs-tab', 'tabs-panel', 'disclosure', 'scroll-area-viewport']
  .concat(['toolbar-link', 'input-action', 'preview-card-trigger', 'navigation-menu-link', 'toast'])
  .map((name) => `briar-${name}`);

holds(
  'H33 no rule about a part at rest takes its ring away',
  shared,
  swap('.briar-switch {\n    --_box: 1.125rem;', '.briar-switch {\n    outline: 0 solid transparent;\n    --_box: 1.125rem;'),
  (page) =>
    page.run(
      (all) => all.filter((classes) => getComputedStyle(part(classes, 'data-is-focus')).outlineWidth !== '2px'),
      withClass(...RINGED),
    ),
);

holds(
  'a toast shows that it holds the keyboard',
  shared,
  cut('outline: var(--briar-focus-width) solid var(--briar-focus, var(--briar-accent));'),
  (page) =>
    page.run(async () => {
      const { Toast } = Briar;
      const toasts = Toast.createToastManager();
      const List = () => Toast.useToastManager().toasts.map((toast: any) => h(Toast.Root, { key: toast.id, toast }, h(Toast.Title)));
      await mount(h(Toast.Provider, { toastManager: toasts }, h(Toast.Viewport, {}, h(List))));
      toasts.add({ title: 'Saved' });
      await frame();
      await frame();
      const toast = document.querySelector<HTMLElement>('.briar-toast')!;
      toast.focus();
      if (document.activeElement !== toast) return ['a toast cannot be focused'];
      toast.setAttribute('data-is-focus', ''); // Whether a script's focus is one to show is the browser's to say.
      return parseFloat(getComputedStyle(toast).outlineWidth) >= 2 ? [] : ['a focused toast has no ring'];
    }),
);

holds(
  'H43 a button does not sink because its tooltip is showing, and does while the menu it opens is',
  shared,
  swap(/\[data-popup-open\]:not\(\.briar-tooltip-trigger\), \.briar-tooltip-trigger\[aria-expanded='true'\]/g, '[data-popup-open]'),
  (page) =>
    page.run(async () => {
      const { Menu, Tooltip } = Briar;
      const tip = (trigger: object, open: boolean) => h(Tooltip.Root, { open }, h(Tooltip.Trigger, trigger, 'Share'), h(Tooltip.Portal, {}, h(Tooltip.Positioner, {}, h(Tooltip.Popup, {}, 'Share'))));
      const found: string[] = [];
      for (const variant of ['default', 'ghost', 'primary']) {
        const sunk = async (node: unknown) => {
          await mount(node);
          const trigger = host.querySelector('.briar-tooltip-trigger')!;
          if (!trigger.hasAttribute('data-popup-open')) return null;
          const { translate, backgroundColor, backgroundImage } = getComputedStyle(trigger);
          return `${translate} ${backgroundColor} ${backgroundImage}`;
        };
        await mount(tip({ 'data-variant': variant }, false));
        const { translate, backgroundColor, backgroundImage } = getComputedStyle(host.querySelector('.briar-tooltip-trigger')!);
        const rest = `${translate} ${backgroundColor} ${backgroundImage}`;
        if ((await sunk(tip({ 'data-variant': variant }, true))) !== rest) found.push(`${variant}: sinks for a tooltip`);
        const menu = await sunk(h(Menu.Root, { open: true }, tip({ render: h(Menu.Trigger, { 'data-variant': variant }) }, false), h(Menu.Portal, {}, h(Menu.Positioner, {}, h(Menu.Popup, {}, h(Menu.Item, {}, 'Copy link'))))));
        if (menu === null || menu === rest) found.push(`${variant}: does not sink for a menu`);
      }
      await mount(null);
      return found;
    }),
);

/* ── Tokens ─────────────────────────────────────────────────────────────────── */

holds(
  'H31 a token set around a part does what it does on the root',
  shared,
  swap(":root,\n  [class*='briar-'] {", ':root {'),
  (page) =>
    page.run((all) => {
      const knobs = {
        '--briar-relief': ['0', '0.55', '1'],
        '--briar-radius': ['0px', '3px', '11px'],
        '--briar-concentric': ['0', '0.5'],
        '--briar-accent': ['#7a1f5c'],
        '--briar-motion': ['0', '2.5'],
        '--briar-internal-motion': ['1'],
        '--briar-inset': ['1rem'],
        '--briar-popup-pad': ['0.5rem'],
        '--briar-page': ['#c0ffee'],
      };
      const looks = 'borderTopLeftRadius boxShadow backgroundImage backgroundColor transitionDuration animationDuration paddingLeft paddingTop height borderBottomColor outlineColor'.split(' ') as Array<'height'>;
      host.innerHTML = all.map((classes) => `<div class="${classes}" data-is-focus></div>`).join('');
      const look = () => [...host.children].map((element) => { const style = getComputedStyle(element); return looks.map((name) => style[name]).join(' | '); });
      const found: string[] = [];
      for (const [knob, values] of Object.entries(knobs)) {
        for (const value of values) {
          document.documentElement.style.setProperty(knob, value);
          const onRoot = look();
          document.documentElement.style.removeProperty(knob);
          host.style.setProperty(knob, value);
          look().forEach((seen, index) => seen !== onRoot[index] && found.push(`${all[index]}, ${knob}: ${value}`));
          host.style.removeProperty(knob);
        }
      }
      return found;
    }, parts),
);

/* ── Layout that jumped ─────────────────────────────────────────────────────── */

holds(
  'H24 changing tabs is never taller than the taller of the two panels',
  shared,
  cut(/\.briar-tabs-panel:where\(\[data-ending-style\]\) \{\s*display: none;\s*\}/),
  (page) =>
    page.run(async () => {
      const { Tabs } = Briar;
      const heights = [20, 90, 45, 140];
      await mount(
        h(Tabs.Root, { defaultValue: 0 },
          h(Tabs.List, {}, heights.map((_, index) => h(Tabs.Tab, { key: index, value: index }, `Tab ${index}`))),
          heights.map((height, index) => h(Tabs.Panel, { key: index, value: index }, h('div', { style: { height } })))),
      );
      const tabs = [...host.querySelectorAll<HTMLElement>('[role=tab]')];
      const list = host.querySelector<HTMLElement>('[role=tablist]')!.offsetHeight;
      const found: string[] = [];
      for (const from of heights.keys()) {
        for (const to of heights.keys()) {
          tabs[from].click();
          await new Promise((done) => setTimeout(done, 20));
          tabs[to].click();
          await 0;
          const most = list + Math.max(heights[from], heights[to]);
          const seen = (host.firstElementChild as HTMLElement).offsetHeight;
          if (seen > most) found.push(`tab ${from} to ${to}: ${seen}px, at most ${most} wanted`);
        }
      }
      return found;
    }),
);

holds(
  'H42 a slider’s reading stays on one line at any width',
  shared,
  swap('.briar-item,\n  .briar-slider-value,\n  .briar-toolbar-link', '.briar-item,\n  .briar-toolbar-link'),
  (page) =>
    page.run(() => {
      const found: string[] = [];
      for (const text of ['0.0 EV', '+1.5 EV', '1 000 000 kr', '50 % of 100 %']) {
        for (let width = 60; width <= 320; width += 4) {
          host.innerHTML = `<div class="briar-slider" style="inline-size:${width}px"><div class="briar-field-label">Exposure compensation</div><div class="briar-slider-value">${text}</div></div>`;
          const value = host.querySelector<HTMLElement>('.briar-slider-value')!;
          if (value.offsetHeight > 16) found.push(`“${text}” at ${width}px is ${value.offsetHeight}px tall`);
        }
      }
      return found;
    }),
);

holds(
  'a control that holds only an icon lines up with text in a baseline row',
  shared,
  cut(/&::before \{\s*content: '\\200b';[^}]*\}/),
  (page) =>
    page.run(() => {
      const found: string[] = [];
      for (const size of ['sm', 'md', 'lg'])
        for (const beside of ['sm', 'md', 'lg']) {
          host.innerHTML = `<div style="display:flex;align-items:baseline"><button class="briar-control briar-raised" data-size="${size}" data-icon-only><svg class="briar-icon"></svg></button><button class="briar-control briar-raised" data-size="${size}">Text</button><button class="briar-control briar-raised" data-size="${beside}">Text</button></div>`;
          const [icon, text] = [...host.firstElementChild!.children].map((child) => child.getBoundingClientRect().top);
          if (Math.abs(icon - text) > 0.01) found.push(`${size} beside ${beside}: ${icon - text}px off`);
        }
      return found;
    }),
);

holds(
  'a closed panel reaches zero height, whatever it holds',
  shared,
  swap(/&::after \{\s*content: '';\s*display: block;\s*block-size: 0\.75rem;\s*\}/, 'padding-block-end: 0.75rem;'),
  (page) =>
    page.run(
      (panels) =>
        panels.flatMap((classes) =>
          ['data-starting-style', 'data-ending-style'].flatMap((state) => {
            const panel = part(classes, `${state} style="--accordion-panel-height:90px;--collapsible-panel-height:90px"`);
            panel.innerHTML = '<p>Text</p>';
            return panel.offsetHeight ? [`${classes} ${state}: ${panel.offsetHeight}px`] : [];
          }),
        ),
      withClass('briar-disclosure-panel'),
    ),
);

/* ── Drawing ────────────────────────────────────────────────────────────────── */

/*
 * Two backgrounds are enough to know all of them. A pixel drawn over a background b shows
 * a·f + (1 − a)·b. If that is the same for black and for white, then a = 1, and it is the
 * same for every background.
 */
holds(
  'H32 nothing behind a floating surface shows through it or its edge',
  shared,
  swap('background-color: var(--briar-float);\n    border: 1px solid', 'background-color: var(--briar-float);\n    background-clip: padding-box;\n    border: 1px solid'),
  inBoth(async (page) => {
    const surfaces = withClass('briar-floating');
    const place = (index: number) => ({ x: 20 + (index % 5) * 180, y: 20 + Math.floor(index / 5) * 120 });
    const shots = [];
    for (const behind of ['black', 'white']) {
      await page.run(
        (all, places, colour) => {
          const quiet = ['popup', 'dialog', 'tooltip'].map((name) => `--briar-shadow-${name}:0 0 transparent`).join(';');
          host.innerHTML = `<div style="position:fixed;inset:0;background:${colour}"></div>${all.map((classes, index) => `<div class="${classes}" style="position:fixed;inset:${places[index].y}px auto auto ${places[index].x}px;width:140px;height:80px;margin:0;padding:0;max-width:none;max-height:none;translate:none;${quiet};transition:none"></div>`).join('')}`;
          return frame();
        },
        surfaces,
        surfaces.map((_, index) => place(index)),
        behind,
      );
      shots.push(await page.pixels());
    }
    await page.run(() => void (host.innerHTML = ''));
    return surfaces.filter((_, index) => {
      const { x, y } = place(index);
      const along = Array.from({ length: 40 }, (_, step) => 20 + step);
      const edge = along.flatMap((step) => [[x + step + 30, y], [x + step + 30, y + 79], [x, y + step], [x + 139, y + step], [x + step + 30, y + 40]]);
      // An edge drawn round the outside is laid over what is behind as well.
      const outside = along.flatMap((step) => [[x + step + 30, y - 1], [x - 1, y + step]]);
      return (
        edge.some(([across, down]) => `${shots[0](across, down)}` !== `${shots[1](across, down)}`) ||
        outside.some(([across, down]) => [0, 255].some((behind, shot) => shots[shot](across, down).some((channel) => channel !== behind)))
      );
    });
  }),
);

holds(
  'H35 a pressed face can be told from one at rest, at every relief',
  shared,
  swap('--briar-press: light-dark(rgb(0 0 0 / 0.07), rgb(0 0 0 / 0.4));', '--briar-press: rgb(0 0 0 / 0.07);'),
  inBoth(async (page) => {
    const cases = ['', 'data-variant="primary"', 'data-variant="danger"', 'data-variant="ghost"'].flatMap((variant) =>
      [0, 0.1, 0.2, 0.35, 0.5, 0.75, 1].map((relief) => ({ variant, relief })),
    );
    const at = (index: number) => ({ x: 20 + (index % 7) * 130, y: 20 + Math.floor(index / 7) * 50 });
    await page.run(
      (all, places) => {
        host.innerHTML = `<div style="position:fixed;inset:0;background:var(--briar-page)"></div>${all.map(({ variant, relief }, index) => ['', 'data-pressed'].map((state, down) => `<div style="--briar-relief:${relief};position:fixed;left:${places[index].x + down * 60}px;top:${places[index].y}px"><div class="briar-control briar-raised" style="inline-size:50px;translate:none" ${variant} ${state}></div></div>`).join('')).join('')}`;
        return frame();
      },
      cases,
      cases.map((_, index) => at(index)),
    );
    const pixel = await page.pixels();
    await page.run(() => void (host.innerHTML = ''));
    const light = (colour: number[]) => {
      const [r, g, b] = colour.map((channel) => ((share) => (share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4))(channel / 255));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05;
    };
    return cases.flatMap(({ variant, relief }, index) => {
      const { x, y } = at(index);
      // The largest difference anywhere down the face: at high relief a resting face is shaded too.
      const ratio = Math.max(
        ...Array.from({ length: 22 }, (_, row) => {
          const [rest, down] = [pixel(x + 25, y + 3 + row), pixel(x + 85, y + 3 + row)].map(light);
          return Math.max(rest, down) / Math.min(rest, down);
        }),
      );
      return ratio >= 1.1 ? [] : [`${variant || 'default'} at relief ${relief}: ${ratio.toFixed(3)}:1`];
    });
  }),
);

holds(
  'H41 an icon is 16px in every band, in every part',
  shared,
  swap(/(\[data-size='sm'\] \{[^}]*--briar-icon: )1rem/, '$10.875rem'),
  (page) =>
    page.run(
      (all) =>
        ['sm', 'md', 'lg'].flatMap((size) =>
          all.flatMap((classes) => {
            const icon = part(classes, '', `<div data-size="${size}">@</div>`).querySelector('.briar-icon');
            const { inlineSize, blockSize } = icon ? getComputedStyle(icon) : { inlineSize: '16px', blockSize: '16px' };
            return inlineSize === '16px' && blockSize === '16px' ? [] : [`${classes} at ${size}: ${inlineSize} by ${blockSize}`];
          }),
        ),
      // The marks inside a 16px box and a chip are drawn at 12px on purpose.
      parts.filter((classes) => !/checkbox-indicator|chip-remove/.test(classes)),
    ),
);

holdsInText(
  'H19 every shape of an icon is drawn with its one stroke, dots too',
  read('packages/briar/src/icons/index.tsx'),
  swap('<path d="M8 4.85h0.01" />', '<circle cx="8" cy="4.85" r="0.55" fill="currentColor" stroke="none" />'),
  (text) => Array.from(text.matchAll(/<(?!svg)\w+[^>]* (?:fill|stroke|strokeWidth)=[^>]*>/g), ([shape]) => shape),
);

type Pair = [what: string, classes: string, one: string, other: string];

/** The pairs of states nobody could tell apart: drawn side by side, they give the same pixels. */
const alike = async (page: Page, pairs: Pair[]) => {
  const [wide, high] = [80, 48];
  const place = (index: number) => ({ x: 8 + (index % 6) * 2 * wide, y: 8 + Math.floor(index / 6) * high });
  await page.run(
    (all, places, step) => {
      host.innerHTML = `<div style="position:fixed;inset:0;background:var(--briar-page)"></div>${all.map(([, classes, one, other], index) => [one, other].map((state, side) => `<div style="position:fixed;left:${places[index].x + side * step}px;top:${places[index].y}px;width:60px">${html(classes, state)}</div>`).join('')).join('')}`;
      return frame();
    },
    pairs,
    pairs.map((_, index) => place(index)),
    wide,
  );
  const pixel = await page.pixels();
  await page.run(() => void (host.innerHTML = ''));
  return pairs.flatMap(([what], index) => {
    const { x, y } = place(index);
    let seen = 0;
    for (let down = -4; down < high - 8; down++)
      for (let across = -4; across < wide - 8; across++) {
        const [one, other] = [pixel(x + across, y + down), pixel(x + across + wide, y + down)];
        if (one.some((channel, at) => Math.abs(channel - other[at]) > 40)) seen++;
      }
    return seen >= 12 ? [] : [`${what}: ${seen} pixels differ`];
  });
};

holds(
  'H34 in forced colours, what is chosen can be told from what is not',
  shared,
  cut(/\/\* On, open, checked, and the one default action[\s\S]*?forced-color-adjust: none;\s*\}/),
  async (page) => {
    await page.media('forced');
    return alike(page, [
      ['the default action', 'briar-control briar-raised', '', 'data-variant="primary"'],
      ['a pressed toggle', 'briar-control briar-raised', '', 'data-pressed'],
      ['an open trigger', 'briar-control briar-raised', '', 'data-popup-open'],
      ...['checkbox', 'radio', 'switch'].map((name): Pair => [`a checked ${name}`, `briar-recessed briar-${name}`, '', 'data-checked']),
      ['a mixed checkbox', 'briar-recessed briar-checkbox', '', 'data-indeterminate'],
      ['a highlighted row', 'briar-item', '', 'data-highlighted'],
    ]);
  },
);

holds(
  'in forced colours, disabled, invalid, open and empty can be seen too',
  shared,
  (sheet) => sheet.replace(/&:where\(:disabled, \[data-disabled\]\) \{\s*color: GrayText;\s*\}/, '').replace('border-style: dashed;', ''),
  async (page) => {
    await page.media('forced');
    const disabled = ['briar-item', 'briar-tabs-tab', 'briar-disclosure', 'briar-input-action', 'briar-control briar-raised', 'briar-control briar-recessed'];
    const invalid = ['briar-control briar-recessed', 'briar-recessed briar-checkbox', 'briar-recessed briar-radio', 'briar-recessed briar-switch'];
    return alike(page, [
      ...disabled.map((classes): Pair => [`disabled ${classes}`, classes, '', 'data-disabled']),
      ...invalid.map((classes): Pair => [`invalid ${classes}`, classes, '', 'data-invalid']),
      ...invalid.slice(1).map((classes): Pair => [`invalid and checked ${classes}`, classes, 'data-checked', 'data-checked data-invalid']),
      ['an open submenu’s row', 'briar-item briar-submenu-trigger', '', 'data-popup-open'],
      ['an open list’s button', 'briar-input-action briar-combobox-trigger', '', 'data-popup-open'],
      ['a select with nothing chosen', 'briar-select-value', '', 'data-placeholder'],
      ['a focused list’s button, and an open one', 'briar-input-action briar-combobox-trigger', 'data-is-focus', 'data-popup-open'],
    ]);
  },
);

holds(
  'in forced colours, the mark in an open trigger takes the trigger’s colour',
  shared,
  cut(/\.briar-select-icon,\s*\.briar-navigation-menu-icon,\s*(?=\.briar-disclosure-chevron,\s*\.briar-submenu-chevron \{\s*color: inherit)/),
  async (page) => {
    await page.media('forced');
    return page.run(
      (all) =>
        all.flatMap(([mark, trigger]) => {
          const icon = part(mark, '', `<button class="${trigger}" data-popup-open>@</button>`);
          const [own, around] = [icon, icon.parentElement!].map((element) => getComputedStyle(element).color);
          return own === around ? [] : [`${mark}: ${own} in ${around}`];
        }),
      [
        ['briar-select-icon', withClass('briar-select-trigger')[0]],
        ['briar-navigation-menu-icon', withClass('briar-navigation-menu-trigger')[0]],
        ['briar-submenu-chevron', withClass('briar-submenu-trigger')[0]],
      ],
    );
  },
);

holds(
  'an open list presses the button that opened it, and not the one that clears it',
  shared,
  swap(/\.briar-combobox-trigger(\[data-popup-open\])/g, '$1'),
  async (page) => {
    const found: string[] = [];
    for (const media of ['light', 'forced'] as const) {
      await page.media(media);
      found.push(...(await page.run((clears) => {
        const face = (classes: string, state: string) => {
          const { color, backgroundColor } = getComputedStyle(part(classes, state));
          return `${color} on ${backgroundColor}`;
        };
        return clears.filter((classes) => face(classes, 'data-popup-open') !== face(classes, ''));
      }, withClass('briar-combobox-clear'))).map((classes) => `${media}: ${classes}`));
    }
    return found;
  },
);

holds(
  'an invalid box looks invalid, checked or not',
  shared,
  cut(/&:where\(\[data-invalid\], \[aria-invalid='true'\]\) \{\s*--_fill: var\(--briar-danger\);[^}]*\}/),
  inBoth((page) =>
    alike(
      page,
      ['checkbox', 'radio', 'switch'].flatMap((name) =>
        ['', 'data-checked', 'data-indeterminate'].map((state): Pair => [
          `${name} ${state}`, `briar-recessed briar-${name}`, state, `${state} data-invalid`,
        ]),
      ),
    ),
  ),
);

holds(
  'a disabled row under the highlight keeps a label that can be read',
  shared,
  swap('.briar-item:where([data-highlighted]:not([data-disabled]))', '.briar-item:where([data-highlighted])'),
  inBoth((page) =>
    page.run(
      (rows) =>
        rows.filter((classes) => {
          const style = getComputedStyle(part(classes, 'data-highlighted data-disabled', '<div class="briar-floating">@</div>'));
          return style.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(style.outlineWidth) < 1;
        }),
      withClass('briar-item'),
    ),
  ),
);

holds(
  'a tab, a row and a heading in a disabled fieldset look disabled',
  shared,
  swap(".briar-item,\n  .briar-tabs-tab,\n  .briar-disclosure,\n  .briar-input-action {\n    &:where(:disabled, [data-disabled])", ".briar-item,\n  .briar-tabs-tab,\n  .briar-disclosure,\n  .briar-input-action {\n    &:where([data-disabled])"),
  (page) =>
    page.run(
      (all) => all.filter((classes) => getComputedStyle(part(classes, 'data-is-disabled')).color !== getComputedStyle(part(classes, 'data-disabled')).color),
      withClass('briar-item', 'briar-tabs-tab', 'briar-disclosure', 'briar-input-action', 'briar-control'),
    ),
);

holds(
  'what stands inside a well nests in its corner in every band',
  shared,
  swap(/block-size: calc\(var\(--briar-h\) - 4px\);/, 'block-size: 1.5rem;'),
  (page) =>
    page.run(() => {
      const found: string[] = [];
      for (const size of ['sm', 'md', 'lg']) {
        host.innerHTML = `<div data-size="${size}"><div class="briar-control briar-recessed briar-input-group"><input class="briar-control briar-recessed briar-input"><button class="briar-input-action"></button></div>
          <div class="briar-control briar-recessed briar-input-group briar-combobox-chips"><div class="briar-combobox-chip">x<button class="briar-combobox-chip-remove"></button></div></div></div>`;
        const radius = (element: Element) => parseFloat(getComputedStyle(element).borderTopLeftRadius);
        for (const [inner, outer] of [['.briar-input-action', '.briar-input-group'], ['.briar-combobox-chip', '.briar-combobox-chips'], ['.briar-combobox-chip-remove', '.briar-combobox-chip']]) {
          const [child, well] = [host.querySelector(inner)!, host.querySelector(outer)!];
          const gap = child.getBoundingClientRect().top - well.getBoundingClientRect().top;
          const wanted = Math.max(0, radius(well) - gap);
          if (radius(child) !== wanted) found.push(`${inner} at ${size}: ${radius(child)}px, ${wanted} is concentric`);
        }
      }
      return found;
    }),
);

/* ── Motion ─────────────────────────────────────────────────────────────────── */

const STATES = ['', 'data-starting-style', 'data-ending-style', 'data-checked', 'data-pressed', 'data-swiping', 'data-panel-open', 'data-indeterminate', 'data-highlighted', 'data-popup-open'];

holds(
  'under reduced motion nothing travels, turns or changes size over time',
  shared,
  swap('calc(var(--briar-dur-state) * var(--briar-travel))', 'var(--briar-dur-state)'),
  async (page) => {
    await page.media('reduced');
    return page.run(
      (all, states) =>
        all.flatMap((classes) => {
          const looks = states.map((state) => {
            const style = getComputedStyle(part(classes, state));
            const times = style.transitionDuration.split(', ');
            const eased = style.transitionProperty.split(', ').filter((name, index) => parseFloat(times[index % times.length]) > 0 && !/^(opacity|color|background-color|visibility|display|overlay)$/.test(name));
            // `none` is a translate of 0px and a scale of 1.
            const at = (name: string) => getComputedStyle(part(classes, state)).getPropertyValue(name).replace('none', name === 'scale' ? '1' : '0px').replace(/^0px( 0px)+$/, '0px');
            return { state, eased, at, values: Object.fromEntries(eased.map((name) => [name, at(name)])), runs: style.animationName };
          });
          // A transition on something that never changes moves nothing.
          return looks.flatMap(({ state, eased, values, runs }) => [
            ...eased.filter((name) => looks.some((other) => other.at(name) !== values[name])).map((name) => `${classes} ${state}: ${name}`),
            ...(/cross/.test(runs) ? [`${classes} ${state}: ${runs}`] : []),
          ]);
        }),
      parts,
      // What the finger, the other toasts and the value change, as well as the states.
      [...STATES, 'style="--toast-offset-y:50px;--toast-index:1;--drawer-swipe-movement-y:40px;--active-tab-left:30px;--active-tab-width:50px;width:40%"'],
    );
  },
);

holds(
  'at motion 0 nothing moves, whatever the reader has asked for',
  shared,
  swap('briar-progress-pulse calc(2s * var(--briar-motion)) linear var(--_times)', 'briar-progress-pulse 2s linear infinite'),
  async (page) => {
    const found: string[] = [];
    for (const media of ['light', 'reduced'] as const) {
      await page.media(media);
      found.push(
        ...(await page.run(
          (all, states) => {
            host.style.setProperty('--briar-motion', '0');
            const moving = all.flatMap((classes) =>
              states.flatMap((state) => {
                const element = part(classes, state);
                const style = getComputedStyle(element);
                const eased = [...style.transitionDuration.split(', '), ...style.transitionDelay.split(', ')].some((time) => parseFloat(time) !== 0);
                return eased || element.getAnimations().length ? [`${classes} ${state}`] : [];
              }),
            );
            host.style.removeProperty('--briar-motion');
            return moving;
          },
          parts,
          STATES,
        )),
      );
    }
    return found;
  },
);

/* ── Touch ──────────────────────────────────────────────────────────────────── */

const CONTROLS =
  'button, a[href], input:not([aria-hidden=true]), [role=checkbox], [role=radio], [role=switch], [role=menuitem], [role=option], [role=tab]';

/** Every control on a page, with a press at any point sent where a finger's would go. */
const underTouch = async (page: Page, look: (selector: string) => string[]) => {
  await page.media('touch');
  await page.run(() => mount(everything()));
  // Only a point inside the window can be pressed.
  await page.view.resize(1000, await page.run(() => document.documentElement.scrollHeight + 22));
  const found = await page.run(look, CONTROLS);
  await page.run(() => mount(null));
  await page.view.resize(1000, 800);
  return found;
};

holds(
  'a press on the face of a control is that control’s',
  shared,
  (sheet) => sheet.replaceAll(/max\(var\(--_reach-[xy], -2rem\), (min\(0px, \(100% - var\(--briar-hit\)\) \/ 2\))\)/g, '$1'),
  (page) =>
    underTouch(page, (selector) => {
      const all = [...document.querySelectorAll<HTMLElement>(selector)]
        .filter((control) => control.offsetWidth > 3 && getComputedStyle(control).opacity !== '0' && !control.closest('[data-disabled], :disabled'))
        .map((control) => ({ control, box: control.getBoundingClientRect() }));
      return all.flatMap(({ control, box }) => {
        // An area grows by 22px at most, so only what is that close to a neighbour can be taken.
        // Joined segments share the pixel of their common edge, so the outermost ones are left out.
        for (const { control: other, box: near } of all) {
          if (other === control || control.contains(other) || other.contains(control)) continue;
          for (let y = Math.max(box.top + 2, near.top - 22); y < Math.min(box.bottom - 2, near.bottom + 22); y++)
            for (let x = Math.max(box.left + 2, near.left - 22); x < Math.min(box.right - 2, near.right + 22); x++)
              if (document.elementFromPoint(x, y)?.closest(selector) === other)
                return [`${control.className} at ${(x - box.left).toFixed()}, ${(y - box.top).toFixed()} presses ${other.className}`];
        }
        return [];
      });
    }),
);

/* Each of the two kept to its own side, and what was between them answered to neither. */
holds(
  'under a finger the gap between two small buttons is the first one’s',
  shared,
  swap('.briar-control + .briar-control::after {', '.briar-control:has(+ .briar-control)::after { inset-inline-end: 0 } $&'),
  async (page) => {
    await page.media('touch');
    return page.run(() =>
      ['ltr', 'rtl'].flatMap((direction) => {
        host.innerHTML = `<div dir="${direction}" style="display: flex; gap: 8px">${html('briar-control briar-raised briar-button', 'data-icon-only').replace('Aa', '').repeat(2)}</div>`;
        const [first, second] = [...host.querySelectorAll('[data-part]')];
        const [one, two] = [first, second].map((button) => button.getBoundingClientRect());
        const from = Math.min(one.right, two.right);
        const missed = [0, 1, 2, 3, 4, 5, 6, 7].filter((step) => !first.contains(document.elementFromPoint(from + step, one.top + 14)));
        return missed.length ? [`${direction}: ${missed.length} of the 8px do not answer to it`] : [];
      }),
    );
  },
);

holds(
  'H22, H36 a finger 22px from the middle of a control finds it, or the one beside it',
  shared,
  cut(/&::before \{\s*content: '';\s*position: absolute;\s*inset: min\(0px[^}]*\}/),
  (page) =>
    underTouch(page, (selector) => {
      const all = `${selector}, .briar-slider-control, .briar-tabs-indicator, label`;
      return [...document.querySelectorAll<HTMLElement>(`${selector}, .briar-slider-control`)].flatMap((control) => {
        const box = control.getBoundingClientRect();
        if (box.width < 4 || getComputedStyle(control).opacity === '0' || control.closest('[data-disabled], :disabled')) return [];
        const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
        // A text field is as tall as it is drawn: an input cannot carry a hit area of its own.
        if (control.tagName === 'INPUT') return [];
        // A link inside a sentence is held to nothing, by WCAG as well.
        if (control.className.includes('preview-card')) return [];
        const list = control.closest('.briar-checkbox-group, .briar-radio-group');
        const row = control.closest('.briar-toolbar, .briar-menubar, .briar-toggle-group, .briar-number-field-group, .briar-input-group, .briar-slider');
        const ways = [[0, -1], [0, 1], ...(row ? [] : [[-1, 0], [1, 0]])];
        const missed = ways.filter(([across, down]) => {
          for (let step = 1; step < (list ? 11.5 : 21.5); step++) if (!document.elementFromPoint(x + across * step, y + down * step)?.closest(all)) return true;
          return false;
        });
        return missed.length ? [`${control.className} (${box.width.toFixed()} by ${box.height.toFixed()}): nothing answers towards ${missed.map(([across, down]) => (across ? (across < 0 ? 'the left' : 'the right') : down < 0 ? 'the top' : 'the bottom')).join(', ')}`] : [];
      });
    }),
);

holds(
  'nothing covers the input of a field with parts',
  shared,
  cut(/&::after \{\s*content: none;\s*\}/),
  async (page) => {
    await page.media('touch');
    return page.run(() => {
      const found: string[] = [];
      for (const size of ['sm', 'md', 'lg']) {
        host.innerHTML = `<div data-size="${size}"><div class="briar-control briar-recessed briar-input-group"><input class="briar-control briar-recessed briar-input"><button class="briar-input-action"></button></div></div>`;
        const input = host.querySelector('input')!;
        const { left, top, right, bottom } = input.getBoundingClientRect();
        // The corners are rounded, so the first few pixels of each side are left out.
        for (let y = top + 0.5; y < bottom; y++) for (let x = left + 7.5; x < right - 7; x += 3) if (document.elementFromPoint(x, y) !== input) found.push(`${size} at ${x - left}, ${y - top}`);
      }
      return found.slice(0, 3);
    });
  },
);

holds(
  'the text of a field is at least 16px under touch, so iOS does not zoom the page',
  shared,
  cut('font-size: max(1rem, var(--briar-font));'),
  async (page) => {
    await page.media('touch');
    return page.run(
      (fields) =>
        fields.flatMap((classes) =>
          ['sm', 'md', 'lg'].flatMap((size) =>
            ['', '--briar-font:10px', '--briar-font:21px'].flatMap((font) => {
              const seen = getComputedStyle(part(classes, `style="${font}"`, `<div data-size="${size}">@</div>`)).fontSize;
              return parseFloat(seen) >= 16 ? [] : [`${classes} at ${size} ${font}: ${seen}`];
            }),
          ),
        ),
      withClass('briar-input'),
    );
  },
);

holds(
  'one line of text stands in the middle of what it names, however tall a finger makes it',
  shared,
  cut(/(?<=min-block-size: var\(--briar-hit\);\s*)align-content: center;/),
  async (page) => {
    const found: string[] = [];
    for (const pointer of ['light', 'touch'] as const) {
      await page.media(pointer);
      found.push(...(await page.run((all) =>
        ['sm', 'md', 'lg'].flatMap((size) =>
          all.flatMap((classes) => {
            const one = part(classes, '', `<div data-size="${size}" style="width:200px">@</div>`);
            one.querySelector('svg')?.remove();
            const text = document.createRange();
            text.selectNode(one.firstChild!);
            const [line, box] = [text, one].map((of) => of.getBoundingClientRect());
            const off = line.top + line.height / 2 - box.top - box.height / 2;
            return Math.abs(off) <= 1 ? [] : [`${classes} at ${size}, ${box.height}px tall: ${off}px off`];
          }),
        ),
      withClass('briar-control', 'briar-item', 'briar-disclosure', 'briar-tabs-tab', 'briar-toolbar-link', 'briar-navigation-menu-link', 'briar-combobox-chip').filter((classes) => !/-input$|-group$/.test(classes)))).map((text) => `${pointer}: ${text}`));
    }
    return found;
  },
);

/* ── The highlight that travels ─────────────────────────────────────────────── */

const MODALITY = 'packages/briar/src/internal/modality.tsx';

holds(
  'the travelling highlight is the size of its row after the popup has changed size',
  shared,
  { [MODALITY]: cut('size.observe(popup);') },
  (page) =>
    page.run(async () => {
      const { Menu } = Briar;
      document.documentElement.style.setProperty('--briar-internal-motion', '1');
      await mount(h(Menu.Root, { defaultOpen: true }, h(Menu.Trigger, {}, 'Open'), h(Menu.Portal, {}, h(Menu.Positioner, {}, h(Menu.Popup, {}, [1, 2, 3].map((key) => h(Menu.Item, { key }, `Row ${key}`)))))));
      await new Promise((done) => setTimeout(done, 60));
      const popup = document.querySelector<HTMLElement>('.briar-popup')!;
      const row = popup.querySelectorAll<HTMLElement>('.briar-item')[1];
      popup.querySelector('[data-highlighted]')?.removeAttribute('data-highlighted');
      row.setAttribute('data-highlighted', '');
      const found: string[] = [];
      for (const width of [180, 333, 240]) {
        popup.style.width = `${width}px`;
        await frame();
        await frame();
        const drawn = popup.style.getPropertyValue('--briar-hl-w');
        if (drawn !== `${row.offsetWidth}px`) found.push(`popup ${width}px, row ${row.offsetWidth}px, highlight ${drawn}`);
      }
      document.documentElement.style.removeProperty('--briar-internal-motion');
      await mount(null);
      return found;
    }),
);

holds(
  'a list’s popup calls the clean-up its ref returned, as React 19 does',
  shared,
  { [MODALITY]: swap("if (typeof ref === 'function') return ref(node);", "if (typeof ref === 'function') { ref(node); return undefined; }") },
  (page) =>
    page.run(async () => {
      const found: string[] = [];
      for (const [name, trigger] of [['Menu', 'Trigger'], ['Select', 'Trigger'], ['ContextMenu', 'Trigger'], ['Combobox', 'Input'], ['Autocomplete', 'Input']]) {
        const { [name]: Part } = Briar;
        const calls: string[] = [];
        const ref = (node: unknown) => {
          calls.push(node ? 'attach' : 'null');
          return () => void calls.push('clean up');
        };
        await mount(h(Part.Root, { defaultOpen: true, items: [] }, h(Part[trigger], {}), h(Part.Portal, {}, h(Part.Positioner, {}, h(Part.Popup, { ref })))));
        await mount(null);
        if (`${calls}` !== 'attach,clean up') found.push(`${name}: ${calls}`);
      }
      return found;
    }),
);

/* A slider is as wide as a phone, and swallowed every swipe that started on it. */
holds('a finger that moves across a slider scrolls the page', shared, swap('touch-action: pan-y;', 'touch-action: none;'), (page) =>
  page.run(() =>
    Object.entries({ horizontal: 'pan-y', vertical: 'pan-x' }).flatMap(([orientation, across]) => {
      const root = part('briar-slider', `data-orientation="${orientation}"`);
      root.innerHTML = '<div class="briar-slider-control"></div>';
      const allowed = getComputedStyle(root.firstElementChild!).touchAction;
      return allowed === across ? [] : [`a ${orientation} one allows ${allowed}`];
    }),
  ),
);

/* Half of 16px is a circle, which is a radio. */
holds(
  'a checkbox does not become a radio, however round the rest is',
  shared,
  swap(/min\((round\(nearest, calc\(var\(--briar-radius\) \* 4 \/ 7\), 1px\)), 5px\)/, '$1'),
  (page) =>
    page.run(() =>
      [0, 3, 6, 9, 12, 24].flatMap((radius) => {
        const box = part('briar-checkbox', '', `<div style="--briar-radius: ${radius}px">@</div>`);
        const corner = parseFloat(getComputedStyle(box).borderTopLeftRadius);
        return corner <= 5 ? [] : [`its corner is ${corner}px at a radius of ${radius}px`];
      }),
    ),
);

/* ── Contrast ───────────────────────────────────────────────────────────────── */

/* An accent can be light, as ink is in the dark. The knob was white on that too. */
holds(
  'the knob of a switch that is on has the colour that is read on the accent',
  shared,
  swap(/(translate: calc\(1rem - 4px\) 0;)\s*background-color: currentColor;/, '$1'),
  inBoth((page) =>
    page.run(() => {
      const track = part('briar-switch', 'data-checked', '<div style="--briar-accent: #e4e4e4; --briar-on-accent: #161616">@</div>');
      track.innerHTML = '<i class="briar-switch-thumb" data-checked></i>';
      const [knob, words] = [getComputedStyle(track.firstElementChild!).backgroundColor, getComputedStyle(track).color];
      return knob === words ? [] : [`${knob}, and words are ${words}`];
    }),
  ),
);

const short = (moreContrast: boolean) => (text: string) =>
  measure(text, { moreContrast })
    .filter((pair) => !pair.passes)
    .map((pair) => `${pair.scheme}: ${pair.what}, ${pair.ratio.toFixed(2)}:1`);

holdsInText('H38 the edge of a field reaches 3:1 on every surface', read('packages/briar/src/styles/tokens.css'), swap('#868686, #707070', '#868686, #696969'), short(false));

/* The edge is a mix of two colours in proportion to the relief, so it is furthest from the lint's figure at one end. */
holds(
  'H39 the edge of a field reaches 3:1 at every relief, and 4.5:1 when more is asked for',
  shared,
  swap('light-dark(black, var(--_edge))', 'black'),
  async (page) => {
    const found: string[] = [];
    for (const media of [['light'], ['dark'], ['contrast', 'light'], ['contrast', 'dark']] as const) {
      await page.media(...media);
      found.push(...(await page.run((all, needs, media) => {
        const probe = host.appendChild(document.createElement('i'));
        const read = (colour: string) => {
          probe.style.color = colour;
          const [r, g, b] = getComputedStyle(probe).color.match(/[\d.]+/g)!.map(Number).map((channel) => (/^color\(srgb/.test(getComputedStyle(probe).color) ? channel : channel / 255)).map((share) => (share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4));
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const surfaces = ['page', 'float'].map((name) => [name, read(`var(--briar-${name})`)] as const);
        const edges = [0, 1].flatMap((relief) => each(all, '', `<div style="--briar-relief:${relief}">@</div>`).map((element, index) => ({ classes: all[index], relief, colours: ['Top', 'Right', 'Bottom', 'Left'].map((side) => getComputedStyle(element)[`border${side}Color` as 'borderTopColor']) })));
        host.append(probe);
        const found = edges.flatMap(({ classes, relief, colours }) => surfaces.flatMap(([surface, behind]) => {
          const least = Math.min(...colours.map(read).map((edge) => (Math.max(edge, behind) + 0.05) / (Math.min(edge, behind) + 0.05)));
          return least >= needs ? [] : [`${media}: ${classes} on ${surface} at relief ${relief}: ${least.toFixed(2)}`];
        }));
        host.innerHTML = '';
        return found;
      }, withClass('briar-recessed'), media.length > 1 ? 4.5 : 3, media.join())));
    }
    return found;
  },
);

holdsInText(
  'H40 a reader who asks for more contrast gets it',
  read('packages/briar/src/styles/tokens.css'),
  (text) => text.replace('--briar-edge: light-dark(#868686, #707070);', '').replace('--briar-ink-2: light-dark(#3b3b3b, #c8c8c8);', ''),
  short(true),
);
