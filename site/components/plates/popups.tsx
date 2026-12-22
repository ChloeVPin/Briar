import type { CSSProperties, ReactNode } from 'react';
import { ArrowUpRightIcon, ChevronDownIcon, ChevronRightIcon, CloseIcon, CopyIcon, SearchIcon } from '@briar-ui/react/icons';

/** A dialog is fixed to the middle of the window. Here it stands in the middle of the tray. */
const modal: CSSProperties = { position: 'static', inlineSize: '14rem', translate: 'none' };

/** The buttons at the foot of a dialog. */
const answers: CSSProperties = { display: 'flex', justifyContent: 'end', gap: '0.5rem', marginBlockStart: '0.75rem' };

/** 4px under its trigger, which sinks by one while it is open. */
const hanging: CSSProperties = { display: 'grid', gap: 'calc(0.25rem + 1px * var(--briar-travel))' };

export const popups: Record<string, () => ReactNode> = {
  menu: () => (
    <span style={{ ...hanging, justifyItems: 'start' }}>
      <span className="briar-control briar-raised briar-menu-trigger" data-popup-open="">
        Options
        <ChevronDownIcon />
      </span>
      <span className="briar-floating briar-popup briar-menu-popup" style={{ display: 'block', minInlineSize: '10rem' }}>
        <span className="briar-item">Rename</span>
        <span className="briar-item" data-highlighted="">
          Duplicate
        </span>
        <span className="briar-item briar-submenu-trigger">
          Share
          <ChevronRightIcon className="briar-submenu-chevron" />
        </span>
        <span className="briar-popup-separator" style={{ display: 'block' }} />
        <span className="briar-item">Archive</span>
      </span>
    </span>
  ),

  /* The corner of the menu is the point that was pressed, on the picture it is about. */
  'context-menu': () => (
    <span style={{ position: 'relative', display: 'block', inlineSize: '13rem', blockSize: '9.5rem' }}>
      <img
        className="briar-context-menu-trigger"
        src="/earth-studies/fans-thumb.webp"
        width="120"
        height="77"
        alt=""
        loading="lazy"
        style={{ display: 'block', borderRadius: 'var(--briar-radius)' }}
      />
      <span className="briar-floating briar-popup briar-menu-popup" style={{ position: 'absolute', insetBlockEnd: 0, insetInlineEnd: 0 }}>
        <span className="briar-item">Copy</span>
        <span className="briar-item">Replace…</span>
        <span className="briar-item">Crop</span>
        <span className="briar-popup-separator" style={{ display: 'block' }} />
        <span className="briar-item">Remove</span>
      </span>
    </span>
  ),

  dialog: () => (
    <span className="briar-floating briar-dialog-popup" style={modal}>
      <span className="briar-dialog-title">Rename issue</span>
      <span className="briar-control briar-recessed briar-input" style={{ marginBlockStart: '0.625rem' }}>
        Spring
      </span>
      <span style={answers}>
        <span className="briar-control briar-raised briar-dialog-close">Cancel</span>
        <span className="briar-control briar-raised briar-button" data-variant="primary">
          Rename
        </span>
      </span>
    </span>
  ),

  'alert-dialog': () => (
    <span className="briar-floating briar-dialog-popup" style={modal}>
      <span className="briar-dialog-title">Delete Summer?</span>
      <span className="briar-dialog-description">The issue and its 64 pages can’t be brought back.</span>
      <span style={answers}>
        <span className="briar-control briar-raised briar-dialog-close">Cancel</span>
        <span className="briar-control briar-raised briar-dialog-close" data-variant="danger">
          Delete
        </span>
      </span>
    </span>
  ),

  /* A sheet is fixed to the edge of the window and runs a little past it. Here that edge is the tray's. */
  drawer: () => (
    <span className="briar-floating briar-drawer-popup" style={{ position: 'absolute', maxInlineSize: '14rem' }}>
      <span className="briar-drawer-content">
        <span className="briar-dialog-title">Oxbow lake</span>
        <span className="briar-dialog-description">A bend the river has cut off and left behind.</span>
      </span>
    </span>
  ),

  popover: () => (
    <span style={{ ...hanging, justifyItems: 'center' }}>
      <span className="briar-control briar-raised briar-popover-trigger" data-popup-open="">
        Aa
      </span>
      <span className="briar-floating briar-popup briar-popover-popup" style={{ display: 'block' }}>
        <span className="briar-slider" style={{ inlineSize: '10.5rem' }}>
          <span className="briar-field-label">Text size</span>
          <span className="briar-slider-value">110%</span>
          <span className="briar-slider-control">
            <span className="briar-recessed briar-slider-track" style={{ position: 'relative' }}>
              <span className="briar-slider-indicator" style={{ display: 'block', blockSize: 'inherit', inlineSize: '45%' }} />
              <span
                className="briar-slider-thumb"
                style={{ position: 'absolute', insetBlockStart: '50%', insetInlineStart: '45%', translate: '-50% -50%' }}
              />
            </span>
          </span>
        </span>
      </span>
    </span>
  ),

  'preview-card': () => (
    <span style={{ display: 'grid', justifyItems: 'center', gap: '0.375rem' }}>
      <span>
        From the{' '}
        <span className="briar-preview-card-trigger" data-popup-open="">
          Spring issue
        </span>
        , page 12
      </span>
      <span
        className="briar-floating briar-popup briar-popover-popup briar-preview-card-popup"
        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', inlineSize: '13rem' }}
      >
        <img
          src="/earth-studies/delta-thumb.webp"
          width="56"
          height="56"
          alt=""
          loading="lazy"
          style={{ flex: 'none', borderRadius: 'var(--briar-radius-mark)', objectFit: 'cover' }}
        />
        <span style={{ display: 'grid', gap: '0.125rem' }}>
          <span className="briar-popover-title">Spring</span>
          <span className="briar-popover-description">Rivers and deltas, seen from orbit.</span>
        </span>
      </span>
    </span>
  ),

  tooltip: () => (
    <span style={{ display: 'grid', justifyItems: 'center', gap: '0.375rem' }}>
      <span className="briar-floating briar-tooltip-popup">Copy link</span>
      <span style={{ display: 'flex', gap: '0.5rem' }}>
        <span className="briar-control briar-raised briar-tooltip-trigger" data-icon-only="">
          <SearchIcon />
        </span>
        <span className="briar-control briar-raised briar-tooltip-trigger" data-icon-only="" data-popup-open="">
          <CopyIcon />
        </span>
        <span className="briar-control briar-raised briar-tooltip-trigger" data-icon-only="">
          <ArrowUpRightIcon />
        </span>
      </span>
    </span>
  ),

  /* Toasts stand in a column in the corner, each one whole and the newest at the foot. */
  toast: () => (
    <span className="briar-toast-viewport" style={{ position: 'absolute', display: 'grid', gap: '0.5rem', inlineSize: '13rem' }}>
      {[{ title: 'Link copied' }, { title: 'Autumn sent to print', description: 'Copies arrive on Friday.' }].map((toast) => (
        <span key={toast.title} className="briar-floating briar-toast" style={{ position: 'relative' }}>
          <span className="briar-toast-content">
            <span className="briar-toast-title">{toast.title}</span>
            {toast.description && <span className="briar-toast-description">{toast.description}</span>}
            <span className="briar-control briar-raised briar-toast-close" data-variant="ghost" data-icon-only="" data-size="sm">
              <CloseIcon />
            </span>
          </span>
        </span>
      ))}
    </span>
  ),
};
