import { h2, h3, p, table, ul, type Doc } from '../doc';
import { page } from './pages';

/** A principle is a finding, what follows from it, and what that rules out. */
const principle = (number: number, title: string, because: string, so: string, rulesOut: string) => [
  h3(`${number}. ${title}`, `p${number}`),
  ul(`**Because** ${because}`, `**So** ${so}`, `**Rules out** ${rulesOut}`),
];

export const principles: Doc = {
  ...page('principles'),
  description:
    'Briar is built only from interface conventions that have already lasted thirty years or more: a lighting model, visible state and a few glyphs, at low intensity. Ten principles, each with its evidence.',
  lede: 'Component libraries date quickly. Briar is built from what has already lasted: a lighting model, visible state and a few glyphs, at low intensity. Everything else is inherited from the reader’s platform or left out.',
  blocks: [
    h2('problem', 'The problem'),
    p('Each library carries the visual signature of the years it shipped in: glass buttons and reflections, then pure flat with no edges, then soft extrusion, then frosted glass, three times. Apps built on them inherit the date and are restyled every few years.'),
    p('Something was lost on the way. Interfaces of around 2007 to 2012 made it obvious what could be pressed, what could be typed into and what was temporary. Things you press were raised, things you fill were recessed, things that float cast a shadow. The flat era removed the cues along with the kitsch.'),
    p('The bet is that a small set of conventions has survived every change of style since the first graphical interfaces, and that a library built only from those, quietly, will not look tied to a year. In one line: **2010’s grammar, at a tenth of the volume, with nothing that has a name.**'),

    h2('tests', 'Six tests'),
    p('“Timeless” is not a feeling to argue about. It is six tests a design choice has to pass.'),
    table(
      ['Test', 'Question', 'Fails when'],
      [
        ['Survivorship', 'Has this device been in mainstream interfaces for twenty years or more without a break?', 'It appeared with one release of an operating system and left with another'],
        ['Subtraction', 'If it is removed, does the reader lose information?', 'Nothing is harder to find or understand without it'],
        ['Named style', 'Does the effect have a name?', 'It ends in “-morphism”, or a blog post announced it'],
        ['Platform', 'Does it follow the reader’s own settings?', 'It overrides the system’s font, colour scheme, contrast, motion or accent'],
        ['Degradation', 'With shading off, forced colours on and motion reduced, is every control still identifiable?', 'Any state is carried by shadow, blur or animation alone'],
        ['Decade', 'Next to a screenshot from 2010 and one from today, does it sit comfortably beside both?', 'It clearly belongs to one of them'],
      ],
    ),

    h2('lasted', 'What has lasted'),
    p('Conventions present in the earliest documented graphical interfaces, still there in 2010, that came through the flat era and are in use today.'),
    table(
      ['Convention', 'Documented since', 'Note'],
      [
        ['A scrollbar thumb sized to the visible fraction', '1977', 'The thumb survived. Arrows and permanent visibility did not'],
        ['Light from above, shadows falling downward', '1982', 'Stated as a rule for the Mac in 1992 and for Windows in 1995'],
        ['A shadow under floating windows and menus', '1982', 'That it exists is durable. Its softness and size are fashion'],
        ['Using the system’s own typeface', '1984', 'The practice lasts. Each face lasts about a decade'],
        ['A one-pixel outline on controls and floating surfaces', '1987', 'Dropping it was the most criticised part of iOS 7'],
        ['The check mark, the checkbox, the radio dot', '1987', ''],
        ['Disabled items dimmed and left in place', '1987', 'To keep the layout stable'],
        ['The default action visibly distinguished', '1987', 'The treatment varies. The distinction does not'],
        ['The disclosure triangle', '1991', ''],
        ['Immediate, visible feedback to a press', '1992', 'Whether the control sinks, darkens or lifts is fashion'],
        ['Selection as a solid fill with contrasting text, blue by default', '1992', 'The colour has been the user’s to choose for as long'],
        ['A keyboard focus indicator', '1995', 'Now required by WCAG'],
        ['A tooltip after a hover delay', '1995', ''],
        ['Dimming the page behind a modal', 'about 2006', 'The youngest of the set, so the weakest case'],
      ],
    ),
    p('The survivors are three things: a model of light and layers, state made visible, and a small fixed vocabulary of glyphs and behaviours. None of them is a look.'),

    h2('died', 'What did not'),
    p('Gloss and gel lasted eleven to fourteen years, declining throughout. Pinstripes seven. Aero Glass six. Brushed metal four or five. Felt and wood on iOS three to six. Leather and linen on the Mac two. Soft extrusion about two. Every one imitated a material. The median life was about five years and none reached fifteen.'),
    p('Translucency is a special case. It has shipped three times in twenty years and each time was pulled back for legibility, the last within twelve months. It recurs. It does not last.'),
    p('In 2011 the Mac shipped the flattest controls it had had and, in the same release, its heaviest textures. The textures lasted two years. The control conventions carried on. Texture and the depth of a control are separable, and only one of them dated.'),

    h2('cost', 'What flat cost'),
    ul(
      'An eyetracking study of 71 people on nine pairs of real pages found that weak signifiers cost 22% more time and 25% more fixations. The strong versions changed several cues at once, so this supports clear signifiers as a whole, and does not prove shading on its own. [The study](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/)',
      'The cost was uncertainty about what can be clicked, not flatness itself. Flat worked when pages were sparse, layouts conventional and targets high in contrast.',
      'The cheapest remedy on record is a hairline border.',
    ),

    h2('ten', 'Ten principles'),
    ...principle(
      1,
      'Build only from survivors',
      'the conventions that lasted thirty to forty-five years are a lighting model, visible state and a small vocabulary of glyphs, while every surface treatment that imitated a material died within fifteen years, most within five.',
      'every visual device in Briar is on the list above or serves one that is. A new idea is asked how long it has been in continuous use: over twenty-five years is safe as a default, under ten belongs in a theme.',
      'gloss, texture, glass, blur, soft extrusion, and anything introduced with a single release of an operating system.',
    ),
    ...principle(
      2,
      'Every control has an edge',
      'a one-pixel outline has been required since 1987 for a perceptual reason, and weak signifiers measurably slow people down.',
      'every interactive part has a real one-pixel border at rest. Where the edge is the only thing identifying the control (a field, an unchecked checkbox, a switch’s track) it reaches 3:1 against its surroundings.',
      'borderless buttons, text-only actions that look like labels, and controls separated from the page by shadow alone.',
    ),
    ...principle(
      3,
      'One light, from above',
      'downward shadows are the longest-lived visual device on the list, and people read shading by assuming a single light overhead.',
      'highlights sit on top edges, shadows fall straight down, and there are three heights only: on the page, floating, modal.',
      'sideways shadows, highlights that follow the pointer, glows, and more than three elevations.',
    ),
    ...principle(
      4,
      'Depth is an edge and a shadow, never a material',
      'texture and the depth of a control turned out to be separable, and only texture dated.',
      'relief is a border, a gradient of a few percent and a one-pixel shadow. It is one number, and at zero Briar is a complete flat library.',
      'any cue that carries information by shading alone. Forced colours remove shadows and gradients, so they can only ever reinforce.',
    ),
    ...principle(
      5,
      'Surfaces are opaque',
      'translucency has shipped three times in twenty years and been pulled back three times for legibility.',
      'text never sits on a background Briar does not control.',
      'backdrop blur and see-through panels.',
    ),
    ...principle(
      6,
      'State is always visible, and it is a change of posture',
      'pressed, focused, selected, disabled, default and checked have each been shown continuously for thirty years or more.',
      'every state has a distinct appearance, and each is a move between raised, recessed and flush instead of an added decoration. Feedback to a press begins in the same frame.',
      'affordances that appear only on hover, focus rings removed for looks, and states told apart by colour alone.',
    ),
    ...principle(
      7,
      'Use the inherited glyphs unchanged',
      'the check mark, the radio dot, the disclosure triangle and the proportional scroll thumb are thirty-five to forty-five years old and came through the flat era untouched.',
      'Briar draws them plainly.',
      'novel indicators, icons that morph, and scrollbars that hide how much there is to scroll.',
    ),
    ...principle(
      8,
      'Inherit the platform',
      'using the system’s typeface is a practice forty years old while each face lasts about ten, and the accent colour has been the user’s to choose since at least 1992.',
      'the system’s font, its colour scheme, the reader’s settings for motion and contrast, and one accent token that defaults to blue.',
      'a bundled typeface, and a brand colour baked into the base.',
    ),
    ...principle(
      9,
      'Dense, by removing ink and not information',
      'low density was one of the problems observed when Windows 8 was tested with experienced users, and clutter is a failure of design, not a property of information.',
      'controls 28px tall and text at 13px for a pointer, with hit areas that reach 44px for a finger. Space and weight separate regions before rules and boxes do. The edge of a control is information and stays. A divider between regions mostly is not.',
      'padding as a substitute for hierarchy, and cards inside cards.',
    ),
    ...principle(
      10,
      'Frequency decides motion',
      'platform guidance, the behaviour of native menus and practitioners all agree that frequent actions and actions from the keyboard should not animate, and exits are shorter than entrances in every system that tells them apart.',
      'menus, lists and highlights appear in one frame. Dialogs and popovers may make a short entrance from where they were asked for. Everything leaves faster than it came, and leaves in place. Nothing bounces. Under reduced motion travel goes and fades stay.',
      'animation on anything used many times a session, motion on actions from the keyboard, springs that overshoot, and anything over 300 ms that is not following a finger.',
    ),

    h2('honest', 'What is a judgement'),
    p('Not every value has evidence behind it, and it is better to say which.'),
    ul(
      '**The value of the radius.** No corner radius has lasted. Six pixels is a judgement between square and pill, which is why it is a token. That corners nest is geometry and is not a judgement.',
      '**That a pressed button sinks.** Immediate feedback is durable. The direction is not: buttons have also inverted, darkened and lifted. Sinking follows from the posture model, and the travel is one pixel.',
      '**Relief at 0.2.** It was chosen by eye on one display as the lowest step at which raised and recessed are told apart at a glance.',
      '**No hue in the neutrals.** A cast is a way a palette dates, and no hue is the only value that is not a taste. That is an argument, not a finding.',
      '**Shading helps people find controls.** Clear signifiers do. Shading alone is unproven, because the study that is usually cited changed several cues at once.',
    ),

    h2('canon', 'Who said it first'),
    table(
      ['Source', 'Idea', 'What it means here'],
      [
        ['Dieter Rams', 'Long-lasting sits beside understandable in the same list', 'Restraint does not license removing the cues that make a thing explain itself'],
        ['Massimo Vignelli', 'Against fashion. Discipline, few typefaces, few sizes', 'A short fixed scale'],
        ['Jasper Morrison and Naoto Fukasawa', 'The normal form of an object is the result of long selection', 'A button should look like a button. A deviation needs a reason'],
        ['Robert Bringhurst', 'Durability is superiority to fashion. Never compose without a scale', 'One type scale, one unit of rhythm'],
        ['Edward Tufte', 'Clutter is a failure of design, not a property of information', 'Keep the information and mute the ink between it'],
        ['Don Norman', 'What people need is signifiers', 'The flat era removed the signs, not the abilities'],
        ['Bruce Tognazzini', 'Fashion never outranks usability. Acknowledge every click within 50 ms', 'A press is answered in the same frame'],
        ['Apple’s guidelines of 1987 and 1992', 'Perceived stability. Design in black and white first. Keep outlines. Never colour alone', 'These are twenty years older than WCAG'],
        ['Susan Kare', 'Aim to be good, not original', ''],
      ],
    ),
    p('The research notes behind this page, with every source linked and every unverified claim marked, are in the repository’s `design` folder.'),
  ],
};
