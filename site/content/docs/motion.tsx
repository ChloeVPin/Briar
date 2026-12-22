import { MotionBoard } from '@/components/live';
import { code, h2, live, p, table, ul, type Doc } from '../doc';
import { page } from './pages';

/** The board, timed by the table under it, so that the two cannot disagree. */
function Board() {
  const { head, rows } = motion.blocks.find((block) => block.kind === 'table')!;
  return <MotionBoard head={head} rows={rows} />;
}

export const motion: Doc = {
  ...page('motion'),
  description:
    'How often something happens decides whether it moves. Menus appear in one frame, dialogs make a short entrance, and what makes an entrance leaves faster than it came.',
  lede: 'How often something happens decides whether it moves. What you use constantly appears in one frame. What interrupts may make a short entrance.',
  blocks: [
    live(
      <Board />,
      'On the page, a button, a menu, a popover and a dialog can be tried here, each with its timing from the table below.',
    ),

    h2('base', 'Base motion'),
    p('This is part of every component and needs nothing from you.'),
    table(
      ['Surface', 'In', 'Out'],
      [
        ['Button press', '0 ms down', '120 ms back up'],
        ['Highlight, focus ring', '0 ms', '0 ms'],
        ['Menu, select list, combobox list', '0 ms', '100 ms fade'],
        ['Popover, preview card', '150 ms, from 97% at its anchor', '100 ms fade'],
        ['Tooltip', '600 ms wait, 120 ms fade', '80 ms fade'],
        ['Tooltip, the next one within 400 ms', '0 ms', '0 ms'],
        ['Dialog', '200 ms, from 98%, rising 8px', '140 ms fade'],
        ['Dialog backdrop', '250 ms', '200 ms'],
        ['Drawer', '350 ms, or the finger', '250 ms, scaled by the speed of the release'],
        ['Toast', '300 ms rise and fade', '150 ms fade in place'],
        ['Switch thumb', '160 ms', '160 ms'],
        ['Accordion, collapsible', '150 ms', '150 ms'],
      ],
    ),
    ul(
      'Input is never eased. A press, a highlight and a focus ring land in the same frame as the input.',
      'What makes an entrance leaves faster than it came, and fades where it stands. A drawer is the exception: it goes back the way it came.',
      'A menu, a popover or a tooltip that the keyboard opens or closes does so in one frame, without even its fade. Everything else moves as it does for a pointer.',
      'Nothing bounces, and nothing being dragged has a transition on it.',
      'Under `prefers-reduced-motion` all travel is removed. The short fades stay, because they are not motion.',
    ),

    h2('why', 'Where the numbers come from'),
    p('These are the ranges that published systems and platform guidance agree on, once surfaces are sorted by kind. Popovers, tooltips, dialogs, drawers and toasts sit inside them. A press and a menu come at once. A button coming back up, at 120 ms, and a switch, at 160 ms, take longer.'),
    table(
      ['Surface', 'In', 'Out'],
      [
        ['Press, toggle', '50 to 100 ms', ''],
        ['Small popup', '100 to 150 ms', '0 to 100 ms'],
        ['Dialog', '200 to 250 ms', '100 to 200 ms'],
        ['Drawer, sheet', '250 to 400 ms', '200 to 300 ms'],
        ['Toast', '240 to 400 ms', ''],
      ],
    ),
    ul(
      'Feedback to a press should begin within 50 ms. People notice a delay of about 69 ms on a tap and about 11 ms on something they are dragging, which only an update on every frame can meet.',
      'Platform guidance, the behaviour of native menus and practitioners agree that what is used many times a session should not animate in. That is why a menu is simply there.',
      'Exits are shorter than entrances in every system that tells them apart.',
    ),
    p('The [principles](/docs/principles) say what else follows from the same evidence.'),

    h2('internal', 'Internal motion'),
    p('Internal motion is movement inside a component that follows you: a menu highlight that slides from the row you left to the row you are on, or a tab indicator that travels to the tab you chose. It is additive and off by default.'),
    p('[The internal motion guide](/docs/internal-motion) shows every place it applies, off and on.'),

    h2('off', 'Turning motion off'),
    code(
      'css',
      `
:root {
  --briar-motion: 0;
}
`,
    ),
    p('The token multiplies every duration, so any value between 0 and 1 shortens them all, and a value above 1 slows them for study.'),
  ],
};
