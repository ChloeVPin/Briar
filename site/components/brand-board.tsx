import { LOCKUP, MARK_GRID, MARK_PATH, markGeometry, petalCentres, WORDMARK_PATH } from '@/content/brand';

/** The mark and the lockup, on the light paper and on the dark. */
export function BrandBoard() {
  return (
    <div className="brand-board">
      {(['light', 'dark'] as const).map((scheme) => (
        <div key={scheme} className="brand-panel" style={{ colorScheme: scheme }}>
          <svg viewBox={`0 0 ${MARK_GRID} ${MARK_GRID}`} className="brand-mark" role="img" aria-label={`The Briar mark on ${scheme} paper`}>
            <path fill="currentColor" d={MARK_PATH} />
          </svg>
          <svg
            viewBox={`0 0 ${LOCKUP.width} ${LOCKUP.height}`}
            className="brand-lockup"
            role="img"
            aria-label={`The Briar lockup on ${scheme} paper`}
          >
            <path fill="currentColor" d={MARK_PATH} />
            <path fill="currentColor" d={WORDMARK_PATH} />
          </svg>
        </div>
      ))}
    </div>
  );
}

/** How the mark is made: five circles on a ring, and a hole. Drawn from the same numbers as the mark. */
export function MarkConstruction() {
  const middle = MARK_GRID / 2;
  const { reach, petal, eye } = markGeometry;
  return (
    <figure className="brand-construction">
      <svg viewBox={`-1 -1 ${MARK_GRID + 2} ${MARK_GRID + 2}`} role="img" aria-label="The mark over the five circles and the eye it is made from">
        <g className="construction-grid">
          {Array.from({ length: MARK_GRID / 4 + 1 }, (_, index) => (
            <g key={index}>
              <line x1={index * 4} y1={0} x2={index * 4} y2={MARK_GRID} />
              <line x1={0} y1={index * 4} x2={MARK_GRID} y2={index * 4} />
            </g>
          ))}
        </g>
        <path className="construction-fill" d={MARK_PATH} />
        <g className="construction-lines">
          <circle cx={middle} cy={middle} r={reach} />
          {petalCentres.map(([x, y], index) => (
            <circle key={index} cx={x} cy={y} r={petal} />
          ))}
          <circle cx={middle} cy={middle} r={eye} />
        </g>
        <g className="construction-points">
          {petalCentres.map(([x, y], index) => (
            <circle key={index} cx={x} cy={y} r={0.35} />
          ))}
          <circle cx={middle} cy={middle} r={0.35} />
        </g>
      </svg>
      <figcaption>
        The 32-unit grid in steps of four. Five circles of radius {petal}, centred {reach} from the middle, and an eye of
        radius {eye}.
      </figcaption>
    </figure>
  );
}
