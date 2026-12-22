import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { CSSProperties } from 'react';
import { spans, type Block, type Page } from '@/content/doc';
import { site } from '@/content/site';
import { articleJsonLd } from '@/lib/metadata';
import { CodeBlock } from './code-block';
import { ArticleContents, type Section } from './article-contents';
import { ArticleHead } from './article-head';
import { JsonLd } from './json-ld';
import { Rich } from './rich';
import { SourceFrame } from './source-frame';

async function File({ file, lang }: { file: string; lang: string }) {
  const text = await readFile(path.join(process.cwd(), 'recipes', file), 'utf8');
  return (
    <SourceFrame
      filename={path.basename(file)}
      lines={text.trim().split('\n').length}
      code={<CodeBlock lang={lang} code={text} bare />}
    />
  );
}

/** `1. A heading` has its number apart from its words. It is still read, and found, as one line. */
const NUMBERED = /^(\d+\.) (.+)$/;

function Words({ text }: { text: string }) {
  const [, number, words] = NUMBERED.exec(text) ?? [];
  if (!number) return text;
  return (
    <>
      <span>{number}</span>
      {` ${words}`}
    </>
  );
}

/** `**A term.** What is said of it.` A list in which every item opens like this is set in two columns. */
const TERM = /^\*\*([^*]+?)\.?\*\* (.+)$/;

function List({ kind: Kind, items }: { kind: 'ul' | 'ol'; items: string[] }) {
  const terms = items.map((item) => TERM.exec(item));
  if (terms.every((term) => term !== null)) {
    return (
      <Kind className="terms" data-short={terms.every(([, term]) => term.length <= 10) ? '' : undefined}>
        {terms.map(([item, term, text]) => (
          <li key={item}>
            <strong>{term}</strong>
            <span>
              <Rich text={text} />
            </span>
          </li>
        ))}
      </Kind>
    );
  }
  return (
    <Kind>
      {items.map((item) => (
        <li key={item}>
          <Rich text={item} />
        </li>
      ))}
    </Kind>
  );
}

type TableBlock = Extract<Block, { kind: 'table' }>;

/** How far a cell runs on one line, in rem, near enough. Code is wider than text. */
const reach = (cell: string) =>
  spans(cell).reduce((sum, { kind, text }) => sum + text.length * (kind === 'code' ? 0.49 : 0.44), 0);

const FIGURE = /^[\d.]+(:1|px)$/;

/** Figures of more than one length are set to the right, so that their units line up. */
const uneven = (cells: string[]) =>
  cells.every((cell) => FIGURE.test(cell)) && new Set(cells.map((cell) => cell.length)).size > 1;

/**
 * A column is as wide as the longest thing in it, and sentences share what is left. On a
 * phone that thing is given about three lines, so that as much as can be is on the screen.
 * Tables under the same headings are measured together, so their columns line up down the page.
 */
function Table({ block, doc }: { block: TableBlock; doc: Page }) {
  const above = doc.blocks.slice(0, doc.blocks.indexOf(block)).filter((other) => other.kind === 'h2' || other.kind === 'h3').at(-1);
  const alike = doc.blocks.filter((other): other is TableBlock => other.kind === 'table' && `${other.head}` === `${block.head}`);
  const columns = block.head.map((heading, index) => {
    const cells = alike.flatMap(({ rows }) => rows.map((row) => row[index]));
    const width = Math.max(...[heading, ...cells].map(reach));
    return {
      style: width < 16 ? ({ '--_width': `${width + 1.5}rem` } as CSSProperties) : undefined,
      least: { minInlineSize: `${Math.min(width / 3, 6.75)}rem` },
      cell: {
        'data-holds': width < 7 ? 'word' : width < 16 ? 'phrase' : 'sentence',
        'data-figures': uneven(cells) ? '' : undefined,
      },
    };
  });
  return (
    <div className="table-scroll" role="group" aria-label={above?.text ?? doc.title}>
      <table>
        <colgroup>
          {columns.map(({ style }, index) => (
            <col key={index} style={style} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {block.head.map((heading, index) => (
              <th key={index} scope="col" style={columns[index].least} {...columns[index].cell}>
                <Rich text={heading} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map(([name, ...cells], row) => (
            <tr key={row}>
              <th scope="row" {...columns[0].cell}>
                <Rich text={name} />
              </th>
              {cells.map((cell, index) => (
                <td key={index} {...columns[index + 1].cell}>
                  <Rich text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Piece({ block, doc }: { block: Block; doc: Page }) {
  switch (block.kind) {
    case 'h2':
      return (
        <h2 id={block.id}>
          <Words text={block.text} />
        </h2>
      );
    case 'h3':
      return (
        <h3 id={block.id} className={NUMBERED.test(block.text) ? 'numbered' : undefined}>
          <Words text={block.text} />
        </h3>
      );
    case 'p':
      return (
        <p>
          <Rich text={block.text} />
        </p>
      );
    case 'ul':
    case 'ol':
      return <List kind={block.kind} items={block.items} />;
    case 'code':
      return <CodeBlock lang={block.lang} code={block.code} />;
    case 'table':
      return <Table block={block} doc={doc} />;
    case 'live':
      return block.node;
    case 'source':
      return <File file={block.file} lang={block.lang} />;
  }
}

/** A page of the docs, drawn from its description, and beside it what is on it. */
export function DocPage({
  doc,
  trail = [],
  parts = [],
}: {
  doc: Page;
  /** The pages it is under, below the first. */
  trail?: [name: string, path: string][];
  /** What is listed after its headings: the parts in the reference of a component. */
  parts?: Section[];
}) {
  const address = `/docs/${doc.slug}`;
  const headings = doc.blocks.flatMap((block) => (block.kind === 'h2' ? { id: block.id, title: block.text } : []));
  const sections = [...headings, ...parts];
  return (
    <>
      <main id="content" tabIndex={-1} className="article">
        <JsonLd
          data={articleJsonLd({
            title: doc.title,
            description: doc.description,
            path: address,
            trail: [[site.name, '/'], ...trail],
          })}
        />
        <ArticleHead title={doc.heading ?? doc.title} path={address} />
        <p className="lede">
          <Rich text={doc.lede} />
        </p>
        {doc.blocks.map((block, index) => (
          <Piece key={index} block={block} doc={doc} />
        ))}
      </main>
      {sections.length > 1 ? <ArticleContents sections={sections} /> : null}
    </>
  );
}
