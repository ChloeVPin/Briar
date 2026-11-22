import { tokenColour, tokenValue } from '@/lib/colour';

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
  ['ink', 'Text'],
  ['ink-2', 'Secondary text'],
  ['ink-3', 'Placeholders and disabled labels'],
  ['accent', 'Selection, checked state, the default action, the focus ring'],
  ['accent-ink', 'Links, and text in the accent'],
  ['danger', 'Destructive actions'],
  ['danger-ink', 'Error text, and the edge of an invalid field'],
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

const Chip = ({ colour }: { colour: string }) => <span className="chip" style={{ backgroundColor: colour }} />;

/** Every colour token in both schemes, drawn in the colour it names. */
export function Swatches() {
  return (
    <div className="table-scroll">
      <table className="swatches">
        <thead>
          <tr>
            <th>Token</th>
            <th>Light</th>
            <th>Dark</th>
            <th>Used for</th>
          </tr>
        </thead>
        <tbody>
          {roleRows.map((row) => (
            <tr key={row.token}>
              <td>
                <code>--briar-{row.token}</code>
              </td>
              <td>
                <Chip colour={row.light.seen} />
                {row.light.written}
              </td>
              <td>
                <Chip colour={row.dark.seen} />
                {row.dark.written}
              </td>
              <td>{row.use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
