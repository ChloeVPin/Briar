import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

/**
 * The parts, props, data attributes and CSS variables of each component, read from the
 * reference Base UI ships inside its own package. Briar's parts are Base UI's, so the
 * reference is the same one, and reading it from the installed version means it cannot
 * describe a different release from the one Briar wraps.
 */
export interface ApiEntry {
  name: string;
  type?: string;
  /** Empty when Base UI says nothing. An item of a list starts a line where it was run into the last. */
  description: string;
}

export interface ApiProp extends ApiEntry {
  required?: boolean;
  /** Absent when the prop has no default. */
  default?: string;
}

export interface ApiPart {
  /** As it is written in code: `Dialog.Popup`, or `Button` for a component that is one part. */
  name: string;
  description: string;
  props: ApiProp[];
  attributes: ApiEntry[];
  variables: ApiEntry[];
}

export interface Api {
  /** How the parts are put together, as a snippet. */
  anatomy: string;
  parts: ApiPart[];
}

const library = createRequire(path.join(process.cwd(), '../packages/briar/package.json'));
const reference = path.join(path.dirname(library.resolve('@base-ui/react/package.json')), 'docs/react/components');

/** A table row's cells. A pipe inside a cell is written `\|`. */
function cells(row: string) {
  return row
    .trim()
    .replace(/^\||\|$/g, '')
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replace(/\\\|/g, '|'));
}

/** The rows of the table that follows `label`, without its two heading rows. */
function tableAfter(section: string, label: string) {
  const at = section.indexOf(`**${label}:**`);
  if (at === -1) return [];
  const rows: string[][] = [];
  for (const line of section.slice(at).split('\n').slice(1)) {
    if (line.startsWith('|')) rows.push(cells(line));
    else if (rows.length) break;
  }
  return rows.slice(2);
}

/** What is in a cell of code, unless there is nothing but the marks. */
const bare = (cell: string) => (/\w/.test(cell) ? cell.replace(/^`|`$/g, '') : undefined);

/**
 * Prose as Base UI wrote it, with its line breaks closed up and its links pointed at
 * base-ui.com. Where closing them up has run a sentence or an item of a list into the words
 * before it, the two are parted again.
 */
function prose(text = '') {
  if (text === '-') return '';
  return text
    .replace(/&#xA;/g, ' ')
    .replace(/\]\(\/react\/([^)]+?)(?:\.md)?(#[^)]*)?\)/g, '](https://base-ui.com/react/$1$2)')
    .replace(/\s+/g, ' ')
    .replace(/(?<=\b[a-z]+)\.(?=[A-Z][a-z]* [a-z])|\.(?=`[^`]+`:)/g, '. ')
    .split(/(`[^`]+`)/)
    .reduce((before, piece, index) => before + (index % 2 && /[a-z)]$/.test(before) ? '\n' : '') + piece)
    .trim();
}

/** Base UI documents Radio and Radio Group on one page. */
const PAGES: Record<string, string> = { radio: 'radio-group' };

/** `namespace` is the name the component is imported by: `Dialog`, `NumberField`. */
export function getApi(base: string, namespace: string): Api {
  const markdown = readFileSync(path.join(reference, `${PAGES[base] ?? base}.md`), 'utf8');
  const anatomy = /## Anatomy\n[\s\S]*?```[^\n]*\n([\s\S]*?)```/.exec(markdown)?.[1];
  const [, body = ''] = markdown.split(/\n## API reference/);

  const parts: ApiPart[] = [];
  for (const section of body.split(/\n## /)[0].split(/\n(?=### )/).slice(1)) {
    const name = /^### (.+)/.exec(section)![1].trim();
    // `Root.Props`, `Root.State` and the like are types. The parts are the plain names.
    if (name.includes('.')) continue;
    const text = section.slice(section.indexOf('\n') + 1);
    const description = prose(text.split(/\n\*\*[^\n]+:\*\*/)[0].split('\n```')[0]);
    const props = tableAfter(section, `${name} Props`).map(([prop, type, fallback, about]) => ({
      name: prop.replace('\\*', ''),
      type: bare(type),
      required: prop.endsWith('\\*'),
      default: bare(fallback),
      description: prose(about),
    }));
    const entries = (kind: string) =>
      tableAfter(section, `${name} ${kind}`).map(([entry, type, about]) => ({ name: bare(entry)!, type: bare(type), description: prose(about) }));
    const attributes = entries('Data Attributes');
    const variables = entries('CSS Variables');
    // A handle or a hook has neither props nor attributes. Base UI's own page is the place for those.
    if (!props.length && !attributes.length && !variables.length) continue;
    // `Button` and `RadioGroup` stand alone. `Popup` is `Dialog.Popup`.
    const written = name.startsWith(namespace) ? name : `${namespace}.${name}`;
    parts.push({ name: written, description, props, attributes, variables });
  }

  // Written another way in some later release, it would otherwise go missing without a word.
  if (!anatomy || !parts.length) throw new Error(`Base UI’s reference for ${base} is not written as it was.`);
  return { anatomy: anatomy.trim().replace(/@base-ui\/react/g, '@briar-ui/react').replace(/;\s*$/, ''), parts };
}
