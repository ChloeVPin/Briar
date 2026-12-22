import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getApi, type Api, type ApiEntry } from '@/content/api';
import { components, getComponent, importName, type Component } from '@/content/components';
import { code, live, type Block, type Page } from '@/content/doc';
import { docs, getDoc } from '@/content/docs';
import { componentDoc } from '@/content/docs/component';
import { absolute, site } from '@/content/site';

/**
 * The docs as Markdown: every page at its own address with `.md`, for programs that read
 * instead of look. It is drawn from the same descriptions as the pages, so the two cannot
 * disagree.
 */

/**
 * A link inside the site, as a whole address. A page of the docs is linked by its Markdown,
 * where a heading has no id, so the anchor is left off.
 */
function address(href: string) {
  const [route, hash] = href.split('#');
  const file = /\.\w+$/.test(route);
  if (route.startsWith('/docs/') && !file) return absolute(`${route}.md`);
  return absolute(route) + (hash ? `#${hash}` : '');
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

async function docMarkdown(doc: Page) {
  return join([`# ${doc.heading ?? doc.title}`, links(doc.lede), ...(await Promise.all(doc.blocks.map(block)))]);
}

const entries = (title: string, first: string, list: ApiEntry[]) =>
  list.length &&
  `**${title}**\n\n${tableOf(
    [first, 'Description'],
    list.map((entry) => [`\`${entry.name}\``, entry.type ? `${entry.description} \`${entry.type}\`` : entry.description]),
  )}`;

const referenceMarkdown = (api: Api) =>
  join(
    api.parts.flatMap((part) => [
      `### ${part.name}`,
      part.description,
      part.props.length &&
        tableOf(
          ['Prop', 'Type', 'Default', 'Description'],
          part.props.map((prop) => [
            `\`${prop.name}\``,
            prop.type ? `\`${prop.type}\`` : '',
            prop.required ? 'Required' : prop.default ? `\`${prop.default}\`` : '',
            prop.description,
          ]),
        ),
      entries('Data attributes', 'Attribute', part.attributes),
      entries('CSS variables', 'Variable', part.variables),
    ]),
  ).trim();

async function componentMarkdown(component: Component) {
  const { slug, summary, posture } = component;
  const api = getApi(slug, importName(component));
  const doc = componentDoc(component, api, {
    example: code('tsx', await readFile(path.join(process.cwd(), 'demos', `${slug}.tsx`), 'utf8')),
    reference: live(null, referenceMarkdown(api)),
  });
  return docMarkdown({ ...doc, lede: `${summary} Posture: ${posture.toLowerCase()}.` });
}

function componentIndexMarkdown() {
  return join([
    '# Components',
    `All ${components.length} components of Base UI ${site.baseUi}. Each page has a working example with its source, what Briar decides for that component, and the reference for every part.`,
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
