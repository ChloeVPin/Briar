import type { CSSProperties, ReactNode } from 'react';
import { CheckIcon, CloseIcon, MinusIcon, PlusIcon } from '@briar-ui/react/icons';

type Labelled = { label: string; value: string };

/** All that the narrowest tray has room for, and the same in each, so edges line up down a column. */
const measure: CSSProperties = { inlineSize: '13rem' };

/** The library gives a field its ring when it takes the focus, which a drawing never does. */
const focused: CSSProperties = { outlineWidth: 'var(--briar-focus-width)' };

/** In front of the field it hangs from, so that its shadow falls on it. */
const list: CSSProperties = { position: 'relative', display: 'block', marginBlockStart: '0.25rem' };

/** What has been typed, up to the caret. A browser draws that in a real field, so a drawing brings its own. */
const Typed = ({ children }: { children?: string }) => (
  <span style={{ display: 'flex' }}>
    {children}
    <svg width="1" height="16" fill="currentColor">
      <rect width="1" height="16" />
    </svg>
  </span>
);

const Field = ({ label, value, description, error }: Labelled & { description?: string; error?: string }) => (
  <span className="briar-field" style={{ inlineSize: '100%' }}>
    <span className="briar-field-label">{label}</span>
    <span
      className="briar-control briar-recessed briar-input"
      data-invalid={error ? '' : undefined}
      style={{ inlineSize: '100%' }}
    >
      {value}
    </span>
    {description && <span className="briar-field-description">{description}</span>}
    {error && <span className="briar-field-error">{error}</span>}
  </span>
);

const Digit = ({ next, children }: { next?: boolean; children?: string }) => (
  <span
    className="briar-control briar-recessed briar-input briar-otp-field-input"
    style={{ justifyContent: 'center', ...(next && focused) }}
  >
    {next ? <Typed /> : children}
  </span>
);

const Stepper = ({ label, value }: Labelled) => (
  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
    <span className="briar-field-label">{label}</span>
    <span className="briar-number-field-group">
      <span className="briar-control briar-raised briar-number-field-step">
        <MinusIcon />
      </span>
      <span
        className="briar-control briar-recessed briar-input briar-number-field-input"
        style={{ justifyContent: 'center' }}
      >
        {value}
      </span>
      <span className="briar-control briar-raised briar-number-field-step">
        <PlusIcon />
      </span>
    </span>
  </span>
);

/** On its end, so that it is not taken for a meter or a progress bar. */
const Fader = ({ label, value, at }: Labelled & { at: string }) => (
  <span className="briar-slider" data-orientation="vertical">
    <span className="briar-slider-value">{value}</span>
    <span className="briar-slider-control" style={{ blockSize: '6.5rem' }}>
      <span className="briar-recessed briar-slider-track" style={{ position: 'relative' }}>
        <span
          className="briar-slider-indicator"
          style={{ position: 'absolute', insetBlockEnd: 0, inlineSize: 'inherit', blockSize: at }}
        />
        <span
          className="briar-slider-thumb"
          style={{ position: 'absolute', insetBlockEnd: at, insetInlineStart: '50%', translate: '-50% 50%' }}
        />
      </span>
    </span>
    <span className="briar-field-label">{label}</span>
  </span>
);

/** A progress bar is a meter that moves: the same drawing, under two more names. */
const Bar = ({ label, value, at, moves }: Labelled & { at: string; moves?: boolean }) => (
  <span className={moves ? 'briar-meter briar-progress' : 'briar-meter'} style={{ inlineSize: '100%' }}>
    <span className="briar-field-label">{label}</span>
    <span className="briar-slider-value">{value}</span>
    <span className="briar-recessed briar-meter-track">
      <span
        className={moves ? 'briar-meter-indicator briar-progress-indicator' : 'briar-meter-indicator'}
        style={{ display: 'block', blockSize: 'inherit', inlineSize: at }}
      />
    </span>
  </span>
);

