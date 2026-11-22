import { PostureBoard, ReliefScale } from '@/components/posture-specimens';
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
    'Every part of Briar is raised, recessed, floating or flush, lit by one light from above. A state is a move from one posture to another, never a decoration.',
  lede: 'Every visible part sits in one of four positions relative to the page, under one light from straight above. That is the whole grammar. A state is a move from one position to another.',
  blocks: [
    live(
      <PostureBoard />,
      'On the page, each posture is shown by working parts: buttons and a pressed toggle are raised; a field, a checkbox and a switch are recessed; a menu floats; tabs are flush.',
    ),

    h2('four', 'The four'),
    table(
      ['Posture', 'Says', 'How it says it, most important first', 'Class'],
      [
        ['Raised', 'Press me', 'A border. A face lighter than the page. The bottom edge darkest. A one-pixel shadow where it meets the page', '`briar-raised`'],
        ['Recessed', 'Fill me', 'A border at 3:1 against the page. The top edge darkest. A shadow inside, from the top lip. The brightest floor', '`briar-recessed`'],
        ['Floating', 'I am temporary', 'A hairline all round. A tight shadow and a wide one, both straight down', '`briar-floating`'],
        ['Flush', 'I am the page', 'No edge treatment. Type and hairline rules only', 'none'],
      ],
    ),
    ul(
      `**Raised.** ${named('Raised')}.`,
      `**Recessed.** ${named('Recessed')}.`,
      `**Floating.** ${named('Floating')}.`,
      `**Flush.** ${named('Flush')}.`,
    ),
    p('Each component is filed under what its main part says. Most are made of several: a select is a raised trigger and a floating list, a slider is a recessed track with a raised thumb.'),

    h2('state', 'State is a change of posture'),
    p('This is the rule that keeps the system small. No state gets a decoration of its own, and none changes the size of anything.'),
    table(
      ['State', 'What happens', 'How Base UI marks it'],
      [
        ['Pressed', 'A raised part sinks one pixel, loses the shadow under it, and its face darkens', '`:active`'],
        ['On', 'The pressed state, kept', '`data-pressed`'],
        ['Popup open', 'The trigger stays pressed for as long as its popup is open', '`data-popup-open`'],
        ['Checked', 'The well is filled with the accent and becomes raised', '`data-checked`'],
        ['Disabled', 'The part loses its posture and lies flush, in the colour of the page', '`data-disabled`'],
        ['Focused by the keyboard', 'A two-pixel ring in the accent, two pixels off the edge', '`:focus-visible`'],
        ['Invalid', 'The edge takes the danger colour. The posture does not change', '`data-invalid`'],
      ],
    ),

    h2('relief', 'Relief is one number'),
    p('`--briar-relief` runs from 0 to 1 and multiplies the shading, and only the shading. Borders, fills and sizes do not depend on it. Each cell below sets it on itself.'),
    live(
      <ReliefScale />,
      'On the page, the same button, field, checkboxes, switch and slider are drawn at relief 0, 0.2, 0.5 and 1.',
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

<div className="briar-floating" style={{ padding: 12, borderRadius: 'var(--briar-radius-popup)' }}>
  A panel of your own, with the edge and the shadow of a popup.
</div>
`,
    ),

    h2('light', 'One light'),
    p('Light comes from straight above the screen. Never from a corner, never from the pointer, never animated. Every highlight is on a top edge and every shadow falls straight down. There are three heights and no more: on the page, floating, and modal.'),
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
