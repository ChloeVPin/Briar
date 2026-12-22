import type { CSSProperties, ReactNode } from 'react';
import { CheckIcon, ChevronDownIcon } from '@briar-ui/react/icons';
import { Rich } from './rich';

type State = Record<`data-${string}`, string> & { style?: CSSProperties };

/* Drawn with the library's own classes, as the plates are, so that a state can be held. */

const button = (label: ReactNode, state?: State) => (
  <span className="briar-control briar-raised briar-button" {...state}>
    {label}
  </span>
);

const toggle = (state?: State) => (
  <span className="briar-control briar-raised briar-toggle" {...state}>
    Bold
  </span>
);

const box = (state?: State) => (
  <span className="briar-recessed briar-checkbox" {...state}>
    {state && (
      <span className="briar-checkbox-indicator" {...state}>
        <CheckIcon className="briar-checkbox-check" />
      </span>
    )}
  </span>
);

const field = (state?: State) => (
  <span className="briar-control briar-recessed briar-input" {...state} style={{ inlineSize: '4.5rem' }}>
    Briar
  </span>
);

const menu = (
  <>
    View
    <ChevronDownIcon />
  </>
);

/** Each state, the part before it and in it, what happens to the part, and what it is styled by. */
export const states: { name: string; from: ReactNode; to: ReactNode; happens: string; mark: string }[] = [
  {
    name: 'Pressed',
    from: button('Save'),
    to: button('Save', { 'data-pressed': '' }),
    happens: 'A raised part sinks one pixel, loses the shadow under it, and its face darkens',
    mark: '`:active`',
  },
  {
    name: 'On',
    from: toggle(),
    to: toggle({ 'data-pressed': '' }),
    happens: 'The pressed state, kept',
    mark: '`data-pressed`',
  },
  {
    name: 'Popup open',
    from: button(menu),
    to: button(menu, { 'data-popup-open': '' }),
    happens: 'The trigger stays pressed for as long as its popup is open',
    mark: '`data-popup-open`',
  },
  {
    name: 'Checked',
    from: box(),
    to: box({ 'data-checked': '' }),
    happens: 'The well is filled with the accent and becomes raised',
    mark: '`data-checked`',
  },
  {
    name: 'Disabled',
    from: button('Save'),
    to: button('Save', { 'data-disabled': '' }),
    happens: 'The part loses its posture and lies flush, in the colour of the page',
    mark: '`data-disabled`',
  },
  {
    name: 'Focused by the keyboard',
    from: button('Save'),
    to: button('Save', { style: { outlineWidth: 'var(--briar-focus-width)' } }),
    happens: 'A two-pixel ring in the accent, two pixels off the edge',
    mark: '`:focus-visible`',
  },
  {
    name: 'Invalid',
    from: field(),
    to: field({ 'data-invalid': '' }),
    happens: 'The edge takes the danger colour. The posture does not change',
    mark: '`data-invalid`',
  },
];

/** The states, each drawn as the move it is. The drawings are for the eye: the words beside them say the same. */
export function StateTable() {
  return (
    <div className="table-scroll" role="group" aria-label="States">
      <table className="state-table">
        <thead>
          <tr>
            <th scope="col">State</th>
            <th aria-hidden="true">From</th>
            <th aria-hidden="true">To</th>
            <th scope="col">What happens</th>
            <th scope="col" data-holds="word">
              How Base UI marks it
            </th>
          </tr>
        </thead>
        <tbody>
          {states.map((state) => (
            <tr key={state.name}>
              <th scope="row">{state.name}</th>
              <td aria-hidden="true">{state.from}</td>
              <td aria-hidden="true">{state.to}</td>
              <td data-holds="sentence">{state.happens}</td>
              <td data-holds="word">
                <Rich text={state.mark} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
