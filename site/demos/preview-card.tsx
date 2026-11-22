'use client';

import { PreviewCard } from '@briar-ui/react/preview-card';

export default function PreviewCardDemo() {
  return (
    <p style={{ margin: 0, fontSize: 'var(--briar-font)', lineHeight: '1.1875rem', maxInlineSize: '20rem' }}>
      The four postures come from one idea in the{' '}
      <PreviewCard.Root>
        <PreviewCard.Trigger href="/docs/tokens">tokens guide</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner>
            <PreviewCard.Popup>
              <div style={{ fontWeight: 600 }}>Tokens</div>
              <div style={{ color: 'var(--briar-ink-2)', lineHeight: '1.1875rem' }}>
                Relief, radius, accent and motion: a handful of numbers that every part is derived from.
              </div>
            </PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
      : a single light, from above.
    </p>
  );
}
