import type { Metadata } from 'next';
import type { ReactNode } from 'react';

/* The lab is a test bench. It is not linked, and search engines are asked to leave it out. */
export const metadata: Metadata = { title: 'Lab', robots: { index: false, follow: false } };

export default function LabLayout({ children }: { children: ReactNode }) {
  return children;
}
