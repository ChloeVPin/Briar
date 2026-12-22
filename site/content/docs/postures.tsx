import { PostureBoard, ReliefScale } from '@/components/live';
import { Rose } from '@/components/rose';
import { StateTable, states } from '@/components/state-table';
import { components } from '../components';
import { code, h2, live, p, table, ul, type Doc } from '../doc';
import { page } from './pages';

const named = (posture: string) =>
  components
    .filter((component) => component.posture === posture)
    .map((component) => `[${component.name}](/docs/components/${component.slug})`)
    .join(', ');

export const postures: Doc = {
  ...page('postures'),
  description:
    'Every part of Briar is raised, recessed, floating or flush, lit by one light from above. Most states are a move from one posture to another.',
  lede: 'Every visible part sits in one of four positions relative to the page, under one light from straight above. That is the whole grammar. Most states are a move from one position to another.',
  blocks: [
    live(
      <PostureBoard />,
      'On the page, the four are shown from the lowest to the highest, each by parts that take it. Recessed, below the page: a field, a checkbox and a switch. Flush, level with the page: tabs. Raised, on the page: buttons and a pair of toggles. Floating, above the page: a menu.',
    ),

    h2('four', 'The four'),
    table(
      ['Posture', 'Says', 'How it says it, most important first', 'Class'],
      [
        ['Recessed', 'Fill me', 'A border at 3:1 against the page. In the light scheme, the top edge darkest. A shadow inside, from the top lip. A white floor, or in the dark scheme one darker than the page', '`briar-recessed`'],
        ['Flush', 'I am the page', 'No edge treatment. Type and hairline rules only', 'none'],
        ['Raised', 'Press me', 'A border. A face lighter than the page. The bottom edge darkest. A one-pixel shadow where it meets the page', '`briar-raised`'],
        ['Floating', 'I am temporary', 'A hairline all round. A tight shadow and a wide one, both straight down', '`briar-floating`'],
      ],
    ),
    p('Each component is filed under what its main part says. Most are made of several: a select is a raised trigger and a floating list, a slider is a recessed track with a raised thumb.'),
    ul(
      `**Recessed.** ${named('Recessed')}.`,
      `**Flush.** ${named('Flush')}.`,
      `**Raised.** ${named('Raised')}.`,
      `**Floating.** ${named('Floating')}.`,
    ),

    h2('state', 'State is a change of posture'),
    p('This is the rule that keeps the system small. Two of the states below are exceptions: focus adds a ring, and an error colours the edge. No state changes the size of anything.'),
    live(
      <StateTable />,
      [
        '| State | What happens | How Base UI marks it |',
        '| --- | --- | --- |',
        ...states.map((state) => `| ${state.name} | ${state.happens} | ${state.mark} |`),
      ].join('\n'),
    ),

    h2('relief', 'Relief is one number'),
    p('`--briar-relief` runs from 0 to 1 and multiplies the shading, and only the shading. Borders, fills and sizes do not depend on it. Each column below sets it on itself.'),
    live(
      <ReliefScale rose={<Rose />} />,
      'On the page, the mark and the same buttons, field, checkboxes, switch and slider are drawn at relief 0, 0.2, 0.5 and 1.',
    ),
    ul(
      'At 0 Briar is a flat library with nothing missing: every boundary is a border and every state a fill.',
      '0.2 is the default. It is the lowest step at which a raised button and a recessed field are told apart at a glance without reading their borders. That was judged by eye, on one display.',
      'At 1 it is the strength interfaces had around 2010.',
    ),
    p('Shading can only ever reinforce. In forced colours the system removes shadows and drops gradients, so nothing is identified by them alone.'),

    h2('own', 'On your own elements'),
    p('The posture classes are part of the stylesheet, and work on any element. `briar-control` gives an element the height band, the inset and the focus ring that every control shares.'),
    code(
      'tsx',
      `
<a className="briar-control briar-raised" href="/export">
  Export
</a>

<div
  className="briar-floating"
  style={{ padding: 12, borderRadius: 'var(--briar-radius-popup)' }}
>
  A panel of your own, with the edge and the shadow of a popup.
</div>
`,
    ),

    h2('light', 'One light'),
    p('Light comes from straight above the screen. Never from a corner, never from the pointer, never animated. Every highlight is on a top edge and every shadow falls straight down. There are three heights and no more: on the page, floating, and modal. A tooltip floats too, with a smaller shadow.'),
    table(
      ['Part', 'Shadow, light scheme'],
      [
        ['Tooltip', '`0 1px 2px` at 6%, `0 4px 10px` at 8%'],
        ['Menu, select, popover', '`0 2px 4px` at 6%, `0 8px 20px` at 10%'],
        ['Dialog', '`0 4px 8px` at 8%, `0 16px 40px` at 18%'],
      ],
    ),
    p('Nothing is blurred behind a floating part. [The principles](/docs/principles) say why.'),
  ],
};
