/**
 * Briar's mark and wordmark, as geometry.
 *
 * The mark is a briar rose in the form it has had in heraldry and window tracery since the
 * thirteenth century: five round petals about a pierced centre, one petal up. It is five
 * circles and a hole, so it is three numbers, and every drawing of it on this site and in
 * `public/` is worked out from them. `bun run --cwd site brand` writes the files.
 */

/** The grid the mark is drawn on. The eye is centred on it. */
export const MARK_GRID = 32;

export const markGeometry = {
  /** Petals. A briar rose has five. */
  petals: 5,
  /** From the centre of the mark to the centre of each petal. */
  reach: 7.5,
  /** Radius of each petal. Reach plus this is 14: the top petal lands on the 2px line. */
  petal: 6.5,
  /** Radius of the eye. 4px across at 16px, on whole pixels. */
  eye: 4,
} as const;

const trim = (value: number) => Number(value.toFixed(3)).toString();
const polar = (radius: number, degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  return [MARK_GRID / 2 + radius * Math.cos(angle), MARK_GRID / 2 + radius * Math.sin(angle)] as const;
};

/** Where each petal's circle is centred, starting with the one at the top. */
export const petalCentres = Array.from({ length: markGeometry.petals }, (_, index) =>
  polar(markGeometry.reach, -90 + (index * 360) / markGeometry.petals),
);

/** How far the petals reach from the middle of the eye: up, down, and to either side. */
export const markReach = {
  up: markGeometry.reach + markGeometry.petal,
  down: markGeometry.reach * Math.cos(Math.PI / markGeometry.petals) + markGeometry.petal,
  aside: markGeometry.reach * Math.sin((2 * Math.PI) / markGeometry.petals) + markGeometry.petal,
};

/**
 * The outline of the five circles taken together, then the eye. The petals run clockwise
 * and the eye runs the other way, so the default fill rule leaves the eye open.
 */
function drawMark() {
  const { petals, reach, petal, eye } = markGeometry;
  const half = 180 / petals;
  const across = reach * Math.sin((half * Math.PI) / 180);
  // How far from the centre two neighbouring petals cross.
  const notch = reach * Math.cos((half * Math.PI) / 180) + Math.sqrt(petal * petal - across * across);
  let path = '';
  for (let index = 0; index < petals; index++) {
    const centre = -90 + index * half * 2;
    if (index === 0) path += `M${polar(notch, centre - half).map(trim).join(' ')}`;
    path += `A${petal} ${petal} 0 0 1 ${polar(notch, centre + half).map(trim).join(' ')}`;
  }
  const middle = MARK_GRID / 2;
  return `${path}ZM${middle + eye} ${middle}A${eye} ${eye} 0 1 0 ${middle - eye} ${middle}A${eye} ${eye} 0 1 0 ${middle + eye} ${middle}Z`;
}

/** The mark as one path on a 32-unit grid. */
export const MARK_PATH = drawMark();

/**
 * The lockup: the mark, then "Briar". 100 by 32 units. The mark keeps its own grid at the
 * left; the capitals are 20 units tall and centred on the eye.
 */
export const LOCKUP = { width: 100, height: 32, capTop: 6, baseline: 26 } as const;

/**
 * "Briar" as outlines, in the lockup's units. Allo at weight 620, optical size 32,
 * roundness 0, tracked -0.02em, shaped with its own kerning. Outlines, so the lockup
 * does not need the typeface to be installed where it is used.
 */
