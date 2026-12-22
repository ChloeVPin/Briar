/**
 * The showcase: the docs as pages of the repository, for people who are on GitHub. Its words
 * are the site's own, so the two cannot disagree. It is written by `bun run --cwd site showcase`,
 * and `test/showcase.test.ts` fails when it is not what this would write now.
 */
import { accents, asRule, defaults, type Finish } from '../../components/finish-store';
import { components, type Component } from '../../content/components';
import { site } from '../../content/site';
import { pageMarkdown } from '../../lib/markdown';
import { scenes } from './scenes';

const LIVE = 'https://briar.vercel.app';

/* ── Pictures ─────────────────────────────────────────────────────────────── */

type Picture = { file: string; alt: string; width: number; still?: boolean };

/**
 * A picture for the light and one for the dark, and one that holds still for whoever asked
 * for less motion. GitHub rewrites each `(prefers-color-scheme: …)` for people who have
 * chosen a theme there, so the one inside the longer query is written without its space.
 * It is then left alone, and does not hold still for everyone.
 */
export function picture({ file, alt, width, still }: Picture) {
  const calm = '(prefers-reduced-motion:reduce)';
  return [
    '<picture>',
    still && `<source media="${calm} and (prefers-color-scheme:dark)" srcset="${file}-still-dark.webp">`,
    still && `<source media="${calm}" srcset="${file}-still.webp">`,
    `<source media="(prefers-color-scheme: dark)" srcset="${file}-dark.webp">`,
    `<img src="${file}.webp" width="${width}" alt="${alt.replace(/"/g, '&quot;')}">`,
    '</picture>',
  ]
    .filter(Boolean)
    .join('');
}

const link = (href: string, inside: string) => `<a href="${href}">${inside}</a>`;
const join = (pieces: (string | false | undefined)[]) => `${pieces.filter(Boolean).join('\n\n')}\n`;

/* ── The finish: every setting is a page, and every button a link to one ──── */

const reliefs = [
  { value: 0, name: 'None', key: 'relief-0' },
  { value: 0.2, name: '20%', key: 'relief-20' },
  { value: 1, name: 'Full', key: 'relief-100' },
];
const radii = [
  { value: 0, name: '0', key: 'radius-0' },
  { value: 6, name: '6px', key: 'radius-6' },
  { value: 12, name: '12px', key: 'radius-12' },
];
const colours = accents.map(({ name }) => ({ value: name, name, key: name.toLowerCase() }));

/** The rows of the panel. The film draws the same buttons. */
export const rows = [
  { name: 'Relief', set: 'relief', options: reliefs },
  { name: 'Radius', set: 'radius', options: radii },
  { name: 'Accent', set: 'accent', options: colours },
] as const;

export const slugOf = ({ relief, radius, accent }: Finish) =>
  [reliefs.find(({ value }) => value === relief)!, radii.find(({ value }) => value === radius)!, colours.find(({ value }) => value === accent)!]
    .map(({ key }) => key)
    .join('-');

export const finishes: Finish[] = reliefs.flatMap(({ value: relief }) =>
  radii.flatMap(({ value: radius }) => colours.map(({ value: accent }) => ({ relief, radius, accent }))),
);

/** Every button is a picture of one of Briar's, up or down, and leads to the page where it is down. */
function panel(finish: Finish, { pages, media }: { pages: string; media: string }) {
  const row = ({ name, set, options }: (typeof rows)[number]) => {
    const buttons = options.map((option) => {
      const down = finish[set] === option.value;
      const to = `${pages}${slugOf({ ...finish, [set]: option.value })}.md`;
      return link(to, picture({ file: `${media}/keys/${option.key}${down ? '-down' : ''}`, alt: `${name} ${option.name}${down ? ', chosen' : ''}`, width: set === 'accent' ? 36 : 64 }));
    });
    return `<tr><td>${name}</td><td>${buttons.join(' ')}</td></tr>`;
  };
  return `<table>${rows.map(row).join('')}</table>`;
}

const board = (finish: Finish, media: string) =>
  picture({
    file: `${media}/finish/${slugOf(finish)}`,
    alt: `Fields, tabs, buttons and a menu with ${finish.relief ? `${finish.relief * 100}% relief` : 'no relief'}, a radius of ${finish.radius} pixels and ${finish.accent.toLowerCase()} for the accent.`,
    width: 800,
  });

