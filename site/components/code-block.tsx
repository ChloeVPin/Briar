import { codeToHtml } from 'shiki';
import { CopyButton } from './copy-button';

/**
 * Highlighted on the server. Colours come from `light-dark()`, so they follow the scheme.
 *
 * On its own a block is a sheet of paper with a copy button. With `bare`, it is only the
 * highlighted lines, for a frame that supplies its own header.
 */
export async function CodeBlock({ code, lang = 'tsx', bare = false }: { code: string; lang?: string; bare?: boolean }) {
  const source = code.trim();
  const html = await codeToHtml(source, {
    lang,
    themes: { light: 'min-light', dark: 'min-dark' },
    defaultColor: false,
  });
  if (bare) return <div className="code" dangerouslySetInnerHTML={{ __html: html }} />;
  return (
    <div className="code code-plain">
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <CopyButton text={source} label="Copy code" />
    </div>
  );
}
