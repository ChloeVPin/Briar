import { code, h2, p, table, ul, type Doc } from '../doc';
import { page } from './pages';

export const accessibility: Doc = {
  ...page('accessibility'),
  description:
    'Base UI supplies the roles, the keyboard and the focus management. Briar’s part is what is drawn: visible state, measured contrast, and the reader’s own settings for scheme, contrast and motion.',
  lede: 'Base UI supplies the roles, the keyboard and the management of focus. Briar’s part is everything that is drawn: that a state can be seen, that text can be read, and that the reader’s own settings are followed.',
  blocks: [
    h2('base', 'What comes from Base UI'),
    p('Every component keeps Base UI’s behaviour untouched: its roles and ARIA attributes, its keyboard interaction, where focus goes when a popup opens and where it returns when it closes. Briar wraps the parts and adds class names. [Base UI on accessibility](https://base-ui.com/react/overview/accessibility)'),
    p('Two things remain yours, as they are with Base UI: a label for every control, and an accessible name for a button that shows only an icon. Where Briar draws the icon itself, the button also has an English name: `Clear`, `Open`, `Remove`, `Close`, `Increase` or `Decrease`. Pass `aria-label` to translate it.'),

    h2('focus', 'Keyboard focus'),
    ul(
      'Every control shows a ring when the keyboard put the focus there. It is never removed. A popup with nothing in it to focus takes the focus itself, and shows none.',
      'The ring is a real outline, two pixels wide and two pixels off the control. On a text field it sits on the edge instead, and where there is no room round a part, just inside it. An outline follows the corner radius, survives forced colours and takes no part in layout, so nothing moves when it appears.',
      'The gap between control and ring is filled in the colour of the surface. Two bands show on any background.',
      'At rest the outline has no width. A transparent outline is painted in forced colours, and would ring every control on the page.',
      'A text field shows the ring on a click as well, as the platform does.',
    ),
    p('[The focus tokens](/docs/tokens#focus) set its colour, width and offset.'),

    h2('contrast', 'Contrast'),
    p('Text reaches 4.5:1. The edge of a field, of an unchecked checkbox and of a switch’s track reaches 3:1 against what is around it, because there the edge is the only thing that says a control is present. The focus ring reaches 3:1. [Colour](/docs/colour#contrast) lists every pair with what it measures in both schemes.'),
    p('A lint works the figures out from the stylesheet, and fails when one falls short.'),
    code('bash', 'bun run --cwd packages/briar contrast'),
    p('A disabled part is exempt from the contrast rules, and Briar does not use the exemption: its label stays at 4.5:1. It is dimmed by lying flush with the page, and not by opacity, so the figure can be measured.'),

    h2('settings', 'The reader’s settings'),
    table(
      ['Setting', 'What Briar does'],
      [
        ['Light or dark', 'Follows the system through `color-scheme`. Both schemes were drawn together, and each holds the same contrast floors'],
        ['More contrast', 'Every edge reaches 3:1, a field’s edge 4.5:1, and secondary text 7:1'],
        ['Forced colours', 'Every part has a real border for the system to paint. Selection, the primary button and the focus ring take the system’s `Highlight`'],
        ['Reduced motion', 'Nothing travels or scales. Short fades stay, because a fade is not motion'],
        ['Text size', 'Sizes are in `rem`, so controls grow with the reader’s font size'],
        ['Reading direction', 'Spacing and alignment use logical properties. Chevrons and arrows that point along the line mirror; checks and the search glass do not'],
      ],
    ),
    p('Reading direction is set by the app, with `dir="rtl"` on the root. Base UI’s `DirectionProvider` changes behaviour only.'),

    h2('motion', 'Motion'),
    ul(
      'Under `prefers-reduced-motion` a dialog fades in without rising, a popover without growing, a drawer without sliding, and a switch’s thumb is simply on the other side.',
      'The fades stay. WCAG 2.3.3 does not count a change of opacity as motion, and removing it leaves surfaces appearing with no cue.',
      'Nothing moves on its own. The one animation that repeats, an indeterminate progress bar, is the system telling you it is working.',
      'Nothing flashes.',
    ),

    h2('target', 'Target size'),
    table(
      ['Pointer', 'Smallest area that answers', 'How'],
      [
        ['Mouse or trackpad', '24 by 24px', 'A 16px checkbox answers within a 24px square centred on it'],
        ['Finger', '44 by 44px, where there is room', 'Controls are drawn at their own size and answer within 44px, or as far as the next control where one is nearer. A text field answers as it is drawn. Rows in menus have no gap to grow into, so the rows grow to 44px'],
      ],
    ),
    p('Under a coarse pointer the text in a field is 16px, which stops iOS zooming the page when the field takes focus.'),

    h2('colour', 'Never colour alone'),
    ul(
      'An invalid field changes the colour of its edge, and says what is wrong in words underneath.',
      'A checked box is filled, and holds a check mark.',
      'A chosen row in a select has a check in a column kept for it.',
      'A pressed toggle is darker, and sits a pixel lower with no shadow under it.',
      'A disabled control is dimmed, and has lost its face.',
    ),

    h2('checked', 'What has been checked, and what has not'),
    table(
      ['Checked', 'How'],
      [
        ['Contrast of every pair that carries information', 'Arithmetic on the stylesheet, in a lint'],
        ['Text against the pixels behind it, in every state and at every relief', 'A test, in Chromium'],
        ['That no state changes the size of anything, or moves what is beside it', 'A lint on the stylesheet, and a test of every part, state and size in Chromium'],
        ['That every state can be seen, in both schemes, with more contrast and in forced colours', 'A test that compares pixels, in Chromium. The settings are emulated'],
        ['A ring at every stop of the Tab key', 'A test that presses it through every example, in Chromium'],
        ['Keyboard: order, Escape, focus returning to what opened a popup', 'By hand, in Chromium'],
        ['Reduced motion, and this site in a 320px viewport', 'Tests, in Chromium, with both emulated'],
        ['Where a press lands, for a mouse and for a finger', 'A test, in Chromium, with touch emulated'],
      ],
    ),
    p('The tests are in the repository, and `bun run test` runs them.'),
    p('These have not been checked:'),
    ul(
      '**A screen reader.** Roles and names come from Base UI. How this site’s own pages are spoken has not been heard.',
      '**A touch device.** The coarse-pointer rules have only been run on a desktop.',
      '**Firefox, and Safari by hand.** The tests run in Chromium. They have also been run once in WebKit, the engine of Safari, and those that apply there held.',
      '**A contrast theme on Windows.** Forced colours were emulated.',
    ),
  ],
};
