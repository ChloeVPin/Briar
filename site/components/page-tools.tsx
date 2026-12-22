'use client';

import { CopyButton } from './copy-button';

/**
 * Every page of the docs is also served as Markdown, at its own address with `.md`. This
 * copies that text, for pasting into a note or a prompt, and links to it.
 */
export function PageTools({ path }: { path: string }) {
  const href = `${path}.md`;
  return (
    <p className="page-tools">
      <CopyButton
        label="Copy this page as Markdown"
        text={async () => {
          const response = await fetch(href);
          if (!response.ok) throw new Error(`${response.status}`);
          return response.text();
        }}
      />
      <a href={href} aria-label="This page as Markdown">
        Markdown
      </a>
    </p>
  );
}
