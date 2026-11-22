import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Block, Doc } from '@/content/doc';
import { site } from '@/content/site';
import { articleJsonLd } from '@/lib/metadata';
import { CodeBlock } from './code-block';
import { JsonLd } from './json-ld';
import { ArticleHead } from './article-head';
import { Rich } from './rich';
import { SourceFrame } from './source-frame';

async function File({ file, lang }: { file: string; lang: string }) {
  const text = await readFile(path.join(process.cwd(), 'recipes', file), 'utf8');
  return (
    <SourceFrame filename={path.basename(file)} source={text.trim()} code={<CodeBlock lang={lang} code={text} bare />} />
  );
}

function Piece({ block }: { block: Block }) {
  switch (block.kind) {
    case 'h2':
      return <h2 id={block.id}>{block.text}</h2>;
    case 'h3':
      return <h3 id={block.id}>{block.text}</h3>;
    case 'p':
      return (
        <p>
          <Rich text={block.text} />
        </p>
      );
    case 'ul':
    case 'ol': {
      const List = block.kind;
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </List>
      );
    }
    case 'code':
      return <CodeBlock lang={block.lang} code={block.code} />;
    case 'table':
      return (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell}>
                    <Rich text={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, index) => (
                <tr key={index}>
                  {row.map((cell, column) => (
                    <td key={column}>
                      <Rich text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'live':
      return <>{block.node}</>;
    case 'source':
      return <File file={block.file} lang={block.lang} />;
  }
}

/** A page of the docs, drawn from its description. */
export function DocPage({ doc }: { doc: Doc }) {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: doc.title,
          description: doc.description,
          path: `/docs/${doc.slug}`,
          trail: [[site.name, '/']],
        })}
      />
      <ArticleHead title={doc.heading ?? doc.title} path={`/docs/${doc.slug}`} />
      <p className="lede">
        <Rich text={doc.lede} />
      </p>
      {doc.blocks.map((block, index) => (
        <Piece key={index} block={block} />
      ))}
    </>
  );
}
