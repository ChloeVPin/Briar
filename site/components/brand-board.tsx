import type { CSSProperties, ReactNode } from 'react';
import { LOCKUP, MARK_GRID, MARK_PATH, markGeometry, markReach, petalCentres, WORDMARK_PATH } from '@/content/brand';
import { Mark } from './mark';
import { Rose } from './rose';

const { reach, petal, eye } = markGeometry;
const MIDDLE = MARK_GRID / 2;

/* The mark stops short of the edges of its grid, and not evenly. What is centred here, or
   measured from, is what can be seen of it. */
const LEFT = MIDDLE - markReach.aside;
const TOP = MIDDLE - markReach.up;
const HEIGHT = markReach.up + markReach.down;

const shapes = {
  mark: { width: MARK_GRID, path: MARK_PATH },
  lockup: { width: LOCKUP.width, path: MARK_PATH + WORDMARK_PATH },
};

const board = [
  ['mark', 'light'],
  ['mark', 'dark'],
  ['lockup', 'dark'],
  ['lockup', 'light'],
] as const;

/** The mark and the lockup, each on a light surface and on a dark one. */
export function BrandBoard() {
  return (
    <div className="tray brand-board">
      {board.map(([name, scheme]) => (
        <div key={name + scheme} style={{ colorScheme: scheme }}>
          <svg
            viewBox={`${LEFT} ${TOP} ${shapes[name].width - LEFT * 2} ${HEIGHT}`}
            data-shape={name}
            role="img"
            aria-label={`The Briar ${name} on a ${scheme} surface`}
          >
            <path fill="currentColor" d={shapes[name].path} />
          </svg>
        </div>
      ))}
    </div>
  );
}

const finishes = {
  'Relief 0': { '--briar-relief': 0 },
  'Relief 1': { '--briar-relief': 1 },
  'Radius 0': { '--briar-radius': '0px' },
};

