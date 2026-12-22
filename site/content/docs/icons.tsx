import { IconGallery, iconNames } from '@/components/icon-gallery';
import { code, h2, live, p, ul, type Doc } from '../doc';
import { page } from './pages';

export const icons: Doc = {
  ...page('icons'),
  description:
    'Briar ships a small set of default glyphs for the parts that need one. Each can be replaced or hidden, and the same rules of size, stroke and spacing apply to whichever icons you use.',
  lede: 'Briar ships a small set of default glyphs for the parts that need one. Every one of them can be replaced or hidden, and the rules below apply to whichever icons you use.',
  blocks: [
    h2('defaults', 'The defaults'),
    p('The default glyphs are from IconMCP, drawn on a 16-unit grid with round caps and joins. Briar uses them at the size they were drawn for, 16px, and at 12px in a checkbox and on a chip.'),
    p('Here each is also shown three times as large. Press a name to copy it.'),
    live(<IconGallery />, `The ${iconNames.length} exports are ${iconNames.map((name) => `\`${name}\``).join(', ')}.`),
    code(
      'tsx',
      `
import { Button } from '@briar-ui/react/button';
import { SearchIcon } from '@briar-ui/react/icons';

<Button>
  <SearchIcon />
  Search
</Button>
`,
    ),
    p('Each takes `size` in pixels, to draw it at something other than its usual size, and `stroke`, the thickness of its lines in pixels at that size. The stroke stays the thickness you ask for whatever the size.'),

    h2('replace', 'Using your own'),
    p('Most parts that show a default icon take children, and what you pass replaces it. The triggers of Accordion, Collapsible and a submenu keep their chevron: their pages say how to hide it. Give your icon the class `briar-icon` and no `width`, and it is drawn at the size of the one it replaces.'),
    code(
      'tsx',
      `
<Select.Icon>
  <MyChevron className="briar-icon" />
</Select.Icon>

<Checkbox.Indicator>
  <MyCheck className="briar-icon" />
</Checkbox.Indicator>
`,
    ),

    h2('rules', 'Rules that keep icons right'),
    ul(
      '**16px beside 12, 13 or 14px text.** One size, in every band. The icon sits on whole pixels: 4, 6 and 8px from the edge in the 24, 28 and 32px bands.',
      '**1.5px strokes.** That is the weight that matches the stems of regular text at this size. 1.25px is the floor; thinner than that reads as faint. Pass `stroke` to change it.',
      '**Use a set at the size it was drawn.** A 24-grid set shrunk to 16px has 1.33px strokes that fall between pixels. If you use one, raise its stroke width to 2.25 so it renders at 1.5px.',
      '**One family.** Mixing sets mixes stroke widths, corner shapes and terminals, and it shows.',
      '**4px between an icon and its label.** That is in the 24 and 28px bands. In the 32px band it is 8px.',
      '**Colour is the text colour.** Icons use `currentColor`, so they are always at the contrast of the label beside them.',
      '**Decorative by default.** Icons are hidden from assistive technology. An icon-only button needs an `aria-label` naming the action, and `data-icon-only` to make it square.',
      '**Direction.** Arrows and chevrons that point along the reading direction mirror in right-to-left layouts. Checks, search and close never do.',
    ),

    h2('licence', 'Licence'),
    p('The glyph geometry is from [IconMCP](https://iconmcp.com), MIT, Copyright (c) 2026 UI8, taken on 19 November 2026. IconMCP has no versions, so Briar holds a dated copy. The notice ships in the package under `LICENSES`.'),
  ],
};
