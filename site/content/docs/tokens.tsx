import { Finish } from '@/components/live';
import { code, h2, live, p, table, type Doc } from '../doc';
import { page } from './pages';

export const tokens: Doc = {
  ...page('tokens'),
  description:
    'A few CSS custom properties control Briar’s whole finish: relief, radius, accent and motion. Set them on the root, or on any element to change only what is inside it.',
  lede: 'A few numbers control the whole finish. Set them on `:root` for the app, or on any element to change only what is inside it.',
  blocks: [
    h2('try', 'Try three of them'),
    p('They are set on this page’s root element as you move them, so the whole page answers.'),
    live(
      <Finish />,
      'On the page, two sliders set `--briar-relief` (0 to 1, in steps of 0.05) and `--briar-radius` (0 to 12px) on the root element, five swatches set `--briar-accent`, and the rule they write is shown beside them.',
    ),

    h2('knobs', 'Token reference'),
    table(
      ['Token', 'Default', 'What it does'],
      [
        ['`--briar-relief`', '0.2', 'How much shading reinforces each posture, from 0 to 1. At 0 Briar is flat and still complete'],
        ['`--briar-radius`', '6px', 'Corner radius of a 28px control. Every other radius is derived from it'],
        ['`--briar-concentric`', '1', '1: a container’s radius is what it holds plus the gap, so corners nest. 0: a container takes the radius of what it holds'],
        ['`--briar-accent`', '#156cdd', 'Selection, checked state, the primary button and the focus ring'],
        ['`--briar-on-accent`', '#ffffff', 'Text and glyphs that sit on the accent'],
        ['`--briar-motion`', '1', '0 turns every transition off'],
        ['`--briar-internal-motion`', '0', '1 lets highlights and indicators travel instead of jump'],
        ['`--briar-cursor`', 'default', 'The cursor over controls. Set to `pointer` for the web habit'],
      ],
    ),
    p('The neutrals, the inks and the danger colour are tokens too. [Colour](/docs/colour) lists each one with the contrast it has to hold.'),

    h2('scope', 'One part of the page'),
    p('Everything worked out from a token (the nested radii, the shadow under a raised part, every duration) is worked out again on each Briar part, from the values that reach it. So a token set on a subtree changes that subtree and nothing else.'),
    code(
      'css',
      `
/* A flat, square sidebar in an app that is neither. */
.sidebar {
  --briar-relief: 0;
  --briar-radius: 0px;
}
`,
    ),
    p('A popup is portalled out of your markup, so a rule on `.sidebar` does not reach it. Set the token on its `Positioner`, or on the `Popup` of a dialog or a drawer.'),

    h2('relief', 'Relief'),
    p('Relief multiplies the shading and nothing else: the gradient on raised faces, the light on one edge and the shade on the other, the one-pixel shadow under raised parts, and the shadow inside wells. Borders, fills and sizes stay as they are, which is why turning it to zero loses no information.'),
    table(
      ['Cue', 'At relief `r`'],
      [
        ['Gradient on a raised face', 'The bottom is `r` × 11% darker than the top'],
        ['Light inside the top edge of a raised face', 'White at `r` × 40%'],
        ['Edge shading', 'Raised: the bottom edge is `r` × 22% darker. Recessed, in the light scheme: the top edge is `r` × 25% darker'],
        ['Shadow under a raised part', '`0 1px 1px` black at `r` × 30%'],
        ['Shadow inside a well', '`inset 0 1px 2px` black at `r` × 25%'],
        ['A filled part, such as the primary button', 'Its edge is `r` × 35% darker than its fill. A sheen at the top, white at `r` × 22%, stops at 7% so that a white label can still be read'],
      ],
    ),

    h2('radius', 'Radius'),
    p('Smaller parts take proportionally smaller radii: 5, 6 and 7px for the 24, 28 and 32px bands, and 3px for a 16px checkbox. Containers grow outward from what they hold. A menu’s radius is its row’s radius plus its padding plus its border, so the two arcs stay parallel.'),
    code(
      'css',
      `
/* Square, everywhere. */
:root {
  --briar-radius: 0px;
}

/* Rounded, with each container at the radius of what it holds. */
:root {
  --briar-radius: 8px;
  --briar-concentric: 0;
}
`,
    ),

    h2('scheme', 'Light and dark'),
    p('Colours use `light-dark()` and follow the standard `color-scheme` property. By default that means the system setting. To force a scheme on any subtree, set the property. There is no class and no data attribute to learn.'),
    code(
      'css',
      `
.always-dark {
  color-scheme: dark;
}
`,
    ),
    p('This needs a browser with `light-dark()`: Chrome 123, Safari 17.5, Firefox 120. If your build targets older ones it may rewrite the function into a media query, and then `color-scheme` set from a style attribute or a script no longer switches anything. Next.js does this by default. [Set the build’s targets](/docs/quick-start#targets).'),

    h2('size', 'Size'),
    p('Controls share one height band. `data-size` on a control, or on any ancestor, moves the height, the type, the inset and the radius together.'),
    table(
      ['`data-size`', 'Height', 'Text', 'Radius'],
      [
        ['`sm`', '24px', '12px', '5px'],
        ['none', '28px', '13px', '6px'],
        ['`lg`', '32px', '14px', '7px'],
      ],
    ),
    p('Sizes are in `rem`, so they follow the reader’s font-size setting. Under a coarse pointer the hit area of a control reaches 44px without the control being drawn any larger, and rows in menus grow to 44px. [Target size](/docs/accessibility#target) has the details.'),

    h2('focus', 'Focus'),
    p('The ring is a real outline, two pixels wide and two pixels off the control, with the gap between them filled in the colour of the surface. Two bands show on any background. On a text field the ring sits on the edge instead, and where there is no room round a part, just inside it. It has no width until the control is focused.'),
    table(
      ['Token', 'Default', 'What it does'],
      [
        ['`--briar-focus`', 'the accent', 'Colour of the ring. In forced colours it is the system’s `Highlight`'],
        ['`--briar-focus-width`', '2px', 'Width of the ring'],
        ['`--briar-focus-offset`', '2px', 'How far the ring stands off the control'],
        ['`--briar-focus-gap`', 'the page colour', 'Colour of the band between control and ring. Set it on any surface that is not the page colour'],
      ],
    ),
    code(
      'css',
      `
/* Controls on a card of another colour: the gap takes the card's colour. */
.card {
  background-color: var(--briar-float);
  --briar-focus-gap: var(--briar-float);
}
`,
    ),
  ],
};
