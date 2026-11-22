import { BrandBoard, MarkConstruction } from '@/components/brand-board';
import { brandColours, MARK_PATH, markGeometry } from '../brand';
import { h2, live, p, table, ul, type Doc } from '../doc';
import { page } from './pages';

const { petals, reach, petal, eye } = markGeometry;

export const brand: Doc = {
  ...page('brand'),
  description:
    'Briar’s mark is a briar rose drawn as five circles and a hole. The mark, the lockup with the wordmark, their colours and the files to download.',
  lede: 'The mark is a briar rose: five round petals about an open centre, one petal up. It is five circles and a hole, so it is three numbers, and every drawing of it is worked out from them.',
  blocks: [
    live(<BrandBoard />, 'On the page, the mark and the lockup are shown in ink on the light paper and in the light ink on the dark.'),

    h2('why', 'Why a rose'),
    p('A briar is a wild rose, and a wild rose has five petals. Drawn as five lobes round a pierced centre it is one of the oldest marks there is: it has been cut in window tracery and painted on shields since the thirteenth century, and it has not needed redrawing.'),
    ul(
      'It is one shape in one colour. A mark that works in black on white works everywhere after that.',
      'It has no colour of its own. It is drawn in the ink of the text beside it, as the library has no brand colour of its own.',
      'It is flat. Relief says “press me” or “fill me”, and a mark is neither.',
    ),

    h2('construction', 'Construction'),
    live(
      <MarkConstruction />,
      'On the page, the mark is drawn over the five circles and the eye it is made from, on a 32-unit grid.',
    ),
    table(
      ['Measure', 'Units, on a grid of 32', 'Why'],
      [
        ['Petals', `${petals}`, 'A briar rose has five. One points up'],
        ['Centre of the mark to the centre of a petal', `${reach}`, 'With the radius below it makes 14: the top petal lands two units from the edge, a whole pixel at 16px'],
        ['Radius of a petal', `${petal}`, 'Wide enough that neighbours overlap well, so the notches between them stay open at small sizes'],
        ['Radius of the eye', `${eye}`, 'Four pixels across at 16px and eight at 32px, on whole pixels both times'],
      ],
    ),
    p(`The outline is the boundary of the five circles taken together: five arcs that meet in five notches. Nothing is drawn by hand, so the file is small. The whole mark is one path of ${MARK_PATH.length} characters.`),

    h2('lockup', 'The lockup'),
    p('The lockup is the mark and the name. “Briar” is set in Allo at weight 620 and its display size, tracked a fiftieth of an em tighter, and kept as outlines, so the file does not need the typeface where it is used. The capitals are five eighths of the mark’s height and are centred on its eye.'),
    ul(
      'Use the lockup where the name has not been said yet. Use the mark alone where it has.',
      'Leave clear space of at least the width of the eye, a quarter of the mark, on every side.',
      'The mark is not drawn smaller than 16px. The lockup is not drawn with capitals smaller than 10px.',
    ),

    h2('colour', 'Colour'),
    table(
      ['', 'Ink', 'Paper'],
      [
        ['Light', `\`${brandColours.ink}\``, `\`${brandColours.paper}\``],
        ['Dark', `\`${brandColours.inkOnDark}\``, `\`${brandColours.paperDark}\``],
      ],
    ),
    p('These are Briar’s own [`ink` and `page` tokens](/docs/colour). On a surface of another colour the mark takes the colour of the text there.'),

    h2('files', 'Files'),
    table(
      ['File', 'SVG', 'PNG'],
      [
        ['Mark, ink', '[briar-mark.svg](/brand/briar-mark.svg)', '[512 px](/brand/briar-mark.png)'],
        ['Mark, for dark paper', '[briar-mark-reversed.svg](/brand/briar-mark-reversed.svg)', '[512 px](/brand/briar-mark-reversed.png)'],
        ['Lockup, ink', '[briar-lockup.svg](/brand/briar-lockup.svg)', '[1200 px](/brand/briar-lockup.png)'],
        ['Lockup, for dark paper', '[briar-lockup-reversed.svg](/brand/briar-lockup-reversed.svg)', '[1200 px](/brand/briar-lockup-reversed.png)'],
      ],
    ),
    p('The PNGs have no background. Every file, the tab icon and the home-screen icons are written by one script from the three numbers above: `bun run --cwd site brand`.'),

    h2('not', 'What not to do'),
    ul(
      'Do not turn it. One petal points up.',
      'Do not give it a shadow, a gradient or an outline.',
      'Do not fill the eye.',
      'Do not set the name in another typeface beside it. Use the lockup.',
    ),

    h2('type', 'Typeface'),
    p('The library bundles no typeface and inherits the font of the page it is on. This site is set in [Allo](https://allo.joshpuckett.me) by Josh Puckett, under the SIL Open Font License 1.1, with its roundness set to zero.'),
  ],
};
