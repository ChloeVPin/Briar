import type { CSSProperties, ReactNode } from 'react';
import { CheckIcon, ChevronsUpDownIcon, MinusIcon, PlusIcon, SearchIcon } from '@briar-ui/react/icons';

/** Parts in columns, so that their edges line up from row to row. */
const grid = (columns: string, gap = '0.5rem'): CSSProperties => ({ display: 'grid', gridTemplateColumns: columns, gap });

/** In front of what it hangs from, so that its shadow falls on it. */
const hanging: CSSProperties = { position: 'relative', display: 'block' };

/** Side by side: a box and its label, or one button and the next. */
const row: CSSProperties = { display: 'flex', gap: '0.5rem' };

/** A setting: its name at one end of the row and its switch at the other. */
const setting: CSSProperties = { display: 'flex', justifyContent: 'space-between' };

const marks = {
  checked: <CheckIcon className="briar-checkbox-check" />,
  indeterminate: <MinusIcon className="briar-checkbox-dash" />,
};

const Checkbox = ({ state, children }: { state?: keyof typeof marks; children: ReactNode }) => {
  const is = state && { [`data-${state}`]: '' };
  return (
    <span style={row}>
      <span className="briar-recessed briar-checkbox" {...is}>
        {state && (
          <span className="briar-checkbox-indicator" {...is}>
            {marks[state]}
          </span>
        )}
      </span>
      {children}
    </span>
  );
};

const Switch = ({ on }: { on?: boolean }) => (
  <span className="briar-recessed briar-switch" data-checked={on ? '' : undefined}>
    <span className="briar-switch-thumb" data-checked={on ? '' : undefined} />
  </span>
);

const Toggle = ({ on, children }: { on?: boolean; children: ReactNode }) => (
  <span className="briar-control briar-raised briar-toggle" data-pressed={on ? '' : undefined}>
    {children}
  </span>
);

/** Lines of text too small to read, three pixels apart. The last may stop short. */
const lines = (x: number, y: number, width: number, count: number, last = width) =>
  Array.from({ length: count }, (_, line) => `M${x} ${y + line * 3}h${line < count - 1 ? width : last}`).join('');

const edge = '1px solid var(--briar-edge)';

/** Two facing pages in the shape of 170 × 240 mm. One picture lies across both, with the fold through it. */
const Spread = () => (
  <span
    style={{
      position: 'relative',
      overflow: 'hidden',
      border: edge,
      borderRadius: 'var(--briar-radius-mark)',
      backgroundColor: 'var(--briar-float)',
    }}
  >
    <img
      src="/earth-studies/fans-thumb.webp"
      width="119"
      height="45"
      alt=""
      loading="lazy"
      style={{ display: 'block', objectFit: 'cover' }}
    />
    <svg width="119" height="39" fill="none" stroke="currentColor" style={{ display: 'block' }}>
      <path strokeWidth="3" d="M7 8.5h32M7 13.5h20" />
      <path
        opacity="0.45"
        d={lines(7, 19.5, 45, 5, 25) + lines(67, 7.5, 20, 4, 12) + lines(67, 19.5, 20, 5) + lines(92, 7.5, 20, 9, 10)}
      />
    </svg>
    <span style={{ position: 'absolute', insetBlock: 0, insetInlineStart: 59, borderInlineStart: edge }} />
  </span>
);

