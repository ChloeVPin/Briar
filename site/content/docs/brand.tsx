import { BrandBoard, BrandRose, BrandWrongs, MarkConstruction, SpaceAndSize } from '@/components/brand-board';
import { brandColours, MARK_PATH, markGeometry } from '../brand';
import { h2, live, p, table, type Doc } from '../doc';
import { page } from './pages';

const { reach, petal, eye } = markGeometry;

const wrongs = [
  ['turned', 'Do not turn it. One petal points up.'],
  ['shaded', 'Do not give it a shadow, a gradient or an outline.'],
  ['filled', 'Do not fill the eye.'],
  ['retyped', 'Do not set the name in another typeface. Use the lockup.'],
] as const;

export const brand: Doc = {
  ...page('brand'),
  description:
    'Briar’s mark is a briar rose drawn as five circles and a hole. The mark, the lockup with the wordmark, their colours and the files to download.',
  lede: 'The mark is a briar rose: five round petals about an open centre, one petal up. Every drawing of it is worked out from three numbers.',
  blocks: [
    live(<BrandBoard />, 'On the page, the mark and the lockup are each shown on a light surface and on a dark one.'),
    p('A briar is a wild rose, and a wild rose has five petals. Drawn as five lobes round a pierced centre, it has been cut in window tracery and painted on shields since the thirteenth century, and it has not needed redrawing.'),
    p('The lockup is the mark and the name. Use it where the name has not been said yet, and the mark alone where it has.'),

    h2('rose', 'The rose'),
    p('The rose is the mark built the way a button is: five raised petals about a recessed eye. It is drawn from Briar’s own tokens, so it answers the [relief and radius](/docs/tokens) knobs. It is for pictures. Everywhere else the mark is flat.'),
    live(<BrandRose />, 'On the page, the rose is shown large in the finish the reader has chosen, and small at relief 0, relief 1 and radius 0.'),

    h2('construction', 'Construction'),
    p('Five circles on a ring and one cut out of the middle, on a grid of 32 units.'),
    live(<MarkConstruction />),
    table(
      ['Measure', 'Units', 'Why'],
      [
        ['Middle to the centre of a petal', `${reach}`, 'With the radius of a petal it makes 14, so the top petal stops two units from the edge: a whole pixel at 16px'],
        ['Radius of a petal', `${petal}`, 'Neighbours overlap far enough for the notches between them to stay open at small sizes'],
        ['Radius of the eye', `${eye}`, 'Four pixels across at 16px and eight at 32px'],
      ],
    ),
    p(`The whole mark is one path of ${MARK_PATH.length} characters.`),

    h2('space', 'Space and size'),
    p('Leave the width of the eye clear on every side. Draw neither the mark nor the lockup less than 16px high.'),
    live(<SpaceAndSize />),

    h2('colour', 'Colour'),
    p('The mark has no colour of its own. It is drawn in the ink of the text beside it. On Briar’s own surfaces that is `ink` on `page`, two of its [colour tokens](/docs/colour).'),
    table(
      ['Scheme', 'Ink', 'Paper'],
      [
        ['Light', `\`${brandColours.ink}\``, `\`${brandColours.paper}\``],
        ['Dark', `\`${brandColours.inkOnDark}\``, `\`${brandColours.paperDark}\``],
      ],
    ),

    h2('files', 'Files'),
    table(
      ['File', 'SVG', 'PNG'],
      [
        ['Mark', '[briar-mark.svg](/brand/briar-mark.svg)', '[briar-mark.png](/brand/briar-mark.png)'],
        ['Mark for dark paper', '[briar-mark-reversed.svg](/brand/briar-mark-reversed.svg)', '[briar-mark-reversed.png](/brand/briar-mark-reversed.png)'],
        ['Lockup', '[briar-lockup.svg](/brand/briar-lockup.svg)', '[briar-lockup.png](/brand/briar-lockup.png)'],
        ['Lockup for dark paper', '[briar-lockup-reversed.svg](/brand/briar-lockup-reversed.svg)', '[briar-lockup-reversed.png](/brand/briar-lockup-reversed.png)'],
      ],
    ),
    p('As a PNG the mark is 512px wide and the lockup 1,200px, on no background. The name is kept as outlines, so no file needs the typeface.'),
    p('`bun run --cwd site brand` writes them all, and the tab and home-screen icons, from the three numbers above.'),

    h2('not', 'What not to do'),
    live(<BrandWrongs captions={wrongs} />, wrongs.map(([, wrong]) => `- ${wrong}`).join('\n')),

    h2('type', 'Typeface'),
    p('The library bundles no typeface and inherits the font of the page it is on. This site is set in [Allo](https://allo.joshpuckett.me) by Josh Puckett, under the SIL Open Font License 1.1, with its roundness set to zero.'),
  ],
};
