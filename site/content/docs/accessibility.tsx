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
    p('Two things remain yours, as they are with Base UI: a label for every control, and an accessible name for a button that shows only an icon.'),

    h2('focus', 'Keyboard focus'),
    ul(
      'Every part that can take focus shows a ring when the keyboard put it there. It is never removed.',
      'The ring is a real outline, two pixels wide and two pixels off the control. An outline follows the corner radius, survives forced colours and takes no part in layout, so nothing moves when it appears.',
      'The gap between control and ring is filled in the colour of the surface. Two bands show on any background.',
      'At rest the outline has no width. A transparent outline is painted in forced colours, and would ring every control on the page.',
      'A text field shows the ring on a click as well, as the platform does.',
    ),
    p('[The focus tokens](/docs/tokens#focus) set its colour, width and offset.'),

    h2('contrast', 'Contrast'),
    p('Text reaches 4.5:1. The edge of a field, of an unchecked checkbox and of a switch’s track reaches 3:1 against what is around it, because there the edge is the only thing that says a control is present. The focus ring reaches 3:1. [Colour](/docs/colour#contrast) lists every pair with what it measures in both schemes.'),
    p('The figures are not a claim made once. A lint works them out from the stylesheet and fails the build when one falls short.'),
    code('bash', 'bun run --cwd packages/briar contrast'),
    p('A disabled part is exempt from the contrast rules, and Briar does not use the exemption: its label stays at 4.5:1. It is dimmed by lying flush with the page, and not by opacity, so the figure can be measured.'),

    h2('settings', 'The reader’s settings'),
    table(
      ['Setting', 'What Briar does'],
      [
        ['Light or dark', 'Follows the system through `color-scheme`. Both schemes were drawn together, and each holds the same contrast floors'],
        ['More contrast', 'Every edge reaches 3:1, a field’s edge 4.5:1, and secondary text 7:1'],
        ['Forced colours', 'Every part has a real border for the system to paint. Selection, the default action and the focus ring take the system’s `Highlight`'],
        ['Reduced motion', 'Nothing travels or scales. Short fades stay, because a fade is not motion'],
        ['Text size', 'Sizes are in `rem`, so controls grow with the reader’s font size'],
        ['Reading direction', 'Spacing and alignment use logical properties. Chevrons and arrows that point along the line mirror; checks and the search glass do not'],
      ],
    ),
    p('Reading direction is set by the app, with `dir="rtl"` on the root. Base UI’s `DirectionProvider` changes behaviour only.'),

    h2('motion', 'Motion'),
    ul(
      'Under `prefers-reduced-motion` a dialog fades in without rising, a popover without growing, a drawer without sliding, and a switch’s thumb is simply on the other side.',
      'A fade of 100 to 200 ms stays. WCAG 2.3.3 does not count a change of opacity as motion, and removing it leaves surfaces appearing with no cue at all.',
      'Nothing moves on its own. The one animation that repeats, an indeterminate progress bar, is the system telling you it is working.',
      'Nothing flashes.',
    ),

    h2('target', 'Target size'),
    table(
      ['Pointer', 'Smallest area that answers', 'How'],
      [
        ['Fine: a mouse or a trackpad', '24 by 24px', 'A 16px checkbox answers within a 24px square centred on it'],
        ['Coarse: a finger', '44 by 44px', 'Controls are drawn at their own size and answer within 44px. Rows in menus have no gap to grow into, so the rows grow to 44px'],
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
    p('It is better to say which.'),
    table(
      ['Checked', 'How'],
      [
        ['Contrast of every pair that carries information', 'Arithmetic on the stylesheet, on every build'],
        ['That no state changes the size or position of anything', 'A lint on the stylesheet, on every build'],
        ['Keyboard: order, visible focus, Escape, focus returning to what opened a popup', 'By hand, in Chromium'],
        ['Forced colours, reduced motion and a 320px viewport', 'Emulated, in Chromium'],
        ['Hit areas under a coarse pointer', 'By applying those rules in a desktop browser and testing where a press lands'],
      ],
    ),
    ul(
      '**Not checked: a screen reader.** Roles and names come from Base UI. How this site’s own pages are spoken has not been heard.',
      '**Not checked: a touch device.** The coarse-pointer rules have only been run on a desktop.',
      '**Not checked: Safari and Firefox.** Everything was run in Chromium.',
      '**Not checked: a contrast theme on Windows.** Forced colours were emulated.',
    ),
  ],
};
