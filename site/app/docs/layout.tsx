import type { ReactNode } from 'react';
import { ArticleContents } from '@/components/article-contents';
import { Sidebar } from '@/components/sidebar';

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="wrap docs">
      <Sidebar />
      <main id="content" tabIndex={-1} className="article">
        {children}
      </main>
      <ArticleContents />
    </div>
  );
}