export const fields: Record<string, () => ReactNode> = {
  /* At rest, in use and out of use. */
  input: () => (
    <span style={{ ...measure, display: 'grid', gap: '0.75rem' }}>
      <span className="briar-control briar-recessed briar-input">Dry stone walls</span>
      <span className="briar-control briar-recessed briar-input" style={focused}>
        <Typed>Above the tree</Typed>
      </span>
      <span className="briar-control briar-recessed briar-input" data-disabled="">
        Index
      </span>
    </span>
  ),

  field: () => (
    <span style={measure}>
      <Field label="Title" value="Field notes" description="Printed on the cover." />
    </span>
  ),

  fieldset: () => (
    <span className="briar-fieldset" style={measure}>
      <span className="briar-fieldset-legend">Page size</span>
      <span style={{ display: 'flex', gap: '0.75rem', inlineSize: '100%' }}>
        <Field label="Width" value="170 mm" />
        <Field label="Height" value="240 mm" />
      </span>
    </span>
  ),

  form: () => (
    <span className="briar-form" style={measure}>
      <Field label="Pages" value="62" error="Use a multiple of four." />
      <span className="briar-control briar-raised briar-button" data-variant="primary">
        Send to print
      </span>
    </span>
  ),

  'number-field': () => (
    <span style={{ ...measure, display: 'grid', gap: '0.75rem' }}>
      <Stepper label="Copies" value="3,000" />
      <Stepper label="Pages" value="64" />
    </span>
  ),

  'otp-field': () => (
    <span className="briar-field">
      <span className="briar-field-label">Sign-in code</span>
      <span className="briar-otp-field">
        <Digit>4</Digit>
        <Digit>0</Digit>
        <Digit>7</Digit>
        <Digit next />
        <Digit />
        <Digit />
      </span>
      <span className="briar-field-description">Sent to ada@example.com</span>
    </span>
  ),

  autocomplete: () => (
    <span style={{ inlineSize: '11rem' }}>
      <span
        className="briar-control briar-recessed briar-input briar-combobox-input"
        style={{ inlineSize: '100%', ...focused }}
      >
        <Typed>Hedge</Typed>
      </span>
      <span className="briar-floating briar-popup briar-combobox-popup" style={list}>
        <span className="briar-item">Hedgehogs</span>
        <span className="briar-item">Hedgerows</span>
      </span>
    </span>
  ),

  combobox: () => (
    <span style={measure}>
      <span
        className="briar-control briar-recessed briar-input-group briar-combobox-chips"
        style={{ inlineSize: '100%', ...focused }}
      >
        {['Essays', 'Recipes'].map((section) => (
          <span key={section} className="briar-combobox-chip">
            {section}
            <span className="briar-combobox-chip-remove">
              <CloseIcon />
            </span>
          </span>
        ))}
        <span className="briar-control briar-recessed briar-input briar-combobox-input">
          <Typed>Re</Typed>
        </span>
      </span>
      <span className="briar-floating briar-popup briar-combobox-popup" style={list}>
        <span className="briar-item briar-select-item">
          <span className="briar-item-indicator">
            <CheckIcon />
          </span>
          Recipes
        </span>
        <span className="briar-item briar-select-item" data-highlighted="">
          Reviews
        </span>
      </span>
    </span>
  ),

  /* Columns of one width, so that the tracks are evenly spaced whatever is written over them. */
  slider: () => (
    <span style={{ ...measure, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', justifyItems: 'center' }}>
      <Fader label="Cover" value="250 gsm" at="80%" />
      <Fader label="Text" value="150 gsm" at="40%" />
      <Fader label="Insert" value="100 gsm" at="20%" />
    </span>
  ),

  meter: () => (
    <span style={{ ...measure, display: 'grid', gap: '0.875rem' }}>
      <Bar label="Winter" value="2,730 sold" at="91%" />
      <Bar label="Spring" value="1,830 sold" at="61%" />
      <Bar label="Summer" value="660 sold" at="22%" />
    </span>
  ),

  /* An issue on its way to the printer, page by page. Its cover has the shape of the page, 170 × 240 mm. */
  progress: () => (
    <span style={{ ...measure, display: 'flex', gap: '0.75rem' }}>
      <img
        src="/earth-studies/dunes-thumb.webp"
        width="51"
        height="72"
        alt=""
        loading="lazy"
        style={{ flex: 'none', borderRadius: 'var(--briar-radius-mark)', objectFit: 'cover' }}
      />
      {/* Up by the space over a capital, so that the name starts level with the cover. */}
      <span
        style={{
          flex: 1,
          display: 'grid',
          alignContent: 'space-between',
          justifyItems: 'start',
          marginBlockStart: '-0.1875rem',
        }}
      >
        <Bar moves label="Autumn" value="41 of 64" at="64%" />
        <span className="briar-control briar-raised briar-button">Cancel</span>
      </span>
    </span>
  ),
};
