import { Demo } from '@/components/demo';
import { components } from '@/content/components';
import { States } from './states';

/* A test bench: the states no demo shows, then every demo. It is not linked, and search
   engines are asked to leave it out. */
export const metadata = { title: 'Lab', robots: { index: false, follow: false } };

export default function Lab() {
  return (
    <main id="content" tabIndex={-1} className="wrap" style={{ display: 'grid', gap: '2rem', paddingBlock: '3rem', fontSize: '0.8125rem' }}>
      <States />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 24rem), 1fr))', gap: '2.5rem' }}>
        {components.map(({ slug }) => (
          <section key={slug} data-lab={slug} style={{ minInlineSize: 0 }}>
            <p style={{ marginBlockEnd: '0.75rem', color: 'var(--briar-ink-2)' }}>{slug}</p>
            <Demo slug={slug} />
          </section>
        ))}
      </div>
    </main>
  );
}