export const actions: Record<string, () => ReactNode> = {
  button: () => (
    <span style={grid('auto auto')}>
      <span className="briar-control briar-raised briar-button">
        <PlusIcon />
        New issue
      </span>
      <span className="briar-control briar-raised briar-button" data-variant="primary">
        Publish
      </span>
      <span className="briar-control briar-raised briar-button">Cancel</span>
      <span className="briar-control briar-raised briar-button" data-variant="danger">
        Delete
      </span>
    </span>
  ),

  /* Each as wide as its word. In even columns they would look like one control, which is what a toggle group is. */
  toggle: () => (
    <span className="briar-fieldset">
      <span className="briar-fieldset-legend">Email me about</span>
      <span style={grid('auto')}>
        <span style={row}>
          <Toggle on>Rivers</Toggle>
          <Toggle>Dry stone walls</Toggle>
        </span>
        <span style={row}>
          <Toggle>Birds</Toggle>
          <Toggle on>Recipes</Toggle>
          <Toggle>Maps</Toggle>
        </span>
      </span>
    </span>
  ),

  /* Under the strip is what it chose. The contents in Collapsible put “Above the tree line” on page 28. */
  'toggle-group': () => (
    <span style={{ ...grid('auto', '0.75rem'), justifyItems: 'center' }}>
      <span className="briar-toggle-group">
        <Toggle>Cover</Toggle>
        <Toggle on>Spreads</Toggle>
        <Toggle>Pages</Toggle>
      </span>
      <span style={{ ...grid('auto', '0.25rem'), justifyItems: 'center' }}>
        <Spread />
        <span style={{ color: 'var(--briar-ink-2)' }}>28–29</span>
      </span>
    </span>
  ),

  toolbar: () => (
    <span className="briar-toolbar">
      <span className="briar-control briar-raised briar-toggle briar-toolbar-button" data-variant="ghost" data-pressed="">
        Bold
      </span>
      <span className="briar-control briar-raised briar-toggle briar-toolbar-button" data-variant="ghost">
        Italic
      </span>
      <span className="briar-toolbar-separator" data-orientation="vertical" />
      <span className="briar-control briar-recessed briar-input briar-toolbar-input" style={{ inlineSize: '3rem' }}>
        9 pt
      </span>
      <span className="briar-toolbar-separator" data-orientation="vertical" />
      <span className="briar-control briar-raised briar-toolbar-button" data-variant="ghost" data-icon-only="">
        <SearchIcon />
      </span>
    </span>
  ),

  /* The titles are the columns, so the menu hangs from its own without knowing how wide the first is. */
  menubar: () => (
    <span style={grid('repeat(4, max-content)', '0.25rem 0')}>
      <span className="briar-menubar" style={{ display: 'contents' }}>
        <span className="briar-control briar-raised briar-menu-trigger">File</span>
        <span className="briar-control briar-raised briar-menu-trigger" data-popup-open="">
          Page
        </span>
        <span className="briar-control briar-raised briar-menu-trigger">View</span>
        <span className="briar-control briar-raised briar-menu-trigger">Help</span>
      </span>
      <span
        className="briar-floating briar-popup briar-menu-popup"
        style={{ ...hanging, gridColumn: '2 / -1', justifySelf: 'start' }}
      >
        <span className="briar-item">Insert…</span>
        <span className="briar-item">Move…</span>
        <span className="briar-item" data-highlighted="">
          Rotate
        </span>
      </span>
    </span>
  ),

  select: () => (
    <span style={{ inlineSize: '11rem' }}>
      <span className="briar-control briar-raised briar-select-trigger" data-popup-open="" style={{ inlineSize: '100%' }}>
        <span className="briar-select-value">Quarterly</span>
        <span className="briar-select-icon">
          <ChevronsUpDownIcon />
        </span>
      </span>
      {/* An open trigger sinks by a pixel, and the list goes down with it. */}
      <span
        className="briar-floating briar-popup briar-select-popup"
        style={{ ...hanging, insetBlockStart: 'calc(1px * var(--briar-travel))', marginBlockStart: '0.25rem' }}
      >
        <span className="briar-item briar-select-item">
          <span className="briar-item-text">Monthly</span>
        </span>
        <span className="briar-item briar-select-item" data-highlighted="">
          <span className="briar-item-indicator">
            <CheckIcon />
          </span>
          <span className="briar-item-text">Quarterly</span>
        </span>
        <span className="briar-item briar-select-item">
          <span className="briar-item-text">Yearly</span>
        </span>
      </span>
    </span>
  ),

  switch: () => (
    <span style={{ display: 'grid', gap: '0.625rem', inlineSize: '11rem' }}>
      <span style={setting}>
        New issues
        <Switch on />
      </span>
      <span className="briar-separator" />
      <span style={setting}>
        Comments
        <Switch />
      </span>
    </span>
  ),

  /* An odd height, so that on the tray each box falls on whole pixels and is level with its label. */
  checkbox: () => (
    <span style={grid('auto auto', '0.8125rem 1.5rem')}>
      <Checkbox state="checked">Print</Checkbox>
      <Checkbox state="checked">Web</Checkbox>
      <Checkbox>Audio</Checkbox>
      <Checkbox>Braille</Checkbox>
    </span>
  ),

  'checkbox-group': () => (
    <span className="briar-checkbox-group">
      <Checkbox state="indeterminate">Field notes</Checkbox>
      {/* In by a box and the gap after it, so that they stand under their parent's name. */}
      <span className="briar-checkbox-group" style={{ marginInlineStart: '1.5rem' }}>
        <Checkbox state="checked">Spring</Checkbox>
        <Checkbox>Summer</Checkbox>
      </span>
    </span>
  ),

  radio: () => (
    <span className="briar-fieldset">
      <span className="briar-fieldset-legend">Paper</span>
      <span className="briar-radio-group">
        <span style={row}>
          <span className="briar-recessed briar-radio" data-checked="">
            <span className="briar-radio-indicator" data-checked="" />
          </span>
          Uncoated
        </span>
        <span style={row}>
          <span className="briar-recessed briar-radio" />
          Silk
        </span>
        <span style={row}>
          <span className="briar-recessed briar-radio" />
          Gloss
        </span>
      </span>
    </span>
  ),
};
