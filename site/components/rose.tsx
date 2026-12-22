import type { CSSProperties } from 'react';
import { markGeometry } from '@/content/brand';

const { reach, petal, eye } = markGeometry;

/** The mark's three numbers, handed to the stylesheet. One unit is a 28th of the rose's width. */
export const geometry = { '--reach': reach, '--petal': petal, '--eye': eye } as CSSProperties;

/**
 * The mark, built the way a button is: five raised petals about a recessed eye. It is
 * drawn by `styles/rose.css` from Briar's own tokens, so relief raises and flattens it and
 * a smaller radius squares it off, with no image and no script.
 *
 * Each petal lies over the next one round. The last has to lie over the first as well, so
 * it is drawn in two halves, one under the others and one over them.
 */
export function Rose() {
  return (
    <div className="rose" style={geometry} aria-hidden="true">
      <i className="petal" data-turn="4" data-half="under" />
      <i className="petal" data-turn="3" />
      <i className="petal" data-turn="2" />
      <i className="petal" data-turn="1" />
      <i className="petal" data-turn="0" />
      <i className="petal" data-turn="4" data-half="over" />
      <i className="rose-eye" />
    </div>
  );
}
