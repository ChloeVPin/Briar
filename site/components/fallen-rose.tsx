import { geometry } from './rose';

/**
 * The rose with a petal gone, and the petal on the floor, straight under the place it left.
 * Each petal lies over the next one round, as in the whole rose. With the ring broken they
 * are a plain stack, so none has to be drawn in halves.
 */
export function FallenRose() {
  return (
    <div className="fallen" style={geometry} aria-hidden="true">
      <div className="rose">
        <i className="petal" data-turn="1" />
        <i className="petal" data-turn="0" />
        <i className="petal" data-turn="4" />
        <i className="petal" data-turn="3" />
        <i className="rose-eye" />
      </div>
      <i className="disc" />
    </div>
  );
}
