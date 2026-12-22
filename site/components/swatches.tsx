import { tokenColour, tokenValue } from '@/lib/colour';
import { contrast, parseColour, type Scheme } from '../../packages/briar/scripts/lib/contrast';

export const roles: [token: string, use: string][] = [
  ['page', 'The surface everything sits on'],
  ['raised', 'Faces of raised parts'],
  ['well', 'Floors of recessed parts'],
  ['float', 'Floating surfaces'],
  ['edge', 'Borders of raised parts'],
  ['edge-strong', 'A raised edge under the pointer'],
  ['well-edge', 'Borders of recessed parts'],
  ['float-edge', 'The hairline round a floating part'],
  ['rule', 'Hairlines between regions'],
  ['press', 'The tint over a pressed face'],
  ['ink', 'Text'],
  ['ink-2', 'Secondary text, and the placeholder of a select'],
  ['ink-3', 'Placeholders in fields, and disabled labels'],
  ['accent', 'Selection, checked state, the primary button, the focus ring'],
  ['on-accent', 'Text and glyphs on the accent'],
  ['accent-ink', 'For your own links, and text in the accent. No part uses it'],
  ['danger', 'Destructive actions'],
  ['on-danger', 'Text on the danger colour'],
  ['danger-ink', 'Error text, and the edge of an invalid field'],
  ['scrim', 'The shade over the page behind a dialog'],
];

/** `rgb(0 0 0 / 0.14)` reads better as "black at 14%". */
function spoken(value: string) {
  const tint = /^rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)$/.exec(value);
  if (!tint) return value;
  const name = tint[1] === '0' ? 'black' : tint[1] === '255' ? 'white' : `rgb(${tint[1]} ${tint[2]} ${tint[3]})`;
  return `${name} at ${Math.round(Number(tint[4]) * 100)}%`;
}

export const roleRows = roles.map(([token, use]) => ({
  token,
  use,
  light: { seen: tokenColour(token, 'light'), written: spoken(tokenValue(token, 'light')) },
  dark: { seen: tokenColour(token, 'dark'), written: spoken(tokenValue(token, 'dark')) },
}));

const white = parseColour('#ffffff');

/** White on anything it can be read on, and black on the rest. One of them always reaches 4.5:1. */
const inkOn = (colour: string) => (contrast(parseColour(colour), white) >= 4.5 ? '#ffffff' : '#000000');

/** A colour with its value written on it, standing on the page of the scheme it belongs to. */
function Chip({ scheme, colour }: { scheme: Scheme; colour: { seen: string; written: string } }) {
  return (
    <div className="swatch-page" data-scheme={scheme}>
      <span className="chip" style={{ backgroundColor: colour.seen, color: inkOn(colour.seen) }}>
        <span className="swatch-scheme">{scheme === 'light' ? 'Light' : 'Dark'}</span> {colour.written}
      </span>
    </div>
  );
}

/** Every colour token in both schemes. */
export function Swatches() {
  return (
    <div className="swatches">
      <div className="swatch-head" aria-hidden="true">
        <span data-scheme="light">Light</span>
        <span data-scheme="dark">Dark</span>
      </div>
      <ul className="plain-list">
        {roleRows.map((row) => (
          <li key={row.token} className="swatch">
            <div className="swatch-name">
              <code>--briar-{row.token}</code>
              <span>{row.use}</span>
            </div>
            <Chip scheme="light" colour={row.light} />
            <Chip scheme="dark" colour={row.dark} />
          </li>
        ))}
      </ul>
    </div>
  );
}
