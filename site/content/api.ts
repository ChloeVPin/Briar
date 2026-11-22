import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

/**
 * The parts, props, data attributes and CSS variables of each component, read from the
 * reference Base UI ships inside its own package. Briar's parts are Base UI's, so the
 * reference is the same one, and reading it from the installed version means it cannot
 * describe a different release from the one Briar wraps.
 */
export interface ApiProp {
  name: string;
  type: string;
  /** Absent when the prop has no default. */
  default?: string;
  description: string;
}

export interface ApiEntry {
  name: string;
  type?: string;
  description: string;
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
  anatomy?: string;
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

const bare = (cell: string) => cell.replace(/^`|`$/g, '');

/** Prose as Base UI wrote it, with its line breaks closed up and its links pointed at base-ui.com. */
function prose(text: string) {
  return text
    .replace(/&#xA;/g, ' ')
    .replace(/\.(?=`[^`]+`:)/g, '. ')
    .replace(/\]\(\/react\/([^)]+?)(?:\.md)?(#[^)]*)?\)/g, '](https://base-ui.com/react/$1$2)')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Base UI documents Radio and Radio Group on one page. */
const PAGES: Record<string, string> = { radio: 'radio-group' };

const cache = new Map<string, Api | null>();

/** `namespace` is the name the component is imported by: `Dialog`, `NumberField`. */
export function getApi(base: string, namespace: string): Api | null {
  if (cache.has(base)) return cache.get(base)!;
  let markdown: string;
  try {
    markdown = readFileSync(path.join(reference, `${PAGES[base] ?? base}.md`), 'utf8');
  } catch {
    cache.set(base, null);
    return null;
  }

  const anatomy = /## Anatomy\n[\s\S]*?```[^\n]*\n([\s\S]*?)```/.exec(markdown)?.[1];
  const start = markdown.indexOf('\n## API reference');
  const end = markdown.indexOf('\n## ', start + 1);
  const body = start === -1 ? '' : markdown.slice(start, end === -1 ? undefined : end);

  const parts: ApiPart[] = [];
  for (const section of body.split(/\n(?=### )/).slice(1)) {
    const name = /^### (.+)/.exec(section)![1].trim();
    // `Root.Props`, `Root.State` and the like are types. The parts are the plain names.
    if (name.includes('.')) continue;
    const text = section.slice(section.indexOf('\n') + 1);
    const description = prose(text.split(/\n\*\*[^\n]+:\*\*/)[0].split('\n```')[0]);
    const props = tableAfter(section, `${name} Props`).map(([prop, type, fallback, about]) => ({
      name: prop,
      type: bare(type),
      default: fallback === '-' ? undefined : bare(fallback),
      description: prose(about ?? ''),
    }));
    const attributes = tableAfter(section, `${name} Data Attributes`).map(([attribute, type, about]) => ({
      name: bare(attribute),
      type: type === '-' ? undefined : bare(type),
      description: prose(about ?? ''),
    }));
    const variables = tableAfter(section, `${name} CSS Variables`).map(([variable, type, about]) => ({
      name: bare(variable),
      type: type === '-' ? undefined : bare(type),
      description: prose(about ?? ''),
    }));
    // A handle or a hook has neither props nor attributes. Base UI's own page is the place for those.
    if (!props.length && !attributes.length && !variables.length) continue;
    // `Button` and `RadioGroup` stand alone. `Popup` is `Dialog.Popup`.
    const written = name.startsWith(namespace) ? name : `${namespace}.${name}`;
    parts.push({ name: written, description, props, attributes, variables });
  }

  const api: Api = {
    anatomy: anatomy?.trim().replace(/@base-ui\/react/g, '@briar-ui/react').replace(/;\s*$/, ''),
    parts,
  };
  cache.set(base, api);
  return api;
}
