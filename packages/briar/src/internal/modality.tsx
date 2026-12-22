import * as React from 'react';

const STATE = 'data-briar-highlight';
const KEYBOARD = 'data-briar-keyboard';

/**
 * A highlight that travels. The stylesheet draws one block at `--briar-hl-x/y/w/h` and
 * moves it with `translate`; this measures the highlighted row and writes them. The row's
 * own state is untouched, so nothing is delayed for assistive technology.
 *
 * Only a move from one row to another travels. The first highlight, a return after the
 * pointer has left, and the same row measured again are put where they are ('place') and
 * the transition is armed ('on') a frame later. Arrow keys never travel.
 *
 * Everything is written straight to the element: it is paint-only state, and going
 * through React would render the popup again on every pointer move.
 */
export function follow(popup: HTMLElement): () => void {
  let frame = 0;
  let last: HTMLElement | null = null;

  const update = () => {
    const row = popup.querySelector<HTMLElement>('.briar-item[data-highlighted]:not([data-disabled])');
    if (row) {
      const box = popup.getBoundingClientRect();
      const rect = row.getBoundingClientRect();
      const write = (name: string, value: number) => popup.style.setProperty(`--briar-hl-${name}`, `${value}px`);
      write('x', rect.left - box.left - popup.clientLeft + popup.scrollLeft);
      write('y', rect.top - box.top - popup.clientTop + popup.scrollTop);
      write('w', rect.width);
      write('h', rect.height);
      if (!last || last === row || !last.isConnected) {
        popup.setAttribute(STATE, 'place');
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          if (popup.getAttribute(STATE) === 'place') popup.setAttribute(STATE, 'on');
        });
      }
    } else popup.setAttribute(STATE, 'off');
    last = row;
  };

  const rows = new MutationObserver(update);
  rows.observe(popup, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-highlighted'] });
  // A popup takes its final width after it is positioned, and a select resizes as it lines
  // up with its trigger. Measure again whenever its box changes.
  const size = new ResizeObserver(update);
  size.observe(popup);
  // On the document, because in a combobox the keys are pressed in the input.
  const keyboard = () => popup.setAttribute(KEYBOARD, '');
  const pointer = () => popup.removeAttribute(KEYBOARD);
  const doc = popup.ownerDocument;
  doc.addEventListener('keydown', keyboard, true);
  doc.addEventListener('pointermove', pointer, true);
  update();

  return () => {
    rows.disconnect();
    size.disconnect();
    doc.removeEventListener('keydown', keyboard, true);
    doc.removeEventListener('pointermove', pointer, true);
    cancelAnimationFrame(frame);
    pointer();
    popup.removeAttribute(STATE);
  };
}

/**
 * Follows the highlight of a list popup while `--briar-internal-motion` is 1 on it. The
 * token is read when the popup opens. While it is 0, the default, a popup is not measured,
 * listened to or marked in any way.
 */
export function useTravellingHighlight(ref: React.Ref<HTMLElement>) {
  const popup = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const element = popup.current;
    if (!element) return undefined;
    let stop: (() => void) | null = null;
    const arm = () => {
      stop?.();
      const on = getComputedStyle(element).getPropertyValue('--briar-internal-motion').trim() === '1';
      stop = on ? follow(element) : null;
    };
    const opened = new MutationObserver(() => element.hasAttribute('data-open') && arm());
    opened.observe(element, { attributeFilter: ['data-open'] });
    arm();
    return () => {
      opened.disconnect();
      stop?.();
    };
  }, []);

  return React.useCallback(
    (node: HTMLElement | null) => {
      popup.current = node;
      if (typeof ref === 'function') return ref(node);
      if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node;
      return undefined;
    },
    [ref],
  );
}