/** The rose in the finish the page is in, and in three others. */
export function BrandRose() {
  return (
    <div className="brand-rose">
      <Rose />
      <div className="brand-finishes">
        {Object.entries(finishes).map(([name, knobs]) => (
          <figure key={name}>
            <div style={knobs as CSSProperties}>
              <Rose />
            </div>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

const grid = (step: number) =>
  Array.from({ length: MARK_GRID / step + 1 }, (_, index) => `M${index * step} 0V${MARK_GRID}M0 ${index * step}H${MARK_GRID}`).join('');

/** Points, as lines of no length with round ends. */
const points = (...places: (readonly [number, number])[]) => places.map(([x, y]) => `M${x} ${y}h0`).join('');

/** A number in the line it measures. */
function Measure({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <span className="measure" style={{ left: `${(x / MARK_GRID) * 100}%`, top: `${(y / MARK_GRID) * 100}%` }} aria-hidden="true">
      {children}
    </span>
  );
}

/** How the mark is made: five circles on a ring, and a hole. Drawn from the same numbers as the mark. */
export function MarkConstruction() {
  const [top, ...others] = petalCentres;
  return (
    <div className="tray brand-drawing">
      <div>
        <svg
          viewBox={`0 0 ${MARK_GRID} ${MARK_GRID}`}
          role="img"
          aria-label={`Five circles of radius ${petal}, each ${reach} from the middle of a grid of ${MARK_GRID} units, and an eye of radius ${eye}`}
        >
          {/* Every fourth line is drawn twice, which makes it darker. */}
          <path className="drawing-grid" d={grid(1)} />
          <path className="drawing-grid" d={grid(4)} />
          <path className="drawing-face" d={MARK_PATH} />
          <g className="drawing-guide">
            <circle cx={MIDDLE} cy={MIDDLE} r={reach} strokeDasharray="2 4" />
            {petalCentres.map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r={petal} />
            ))}
          </g>
          <path className="drawing-outline" d={MARK_PATH} />
          <path className="drawing-point" d={points(...others)} />
          <path className="drawing-measure" d={`M${MIDDLE + eye} ${MIDDLE}H${MIDDLE}V${TOP}`} />
          <path className="drawing-measure drawing-point" d={points([MIDDLE, MIDDLE], top, [MIDDLE, TOP], [MIDDLE + eye, MIDDLE])} />
        </svg>
        <Measure x={MIDDLE} y={TOP + petal / 2}>
          {petal}
        </Measure>
        {/* Halfway along what can be seen of its line. The rest of it is in the eye. */}
        <Measure x={MIDDLE} y={(top[1] + MIDDLE - eye) / 2}>
          {reach}
        </Measure>
        <Measure x={MIDDLE + eye / 2} y={MIDDLE}>
          {eye}
        </Measure>
      </div>
    </div>
  );
}

/** The room the lockup needs: the width of the eye, on every side. */
function ClearSpace() {
  const room = eye * 2;
  const right = LOCKUP.width - LEFT;
  const bottom = TOP + HEIGHT;
  const [x, y, width, height] = [LEFT - room, TOP - room, right - LEFT + room * 2, HEIGHT + room * 2];
  const corners = [LEFT - eye, right + eye].flatMap((cx) => [TOP - eye, bottom + eye].map((cy) => ({ cx, cy })));
  return (
    <div className="tray brand-drawing">
      <svg viewBox={`${x} ${y} ${width} ${height}`} role="img" aria-label="The lockup, with the width of its eye left clear on every side">
        <rect className="drawing-face" x={x} y={y} width={width} height={height} />
        <path className="drawing-guide" d={`M${LEFT} ${y}v${height}M${right} ${y}v${height}M${x} ${TOP}h${width}M${x} ${bottom}h${width}`} />
        <path fill="currentColor" d={shapes.lockup.path} />
        {/* Smaller by half their line, so it is their outer edge that is the width of the eye. */}
        {[{ cx: MIDDLE, cy: MIDDLE }, ...corners].map((place) => (
          <circle key={`${place.cx} ${place.cy}`} className="drawing-measure" {...place} r={eye - 0.2} />
        ))}
      </svg>
    </div>
  );
}

/** How much room to leave, and the smallest that either is drawn, at that size. */
export function SpaceAndSize() {
  return (
    <div className="brand-row">
      <ClearSpace />
      {Object.entries(shapes).map(([name, { width, path }]) => (
        <figure key={name}>
          <div className="brand-cell">
            <svg viewBox={`0 0 ${width} ${MARK_GRID}`} width={width / 2} height={MARK_GRID / 2} aria-hidden="true">
              <path fill="currentColor" d={path} />
            </svg>
          </div>
          <figcaption>The {name} at 16px</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** What is wrong with each has been done to it. */
const wrongs = {
  turned: <Mark />,
  shaded: (
    <svg viewBox={`0 0 ${MARK_GRID} ${MARK_GRID}`}>
      <linearGradient id="wrong" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="currentColor" stopOpacity="0.35" />
        <stop offset="1" stopColor="currentColor" />
      </linearGradient>
      <path fill="url(#wrong)" d={MARK_PATH} />
    </svg>
  ),
  filled: (
    <svg viewBox={`0 0 ${MARK_GRID} ${MARK_GRID}`}>
      <path fill="currentColor" d={MARK_PATH.slice(0, MARK_PATH.indexOf('Z') + 1)} />
    </svg>
  ),
  retyped: (
    <>
      <Mark /> Briar
    </>
  ),
};

/** What not to do, done. */
export function BrandWrongs({ captions }: { captions: readonly (readonly [keyof typeof wrongs, string])[] }) {
  return (
    <div className="brand-row brand-wrongs">
      {captions.map(([name, caption]) => (
        <figure key={name}>
          <div className="brand-cell" data-wrong={name} aria-hidden="true">
            {wrongs[name]}
          </div>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
