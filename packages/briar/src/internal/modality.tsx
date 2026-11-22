import * as React from 'react';

function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') ref(value);
  else if (ref) (ref as React.MutableRefObject<T | null>).current = value;
}

/** A highlight that has been gone this long is placed afresh instead of travelling. */
const FRESH_AFTER_MS = 80;

/**
 * Internal motion for a list popup: a highlight that travels.
 *
 * Briar's default highlight is a background on the highlighted row, with no transition.
 * When `--briar-internal-motion` is 1, this measures the highlighted row and publishes
 * its box on the popup as `--briar-hl-x/y/w/h`; the stylesheet then draws one block
 * there and moves it with `translate`. The row's own state is untouched, so nothing is
 * delayed for assistive technology. Only the paint travels.
 *
 *  - First appearance, and any return after the pointer has left, is placed in one
 *    frame. Only a move from one row to another travels.
 *  - Arrow keys never travel: `data-briar-keyboard` is set while the keyboard drives.
 *  - With internal motion off this does no measuring and sets no attributes.
 *
 * Everything is written straight to the element. It is paint-only state, and going
 * through React would re-render the popup on every pointer move.
 */
function useTravellingHighlight(elementRef: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const popup = elementRef.current;
    if (!popup || typeof MutationObserver === 'undefined') return undefined;

    let goneAt = performance.now() - FRESH_AFTER_MS * 2;
    let frame = 0;
    let lastRow: HTMLElement | null = null;

    const place = () => {
      // Put the block down without a transition, then arm the transition for the next move.
      popup.setAttribute('data-briar-highlight', 'place');
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (popup.getAttribute('data-briar-highlight') === 'place') popup.setAttribute('data-briar-highlight', 'on');
      });
    };

    const update = () => {
      const enabled = getComputedStyle(popup).getPropertyValue('--briar-internal-motion').trim() === '1';
      if (!enabled) {
        popup.removeAttribute('data-briar-highlight');
        lastRow = null;
        return;
      }
      const row = popup.querySelector<HTMLElement>('.briar-item[data-highlighted]');
      if (!row) {
        if (popup.getAttribute('data-briar-highlight') !== 'off') goneAt = performance.now();
        popup.setAttribute('data-briar-highlight', 'off');
        lastRow = null;
        return;
      }
      const box = popup.getBoundingClientRect();
      const rect = row.getBoundingClientRect();
      const style = popup.style;
      style.setProperty('--briar-hl-x', `${rect.left - box.left - popup.clientLeft + popup.scrollLeft}px`);
      style.setProperty('--briar-hl-y', `${rect.top - box.top - popup.clientTop + popup.scrollTop}px`);
      style.setProperty('--briar-hl-w', `${rect.width}px`);
      style.setProperty('--briar-hl-h', `${rect.height}px`);

      const state = popup.getAttribute('data-briar-highlight');
      const fresh = state === null || (state === 'off' && performance.now() - goneAt > FRESH_AFTER_MS);
      // Only a move from one row to another travels. The same row measured again (the
      // popup was sized, or the list was filtered around it) is put where it now is.
      const moved = lastRow !== null && lastRow !== row && lastRow.isConnected;
      lastRow = row;
      if (fresh || !moved) place();
      else if (state !== 'place') popup.setAttribute('data-briar-highlight', 'on');
    };

    const observer = new MutationObserver(update);
    observer.observe(popup, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-highlighted'],
    });
    // A popup takes its final width after it is positioned, and a select resizes as it
    // lines up with its trigger. Measure again whenever its box changes.
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    resize?.observe(popup);

    // Which device is driving. Listened for on the document, because in a combobox the
    // keys are pressed in the input, outside the popup.
    const doc = popup.ownerDocument;
    const onKey = () => popup.setAttribute('data-briar-keyboard', '');
    const onPointer = () => popup.removeAttribute('data-briar-keyboard');
    doc.addEventListener('keydown', onKey, true);
    doc.addEventListener('pointermove', onPointer, true);
    update();

    return () => {
      observer.disconnect();
      resize?.disconnect();
      doc.removeEventListener('keydown', onKey, true);
      doc.removeEventListener('pointermove', onPointer, true);
      cancelAnimationFrame(frame);
    };
  }, [elementRef]);
}

/**
 * Adds two paint-only behaviours to a list popup: it notes whether the keyboard or the
 * pointer is driving (`data-briar-keyboard`), and it tracks the highlighted row for
 * internal motion.
 */
export function withListBehaviour<C extends React.ElementType>(Component: C): C {
  const WithListBehaviour = React.forwardRef<HTMLElement, Record<string, unknown>>(function WithListBehaviour(props, ref) {
    const elementRef = React.useRef<HTMLElement | null>(null);
    const setRef = React.useCallback(
      (node: HTMLElement | null) => {
        elementRef.current = node;
        assignRef(ref, node);
      },
      [ref],
    );
    useTravellingHighlight(elementRef);

    return React.createElement(Component as React.ElementType, { ...props, ref: setRef });
  });
  WithListBehaviour.displayName = 'Briar(list)';
  return WithListBehaviour as unknown as C;
}