export const WORDMARK_PATH =
  'M44.87 26L44.87 6L52.7 6Q54.71 6 56.22 6.66Q57.72 7.33 58.57 8.49Q59.42 9.66 59.42 11.18Q59.42 12.23 58.99 13.12Q58.56 14 57.8 14.64Q57.04 15.29 56.01 15.59Q57.2 15.75 58.13 16.38Q59.07 17.02 59.62 18.03Q60.16 19.03 60.16 20.31Q60.16 21.97 59.29 23.25Q58.42 24.54 56.82 25.27Q55.23 26 53.05 26L44.87 26ZM48.41 17.33L48.41 23.08L52.69 23.08Q53.8 23.08 54.65 22.73Q55.49 22.38 55.97 21.74Q56.45 21.1 56.45 20.22Q56.45 19.36 55.99 18.7Q55.53 18.05 54.71 17.69Q53.88 17.33 52.77 17.33L48.41 17.33ZM48.41 8.92L48.41 14.42L52.61 14.42Q53.58 14.42 54.3 14.07Q55.01 13.72 55.41 13.11Q55.81 12.49 55.81 11.7Q55.81 10.87 55.4 10.24Q54.98 9.62 54.26 9.27Q53.53 8.92 52.58 8.92L48.41 8.92ZM61.42 26L61.42 12.11L64.73 12.11L64.73 14.46L64.74 14.46Q64.97 13.72 65.45 13.16Q65.93 12.6 66.61 12.29Q67.29 11.98 68.12 11.98Q68.5 11.98 68.89 12.05Q69.28 12.12 69.59 12.21L69.26 15.05Q68.96 15.03 68.46 15Q67.95 14.97 67.52 14.97Q66.78 14.97 66.17 15.41Q65.57 15.85 65.22 16.65Q64.86 17.45 64.86 18.53L64.86 26L61.42 26ZM70.29 26Q70.29 26 70.29 26Q70.29 26 70.29 26L70.29 12.11Q70.29 12.11 70.29 12.11Q70.29 12.11 70.29 12.11L73.72 12.11Q73.72 12.11 73.72 12.11Q73.73 12.1 73.73 12.11L73.73 26Q73.73 26 73.72 26Q73.72 26 73.72 26L70.29 26ZM74.04 7.57Q74.04 8.4 73.46 8.97Q72.87 9.54 71.99 9.54Q71.13 9.54 70.54 8.97Q69.94 8.41 69.94 7.57Q69.94 6.73 70.54 6.17Q71.13 5.61 71.99 5.61Q72.87 5.61 73.46 6.17Q74.04 6.73 74.04 7.57ZM83.95 24.81Q83.63 25.3 83.07 25.6Q82.51 25.91 81.72 26.06Q80.92 26.2 79.91 26.2Q78.54 26.2 77.45 25.7Q76.35 25.2 75.72 24.27Q75.08 23.33 75.08 22.05Q75.08 20.7 75.83 19.81Q76.58 18.92 77.83 18.43Q79.09 17.94 80.56 17.78Q81.74 17.65 82.52 17.48Q83.29 17.32 83.67 17.06Q84.05 16.79 84.05 16.42L84.05 16.33Q84.05 15.74 83.71 15.32Q83.36 14.89 82.78 14.66Q82.2 14.44 81.51 14.44Q80.77 14.44 80.1 14.6Q79.42 14.77 78.86 15.15Q78.29 15.53 77.93 16.16L75.6 15.96Q75.64 14.78 76.42 13.83Q77.19 12.88 78.55 12.33Q79.91 11.78 81.69 11.78Q83.01 11.78 84.06 12.14Q85.12 12.49 85.88 13.13Q86.64 13.77 87.04 14.62Q87.44 15.48 87.44 16.48L87.44 26L84 26L84 24.81L83.95 24.81ZM78.45 22Q78.45 22.49 78.74 22.87Q79.03 23.25 79.56 23.46Q80.09 23.67 80.78 23.67Q81.79 23.67 82.53 23.29Q83.27 22.91 83.67 22.26Q84.07 21.61 84.07 20.82L84.07 19.32Q83.85 19.43 83.42 19.56Q82.98 19.68 82.38 19.81Q81.77 19.93 81.05 20.05Q79.99 20.21 79.22 20.7Q78.45 21.19 78.45 22ZM89.45 26L89.45 12.11L92.75 12.11L92.75 14.46L92.77 14.46Q93 13.72 93.48 13.16Q93.96 12.6 94.64 12.29Q95.32 11.98 96.14 11.98Q96.53 11.98 96.92 12.05Q97.31 12.12 97.61 12.21L97.29 15.05Q96.99 15.03 96.49 15Q95.98 14.97 95.55 14.97Q94.81 14.97 94.2 15.41Q93.6 15.85 93.24 16.65Q92.89 17.45 92.89 18.53L92.89 26L89.45 26Z';

/** The two inks and the two papers the mark is drawn in. They are Briar's `ink` and `page` tokens. */
export const brandColours = {
  ink: '#161616',
  paper: '#f3f3f3',
  inkOnDark: '#eeeeee',
  paperDark: '#161616',
} as const;
