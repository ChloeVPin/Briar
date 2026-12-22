import type { ReactNode } from 'react';
import Link from 'next/link';
import type { Component } from '@/content/components';
import { SourceFrame } from './source-frame';

/**
 * A live component over the file that produced it, and the posture its main part takes. The
 * source is on the page from the start, with its `'use client'` line, so it can be read,
 * copied and run as it stands.
 */
export function DemoFrame({
  preview,
  posture,
  code,
  lines,
  filename,
}: {
  preview: ReactNode;
  posture: Component['posture'];
  code: ReactNode;
  lines: number;
  filename: string;
}) {
  return (
    <section className="demo" aria-label="Example">
      <Link className="demo-posture" href="/docs/postures" prefetch={false}>
        <span className="sr-only">Posture: </span>
        {posture}
        <i className="disc" data-posture={posture} aria-hidden="true" />
      </Link>
      <div className="demo-stage">{preview}</div>
      <SourceFrame filename={filename} lines={lines} code={code} />
    </section>
  );
}
