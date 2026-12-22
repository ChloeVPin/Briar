import type { ReactNode } from 'react';
import { Sidebar } from '@/components/sidebar';

/** The rail, and what a page puts beside it: its article, and the contents of that. */
export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="wrap docs">
      <Sidebar />
      {children}
    </div>
  );
}
