import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { brandColours, LOCKUP, MARK_GRID, MARK_PATH, markGeometry, petalCentres, WORDMARK_PATH } from '@/content/brand';

/**
 * The image a link to the site is shared with. The home page's is the lockup alone, centred
 * in a frame of four ruled lines. Every other page's keeps the frame, names the page, and
 * shows the mark as it is constructed: five circles about an eye.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const font = (file: string) => readFile(path.join(process.cwd(), 'assets/fonts', file));

const ink = brandColours.ink;
const page = brandColours.paper;
const quiet = '#5c5c5c';
const rule = '#d6d6d6';
const faint = '#c4c4c4';

/* The frame: four lines that run off the edges, 96px in. */
const INSET = 96;
const { width: W, height: H } = ogSize;

function Frame() {
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', left: 0, top: 0 }}>
      <path
        d={`M${INSET}.5 0V${H}M${W - INSET}.5 0V${H}M0 ${INSET}.5H${W}M0 ${H - INSET}.5H${W}`}
        fill="none"
        stroke={rule}
        strokeWidth={1}
      />
    </svg>
  );
}

/** The mark's construction, in hairlines: its petals, the circle they reach to, its eye and its axes. */
function Construction({ cx, cy, scale }: { cx: number; cy: number; scale: number }) {
  const middle = MARK_GRID / 2;
  const at = (value: number, centre: number) => centre + (value - middle) * scale;
  const outer = (markGeometry.reach + markGeometry.petal) * scale;
  const arm = outer + 28;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', left: 0, top: 0 }}>
      <g fill="none" stroke={faint} strokeWidth={1}>
        <circle cx={cx} cy={cy} r={outer} />
        <circle cx={cx} cy={cy} r={markGeometry.reach * scale} strokeDasharray="2 6" />
        <path d={`M${cx - arm} ${cy}H${cx + arm}M${cx} ${cy - arm}V${cy + arm}`} />
      </g>
      <g fill="none" stroke={ink} strokeWidth={1.5}>
        {petalCentres.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={at(x, cx)} cy={at(y, cy)} r={markGeometry.petal * scale} />
        ))}
        <circle cx={cx} cy={cy} r={markGeometry.eye * scale} />
      </g>
      <g fill={ink}>
        {petalCentres.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={at(x, cx)} cy={at(y, cy)} r={3} />
        ))}
      </g>
    </svg>
  );
}

function Lockup({ height }: { height: number }) {
  return (
    <svg width={(height * LOCKUP.width) / LOCKUP.height} height={height} viewBox={`0 0 ${LOCKUP.width} ${LOCKUP.height}`}>
      <path fill={ink} d={MARK_PATH} />
      <path fill={ink} d={WORDMARK_PATH} />
    </svg>
  );
}

const fonts = async () => {
  const [regular, medium] = await Promise.all([font('Allo-OG-Regular.ttf'), font('Allo-OG-Medium.ttf')]);
  return [
    { name: 'Allo', data: regular, weight: 400 as const, style: 'normal' as const },
    { name: 'Allo', data: medium, weight: 600 as const, style: 'normal' as const },
  ];
};

const sheet = {
  display: 'flex',
  position: 'relative',
  width: '100%',
  height: '100%',
  backgroundColor: page,
  color: ink,
  fontFamily: 'Allo',
} as const;

/** The home page's image: the lockup, and nothing else. */
export async function ogCover() {
  return new ImageResponse(
    (
      <div style={{ ...sheet, alignItems: 'center', justifyContent: 'center' }}>
        <Frame />
        <Lockup height={128} />
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}

export async function ogImage({ kicker, title, summary }: { kicker?: string; title: string; summary?: string }) {
  const inner = INSET + 44;
  return new ImageResponse(
    (
      <div style={{ ...sheet, flexDirection: 'column', justifyContent: 'space-between', padding: inner }}>
        <Frame />
        <Construction cx={W - INSET - 212} cy={H / 2} scale={12} />
        <Lockup height={40} />
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 600 }}>
          {kicker ? <div style={{ display: 'flex', marginBottom: 14, fontSize: 24, color: quiet }}>{kicker}</div> : null}
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 20 ? 52 : title.length > 13 ? 64 : 84,
              fontWeight: 560,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            {title}
          </div>
          {summary ? (
            <div style={{ display: 'flex', marginTop: 18, fontSize: 26, lineHeight: 1.35, color: quiet, lineClamp: 3 }}>
              {summary}
            </div>
          ) : null}
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
