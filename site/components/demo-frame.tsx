import type { ReactNode } from 'react';
import { SourceFrame } from './source-frame';

/**
 * A live component over the file that produced it. The source is on the page from the
 * start, with its `'use client'` line, so it can be read, copied and run as it stands.
 */
export function DemoFrame({
  preview,
  code,
  source,
  filename,
}: {
  preview: ReactNode;
  code: ReactNode;
  source: string;
  filename: string;
}) {
  return (
    <section className="demo" aria-label="Example">
      <div className="demo-stage">{preview}</div>
      <SourceFrame filename={filename} source={source} code={code} />
    </section>
  );
}