const finishPage = (finish: Finish) =>
  join([
    '[Showcase](../README.md) / Finish',
    '# Set the finish',
    'Press a button. Each one is a link to this page with that setting, so it works without a script.',
    panel(finish, { pages: '', media: '../media' }),
    board(finish, '../media'),
    'The rule that does it. Paste it after the stylesheet.',
    `\`\`\`css\n${asRule(finish)}\n\`\`\``,
    `The [live site](${LIVE}) has every step between, and [Tokens](${LIVE}/docs/tokens) has the rest of the knobs.`,
  ]);

/* ── A component ──────────────────────────────────────────────────────────── */

/** Links to the site's pages: to the page of a component here, and to the site for the others. */
const local = (text: string) =>
  text
    .replaceAll(`${site.url}/docs/components/`, '')
    .replaceAll(`](${site.url}/docs/components.md)`, '](../README.md)')
    .replace(new RegExp(`\\]\\(${site.url.replace(/[.]/g, '\\.')}(/[^)#]*?)(?:\\.md)?(#[^)]*)?\\)`, 'g'), (_, path, hash = '') => `](${LIVE}${path}${hash})`);

async function componentPage(component: Component, index: number) {
  const { slug, name, summary, posture } = component;
  const text = local((await pageMarkdown(['components', slug]))!);
  const [body, reference] = text.slice(text.indexOf('```tsx')).split('\n## API reference\n');
  const [before, after] = [components.at(index - 1)!, components[(index + 1) % components.length]];
  return join([
    '[Showcase](../README.md) / Components',
    `# ${name}`,
    `${summary} Posture: ${posture.toLowerCase()}.`,
    link(`${LIVE}/docs/components/${slug}`, picture({ file: `../media/components/${slug}`, alt: scenes[slug].alt, width: 800, still: Boolean(scenes[slug].act) })),
    `[Use it on the site](${LIVE}/docs/components/${slug}). This is the source of what is in the picture.`,
    body.trim(),
    '## API reference',
    `<details>\n<summary>Every part, prop, data attribute and CSS variable</summary>\n\n${reference.trim()}\n\n</details>`,
    `Before: [${before.name}](${before.slug}.md). Next: [${after.name}](${after.slug}.md).`,
  ]);
}

/* ── The way in ───────────────────────────────────────────────────────────── */

const heights = [
  { posture: 'Raised', says: 'On the page. Press me.' },
  { posture: 'Recessed', says: 'Below the page. Fill me.' },
  { posture: 'Flush', says: 'Level with the page. I am part of it.' },
  { posture: 'Floating', says: 'Above the page. I am temporary.' },
] as const;

export const front = {
  alt: 'The Briar rose, five discs about a sixth. A pointer drags Relief, and the discs rise and go flat. It drags Radius, and they turn into squares and back. It chooses another accent.',
};
export const studio = {
  alt: 'The print studio. A satellite picture gets darker and lighter under a slider, and loses its colour to a switch. Then two others are chosen.',
};

const frontPage = () =>
  join([
    '# Showcase',
    `All ${components.length} components, recorded in use. Press one for its page, with its source and every prop. The pictures follow your GitHub theme.`,
    link(LIVE, picture({ file: 'media/rose', alt: front.alt, width: 800, still: true })),
    '## Set the finish',
    'Three knobs change every component at once. Press a button here and the page answers.',
    panel(defaults, { pages: 'finish/', media: 'media' }),
    board(defaults, 'media'),
    '## Components',
    'Each is filed by the height its main part sits at. That is how Briar says what a thing is for.',
    ...heights.flatMap(({ posture, says }) => [
      `### ${posture}`,
      says,
      components
        .filter((component) => component.posture === posture)
        .map(({ slug, name, summary }) => link(`components/${slug}.md`, picture({ file: `media/plates/${slug}`, alt: `${name}. ${summary}`, width: 256 })))
        .join('\n'),
    ]),
    '## Made with it',
    link(`${LIVE}/docs/print-studio`, picture({ file: 'media/studio', alt: studio.alt, width: 800, still: true })),
    `[Print studio](${LIVE}/docs/print-studio), [Rosette press](${LIVE}/docs/rosette), [Project members](${LIVE}/docs/examples/members) and [Release checklist](${LIVE}/docs/examples/checklist) are whole tools made of these parts, and run on the site.`,
    `The photographs are from the NASA Earth Observatory. To run all of it yourself, start with the [README](../README.md).`,
  ]);

/** Every page, by its place in `showcase/`. */
export async function pages(): Promise<Record<string, string>> {
  return Object.fromEntries([
    ['README.md', frontPage()],
    ...(await Promise.all(components.map(async (component, index) => [`components/${component.slug}.md`, await componentPage(component, index)]))),
    ...finishes.map((finish) => [`finish/${slugOf(finish)}.md`, finishPage(finish)]),
  ]);
}
