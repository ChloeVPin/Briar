import { demos } from '@/demos';
import { Chips } from './chips';

const slugs = [
  'accordion', 'autocomplete', 'avatar', 'checkbox-group', 'collapsible', 'combobox', 'context-menu', 'drawer',
  'fieldset', 'form', 'menubar', 'meter', 'navigation-menu', 'number-field', 'otp-field', 'preview-card',
  'progress', 'scroll-area', 'toast', 'toolbar',
];

/** Every component added in the second pass, on one page, for testing. */
export default function LabMore() {
  return (
    <main id="content" tabIndex={-1} style={{ padding: 48, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 40, maxWidth: 960 }}>
      {slugs.map((slug) => {
        const Demo = demos[slug]!;
        return (
          <section key={slug} data-lab={slug} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
            <div style={{ fontSize: 11, color: 'var(--briar-ink-3)' }}>{slug}</div>
            <Demo />
          </section>
        );
      })}
      <section data-lab="chips" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--briar-ink-3)' }}>combobox, multiple</div>
        <Chips />
      </section>
    </main>
  );
}
