# 01 · Brief

## What Briar is

Briar is a component library with the same components, parts and props as
[Base UI v1.9.0](https://github.com/mui/base-ui/tree/v1.9.0), plus a light, opinionated
visual layer. Base UI ships behaviour and accessibility with no styles. Briar ships the
same thing with a finish.

The finish is the product. Everything in this folder exists to make that finish
defensible: each value should trace to evidence, a documented convention, or a recorded
decision, and never to "it looked nice that afternoon".

## The problem

Component libraries date quickly. Each one carries the visual signature of the years it
shipped in: glass buttons and reflections (about 2005 to 2012), pure flat with no edges
(2010 to 2017), soft extrusion (2019 to 2021), frosted glass (2006, 2013, and again in
2025). Apps built on them inherit the date stamp and get restyled every few years.
Dates are from `research/era-and-canon.md`.

Something was also lost on the way. Interfaces from roughly 2007 to 2012 made it obvious
what could be pressed, what could be typed into, and what was temporary. They did it with
physical cues: things you press were raised, things you fill were recessed, things that
float cast a shadow. The flat era removed the cues along with the kitsch.

## The bet

There is a small set of visual and behavioural conventions that has survived every style
change since the first graphical interfaces. If Briar is built only from those, at low
intensity, and inherits everything else from the user's platform, it will not look tied to
a year.

In one line: **2010's grammar, at a tenth of the volume, with nothing that has a name.**

## What "timeless" means here

"Timeless" is not a feeling we argue about. It is six tests a design choice has to pass.

| Test | Question | Fails when |
| --- | --- | --- |
| Survivorship | Has this device been in mainstream interfaces for 20+ years without a break? | It appeared with one OS release and left with another |
| Subtraction | If we remove it, does the user lose information? | Nothing is harder to find or understand without it |
| Named style | Does the effect have a name? | It ends in "-morphism", or a blog post announced it |
| Platform | Does it follow the user's own settings? | It overrides system font, colour scheme, contrast, motion or accent |
| Degradation | With shading off, forced colours on and motion reduced, is every control still identifiable? | Any state is carried by shadow, blur or animation alone |
| Decade | Next to a 2010 screenshot and a 2026 one, does it sit comfortably beside both? | It clearly belongs to one of them |

The survivorship test is the one that needs research. See `research/era-and-canon.md`.

## Scope

- All public components of Base UI v1.9.0. The exact list of components, parts, data
  attributes and CSS variables is in `research/base-ui-1.9.0.md`.
- A token set (colour, type, space, shape, light, motion) expressed as CSS custom
  properties.
- A motion specification: how every surface appears, disappears, and responds to input.
- Light and dark schemes, forced-colours mode, reduced motion, coarse pointers.

## Not in scope

- New behaviour. If Base UI does not do it, Briar does not do it.
- Brand expression. Briar is the neutral base; a product adds its brand on top by
  changing a handful of tokens.
- A visual signature. If someone can identify "a Briar app" from a screenshot, the
  finish is too loud.

## Working method

1. **Research.** Collect what is known: the history, the canon, the perception science,
   and what Base UI exposes.
2. **Hypothesise.** Write each design choice as a claim that could be wrong.
3. **Draw it.** Put the claim on the board as something you can see and press.
4. **Decide.** Record the decision, the evidence, and what would change our mind.

Nothing reaches `06-decisions.md` without passing through all four.

## Success criteria

- Every token and every duration has a line in the decision log explaining why.
- A person who has never seen Briar can tell, without hovering, which things on a
  screen can be pressed, typed into, or dismissed.
- Setting one variable (`relief`) to zero gives a correct flat rendering with no loss
  of information.
- Swapping `@base-ui/react` imports for Briar imports changes nothing but appearance.
