import type { ReactNode } from 'react';
import type { DocPlace } from './docs/pages';

/**
 * A page of the docs as data. One description is drawn twice: as the page, and as the
 * Markdown served beside it for programs that read instead of look.
 *
 * Text is written with four marks and no others: `code`, **strong**, *emphasis* and
 * [a link](/somewhere). They mean the same in both drawings.
 */
export type Block =
  | { kind: 'h2'; id: string; text: string }
  | { kind: 'h3'; id?: string; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'ul' | 'ol'; items: string[] }
  | { kind: 'code'; lang: string; code: string }
  | { kind: 'table'; head: string[]; rows: string[][] }
  /** Something that runs on the page. `text` is what a reader who cannot run it is told. */
  | { kind: 'live'; node: ReactNode; text?: string }
  /** A file of an example, shown whole. `file` is relative to `site/recipes`. */
  | { kind: 'source'; file: string; lang: string };

export interface Doc extends DocPlace {
  /** The heading on the page, when it is not the title. */
  heading?: string;
  /** One sentence for search results and share cards. */
  description: string;
  /** The paragraph under the heading. */
  lede: string;
  blocks: Block[];
}

/** A page as it is drawn. The lists it is filed in need more of it. */
export type Page = Omit<Doc, 'hint' | 'section'>;

export const h2 = (id: string, text: string): Block => ({ kind: 'h2', id, text });
export const h3 = (text: string, id?: string): Block => ({ kind: 'h3', id, text });
export const p = (text: string): Block => ({ kind: 'p', text });
export const ul = (...items: string[]): Block => ({ kind: 'ul', items });
export const ol = (...items: string[]): Block => ({ kind: 'ol', items });
export const code = (lang: string, source: string): Block => ({ kind: 'code', lang, code: source.trim() });
export const table = (head: string[], rows: string[][]): Block => ({ kind: 'table', head, rows });
export const live = (node: ReactNode, text?: string): Block => ({ kind: 'live', node, text });
export const source = (file: string, lang = 'tsx'): Block => ({ kind: 'source', file, lang });

export type Span =
  | { kind: 'text'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'strong'; text: string }
  | { kind: 'em'; text: string }
  | { kind: 'link'; text: string; href: string };

const MARKS = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)\s]+\))/g;

/** Splits a line of text into its marked and unmarked runs. */
export function spans(text: string): Span[] {
  return text
    .split(MARKS)
    .filter(Boolean)
    .map((part): Span => {
      if (part.startsWith('`')) return { kind: 'code', text: part.slice(1, -1) };
      if (part.startsWith('**')) return { kind: 'strong', text: part.slice(2, -2) };
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return { kind: 'em', text: part.slice(1, -1) };
      const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
      if (link) return { kind: 'link', text: link[1], href: link[2] };
      return { kind: 'text', text: part };
    });
}

/** The text with its marks taken off, for places that hold plain text only. */
export const plain = (text: string) =>
  spans(text)
    .map((span) => span.text)
    .join('');
