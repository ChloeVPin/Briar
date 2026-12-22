import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { LOCKUP, MARK_GRID, MARK_PATH, markGeometry, markReach, petalCentres, WORDMARK_PATH } from '@/content/brand';
import { site } from '@/content/site';
import { tokenColour } from '@/lib/colour';

/**
 * The image a link to the site is shared with: a few large words on the left and the rose on
 * the right, as on the first screen of the home page. The home page's shows the rose whole.
 * Every other page's names the page, and its rose is closer and runs off the edge.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const { width: W, height: H } = ogSize;
const MARGIN = 56;

const ink = tokenColour('ink', 'light');
const quiet = tokenColour('ink-2', 'light');
const page = tokenColour('page', 'light');

const { petals, petal, eye } = markGeometry;
const { up: UP, down: DOWN, aside: ASIDE } = markReach;

/** How far down the eye is when the rose stands in the middle of the image. The words are centred on it. */
const axis = (unit: number) => H / 2 + ((UP - DOWN) / 2) * unit;

/** Where a rose goes: how far along its eye is, and how many pixels there are to a unit. */
interface Place {
  cx: number;
  unit: number;
}

/** The rose, by the recipe in `styles/rose.css`. */
function rose({ cx, unit }: Place) {
  /* The image is mostly seen at under half its size, so it has a little more relief than a
     page does, and a line of two pixels, to have one left. */
  const relief = 0.3;
  const line = 2;
  const cy = axis(unit);
  const r = petal * unit;
  const places = petalCentres.map(([x, y]) => ({ cx: cx + (x - MARK_GRID / 2) * unit, cy: cy + (y - MARK_GRID / 2) * unit }));
  const first = places[0];
  const last = places[petals - 1];

  const shadow = (at: typeof first, clip?: string) => (
    <g key={`shadow ${at.cx}`} clipPath={clip}>
      <circle cx={at.cx} cy={at.cy + unit * 0.5} r={r} fillOpacity={relief * 0.34} filter="url(#far)" />
      <circle cx={at.cx} cy={at.cy + unit * 0.1} r={r} fillOpacity={relief * 0.3} filter="url(#near)" />
    </g>
  );
  const face = (at: typeof first, clip?: string) => (
    <g key={`face ${at.cx}`} clipPath={clip}>
      <circle {...at} r={r} fill={tokenColour('raised', 'light')} />
      <circle {...at} r={r - line / 2} fill="url(#shade)" stroke={tokenColour('edge-strong', 'light')} strokeWidth={line} />
    </g>
  );

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', left: 0, top: 0 }}>
      <defs>
        {/* The stylesheet's gradient bends at 76%. This one is told where to be along the way. */}
        <linearGradient id="shade" x1={0} y1={0} x2={0} y2={1}>
          {[0, 0.2, 0.4, 0.6, 0.8, 1].map((along) => (
            <stop key={along} offset={0.4 + along * 0.6} stopOpacity={relief * 0.4 * along ** (Math.log(0.5) / Math.log(0.6))} />
          ))}
        </linearGradient>
        {Object.entries({ near: 0.1, far: 0.6, rim: 0.15, well: 0.5 }).map(([id, blur]) => (
          <filter key={id} id={id}>
            <feGaussianBlur stdDeviation={blur * unit} />
          </filter>
        ))}
        <clipPath id="not-last">
          <path clipRule="evenodd" d={`M0 0H${W}V${H}H0ZM${last.cx - r} ${last.cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`} />
        </clipPath>
        <clipPath id="on-first">
          <circle {...first} r={r} />
        </clipPath>
        <clipPath id="over-first">
          <circle {...first} r={r + 1} />
        </clipPath>
        <clipPath id="in-eye">
          <circle cx={cx} cy={cy} r={eye * unit} />
        </clipPath>
      </defs>

      {/* Each petal lies over the next one round, so they are drawn from the last to the first.
          The last has to lie over the first as well: the first casts no shadow on it, and it
          is drawn once more where the two meet. */}
      {[...places].reverse().flatMap((at) => [shadow(at, at === first ? 'url(#not-last)' : undefined), face(at)])}
      {shadow(last, 'url(#on-first)')}
      {face(last, 'url(#over-first)')}

      <circle cx={cx} cy={cy} r={eye * unit} fill={page} />
      <g clipPath="url(#in-eye)" fill="none" stroke="#000" strokeWidth={unit * 3}>
        <circle cx={cx} cy={cy + unit * 0.1} r={(eye + 1.5) * unit} strokeOpacity={relief * 0.6} filter="url(#rim)" />
        <circle cx={cx} cy={cy + unit * 0.4} r={(eye + 1.5) * unit} strokeOpacity={relief * 0.55} filter="url(#well)" />
      </g>
      <circle cx={cx} cy={cy} r={eye * unit - line / 2} fill="none" stroke={tokenColour('well-edge', 'light')} strokeWidth={line} />
    </svg>
  );
}

const font = (file: string) => readFile(path.join(process.cwd(), 'assets/fonts', file));

async function image(place: Place, size: number, title: string, summary?: string) {
  const [regular, medium] = await Promise.all([font('Allo-OG-Regular.ttf'), font('Allo-OG-Medium.ttf')]);
  const lockup = 42;
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', backgroundColor: page, color: ink, fontFamily: 'Allo' }}>
        {rose(place)}
        {/* The mark stops short of the edges of its grid. The view starts where the mark does. */}
        <svg
          width={(lockup * LOCKUP.width) / LOCKUP.height}
          height={lockup}
          viewBox={`${MARK_GRID / 2 - ASIDE} ${MARK_GRID / 2 - UP} ${LOCKUP.width} ${LOCKUP.height}`}
          style={{ position: 'absolute', left: MARGIN, top: MARGIN }}
        >
          <path fill={ink} d={MARK_PATH + WORDMARK_PATH} />
        </svg>
        <div
          style={{
            position: 'absolute',
            left: MARGIN,
            top: axis(place.unit) - H / 2,
            width: 580,
            height: H,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {/* A letter has space of its own before it. The margin takes it back, so the words start under the mark. */}
          <div style={{ marginLeft: size * -0.05, fontSize: size, fontWeight: 600, lineHeight: 0.98, letterSpacing: '-0.035em', whiteSpace: 'pre-wrap' }}>
            {title}
          </div>
          {summary ? (
            <div style={{ marginTop: 24, marginLeft: -2, fontSize: 34, lineHeight: 1.35, letterSpacing: '-0.012em', color: quiet, textWrap: 'balance' }}>
              {summary}
            </div>
          ) : null}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Allo', data: regular, weight: 400, style: 'normal' },
        { name: 'Allo', data: medium, weight: 600, style: 'normal' },
      ],
    },
  );
}

/** The home page's image: its headline, and the rose as large as the margins allow. */
export function ogCover() {
  const unit = (H - MARGIN * 2) / (UP + DOWN);
  return image({ cx: W - MARGIN - ASIDE * unit, unit }, 88, site.tagline.replace(', ', ',\n'));
}

/**
 * Any other page's: its name and a sentence about it. The rose's eye stands on the right
 * margin. A second word goes under the first, as in the headline: the renderer leaves too wide
 * a space after a word whose letters are kerned, and at this size it shows.
 */
export function ogImage({ title, summary }: { title: string; summary: string }) {
  const unit = 27;
  return image({ cx: W - MARGIN - eye * unit, unit }, 96, title.replace(' ', '\n'), summary);
}
