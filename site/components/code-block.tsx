import { codeToTokensBase, type BundledLanguage } from 'shiki';
import { CopyButton } from './copy-button';

/**
 * Kanagawa tells the kinds of words in code apart, each by a colour of its own. A page only
 * says the kind, because a file has thousands of words. `code.css` has the colours, once.
 */
const kinds: Record<string, string> = {
  '#4e8ca2': 'mark',
  '#77713f': 'sign',
  '#624c83': 'keyword',
  '#cc6d00': 'keyword',
  '#d9a594': 'keyword',
  '#597b75': 'type',
  '#4d699b': 'call',
  '#6693bf': 'call',
  '#6f894e': 'string',
  '#b35b79': 'number',
  '#e82424': 'number',
  '#716e61': 'comment',
};

/** Words of one kind in a row are one element, with the space between them. */
async function highlight(code: string, lang: string) {
  const lines = await codeToTokensBase(code, { lang: lang as BundledLanguage, theme: 'kanagawa-lotus' });
  const runs: { kind?: string; text: string }[] = [];
  for (const { content, color = '' } of lines.flatMap<{ content: string; color?: string }>((line, index) => (index ? [{ content: '\n' }, ...line] : line))) {
    const kind = kinds[color.toLowerCase()];
    const last = runs.at(-1);
    if (last && (last.kind === kind || !content.trim())) last.text += content;
    else runs.push({ kind, text: content });
  }
  return runs
    .map(({ kind, text }) => {
      const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
      return kind ? `<span class="${kind}">${safe}</span>` : safe;
    })
    .join('');
}

/**
 * Highlighted on the server. On its own a block is a sheet of paper with a copy button. With
 * `bare`, it is only the highlighted lines, for a frame that supplies its own header.
 */
export async function CodeBlock({ code, lang = 'tsx', bare = false }: { code: string; lang?: string; bare?: boolean }) {
  const lines = (
    <pre>
      <code dangerouslySetInnerHTML={{ __html: await highlight(code.trim(), lang) }} />
    </pre>
  );
  if (bare) return <div className="code">{lines}</div>;
  return (
    <div className="code code-plain">
      {lines}
      <CopyButton label="Copy code" />
    </div>
  );
}
