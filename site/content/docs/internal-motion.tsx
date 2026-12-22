import { MenuPair, NavigationPair, SlowMotion, TabsPair } from '@/components/live';
import { components } from '../components';
import { code, h2, live, p, table, ul, type Doc } from '../doc';
import { notes } from '../notes';
import { page } from './pages';

export const internalMotion: Doc = {
  ...page('internal-motion'),
  description:
    'One switch makes the marks inside a component travel to where you went instead of jumping there. It is off by default, and it changes three things.',
  lede: 'One switch that makes the marks inside a component travel to where you went, instead of jumping there. It is off by default, and it changes three things.',
  blocks: [
    p('[Base motion](/docs/motion) is how a surface arrives and leaves: a dialog rising, a menu fading out. Every component has it and the switch does not touch it. Internal motion is what happens inside a surface that is already there.'),
    live(<SlowMotion />, 'On the page, a switch slows every Briar duration to a quarter speed so the difference can be watched.'),

    h2('highlight', '1. A highlight follows the pointer'),
    p('In any list that opens, the filled row slides from the row you left to the row you are on, in 120 ms. Off, it is simply on the new row in the same frame.'),
    live(<MenuPair />, 'On the page, the same menu is shown twice, with the switch off and on.'),
    p('The same block is used by Menu, Context Menu, Menubar, Select, Combobox and Autocomplete.'),

    h2('indicator', '2. An indicator follows the selection'),
    p('The line under the active tab slides to the tab you chose and takes its width, in 150 ms.'),
    live(<TabsPair />, 'On the page, the same tabs are shown twice, with the switch off and on.'),

    h2('navigation', '3. A shared popup follows the title'),
    p('A navigation menu has one popup for all its titles. On, it moves to the title you point at and its size follows, in 150 ms, while the old content fades into the new. Off, it is where it needs to be at once.'),
    live(<NavigationPair />, 'On the page, the same navigation menu is shown twice, with the switch off and on.'),

    h2('where', 'Everywhere it applies'),
    table(
      ['Component', 'With the switch on'],
      components.flatMap(({ slug, name }) => {
        const { motion } = notes[slug];
        // A sentence on the component's own page. A cell of a table has no full stop.
        return motion ? [[`[${name}](/docs/components/${slug})`, motion.replace(/\.$/, '')]] : [];
      }),
    ),
    p('Nothing else changes. Buttons, fields, checkboxes, switches, sliders, dialogs, popovers, tooltips, drawers and toasts behave the same with the switch on or off. Toggle Group and Radio Group do not have internal motion yet.'),

    h2('never', 'What never travels'),
    ul(
      'The first highlight. It appears on the row, because there is nowhere for it to have come from.',
      'A highlight returning after the pointer left the list.',
      'A highlight moved by the arrow keys. The line under a tab does travel, however the tab was chosen.',
      'State. The row is highlighted and announced at once; only the painted block is late.',
      'A highlight on a device that cannot hover, and anything at all under `prefers-reduced-motion`.',
    ),

    h2('on', 'Turning it on'),
    code(
      'css',
      `
/* Everywhere. */
:root {
  --briar-internal-motion: 1;
}

/* Or one part of the page. This reaches parts drawn in place, such as tabs. */
.settings {
  --briar-internal-motion: 1;
}
`,
    ),
    p('A popup is portalled out of your markup, so a rule on `.settings` does not reach it. To switch one popup, put the token on its positioner:'),
    code(
      'tsx',
      `
<Menu.Positioner style={{ '--briar-internal-motion': 1 } as React.CSSProperties}>
  <Menu.Popup>…</Menu.Popup>
</Menu.Positioner>
`,
    ),
  ],
};
