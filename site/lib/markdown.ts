import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getApi, type ApiEntry } from '@/content/api';
import { components, getComponent, importName, internalMotion, type ComponentDoc } from '@/content/components';
import type { Block, Doc } from '@/content/doc';
import { docs, getDoc } from '@/content/docs';
import { absolute, site } from '@/content/site';

/**
 * The docs as Markdown: every page at its own address with `.md`, for programs that read
 * instead of look. It is drawn from the same descriptions as the pages, so the two cannot
 * disagree.
 */

/** A link inside the site, as a whole address. A page of the docs is linked by its Markdown. */
function address(href: string) {
  const [route, hash] = href.split('#');
  const file = /\.\w+$/.test(route);
  return absolute(route.startsWith('/docs/') && !file ? `${route}.md` : route) + (hash ? `#${hash}` : '');
}

const links = (text: string) => text.replace(/\]\((\/[^)\s]*)\)/g, (_, href: string) => `](${address(href)})`);

const cell = (text: string) => links(text).replace(/\|/g, '\\|').replace(/\n/g, ' ');

function tableOf(head: string[], rows: string[][]) {
  return [`| ${head.map(cell).join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map((row) => `| ${row.map(cell).join(' | ')} |`)].join('\n');
}

const fence = (lang: string, text: string) => `\`\`\`${lang}\n${text.trim()}\n\`\`\``;

async function block(piece: Block): Promise<string | null> {
  switch (piece.kind) {
    case 'h2':
      return `## ${piece.text}`;
    case 'h3':
      return `### ${piece.text}`;
    case 'p':
      return links(piece.text);
    case 'ul':
      return piece.items.map((item) => `- ${links(item)}`).join('\n');
    case 'ol':
      return piece.items.map((item, index) => `${index + 1}. ${links(item)}`).join('\n');
    case 'code':
      return fence(piece.lang, piece.code);
    case 'table':
      return tableOf(piece.head, piece.rows);
    case 'live':
      return piece.text ? links(piece.text) : null;
    case 'source':
      return `\`site/recipes/${piece.file}\`\n\n${fence(piece.lang, await readFile(path.join(process.cwd(), 'recipes', piece.file), 'utf8'))}`;
  }
}

const join = (pieces: (string | null | undefined | false | 0)[]) => `${pieces.filter(Boolean).join('\n\n')}\n`;

export async function docMarkdown(doc: Doc) {
  return join([`# ${doc.heading ?? doc.title}`, links(doc.lede), ...(await Promise.all(doc.blocks.map(block)))]);
}

const entries = (title: string, first: string, list: ApiEntry[]) =>
  list.length &&
  `**${title}**\n\n${tableOf(
    [first, 'Description'],
    list.map((entry) => [`\`${entry.name}\``, entry.type ? `${entry.description} \`${entry.type}\`` : entry.description]),
  )}`;

export async function componentMarkdown(component: ComponentDoc) {
  const name = importName(component);
  const api = getApi(component.base, name);
  const source = await readFile(path.join(process.cwd(), 'demos', `${component.slug}.tsx`), 'utf8');
  return join([
    `# ${component.name}`,
    component.summary,
    `Posture: ${component.posture.toLowerCase()}. Mirrors \`@base-ui/react/${component.base}\` ${site.baseUi}: the same parts and props.`,
    '## Example',
    fence('tsx', source),
    '## Anatomy',
    fence('tsx', api?.anatomy ?? `import { ${name} } from '${site.package}/${component.base}';`),
    '## What Briar decides',
    component.notes.map((note) => `- ${note}`).join('\n'),
    internalMotion[component.slug] &&
      `## Internal motion\n\nOff by default. With \`--briar-internal-motion: 1\`: ${internalMotion[component.slug]} [See it off and on](${address('/docs/internal-motion')}).`,
    component.additions &&
      `## Beyond Base UI\n\nEverything here is optional. Whatever you pass yourself wins.\n\n${component.additions.map((addition) => `- ${addition}`).join('\n')}`,
    api?.parts.length &&
      `## API reference\n\nBase UI ${site.baseUi}’s own reference, read from the installed package. [The same component on base-ui.com](https://base-ui.com/react/components/${component.base})`,
    ...(api?.parts ?? []).flatMap((part) => [
      `### ${part.name}`,
      part.description,
      part.props.length &&
        tableOf(
          ['Prop', 'Type', 'Default', 'Description'],
          part.props.map((prop) => [prop.name, `\`${prop.type}\``, prop.default ? `\`${prop.default}\`` : '', prop.description]),
        ),
      entries('Data attributes', 'Attribute', part.attributes),
      entries('CSS variables', 'Variable', part.variables),
    ]),
  ]);
}

export function componentIndexMarkdown() {
  return join([
    '# Components',
    `All ${components.length} entry points of Base UI ${site.baseUi}. Each page has a working example with its source, what Briar decides for that component, and the reference for every part.`,
    tableOf(
      ['Component', 'What it is', 'Posture'],
      components.map((component) => [`[${component.name}](/docs/components/${component.slug})`, component.summary, component.posture]),
    ),
  ]);
}

/** Every page that has a Markdown twin, as the parts of its address after `/docs/`. */
export const markdownRoutes = (): string[][] => [
  ['components'],
  ...components.map((component) => ['components', component.slug]),
  ...docs.map((doc) => doc.slug.split('/')),
];

/** The Markdown for a page of the docs, or nothing if there is no such page. */
export async function pageMarkdown(route: string[]): Promise<string | null> {
  if (route.length === 1 && route[0] === 'components') return componentIndexMarkdown();
  if (route.length === 2 && route[0] === 'components') {
    const component = getComponent(route[1]);
    return component ? componentMarkdown(component) : null;
  }
  const doc = getDoc(route.join('/'));
  return doc ? docMarkdown(doc) : null;
}
