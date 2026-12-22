'use client';

import { PreviewCard } from '@briar-ui/react/preview-card';

const lena = 'https://science.nasa.gov/earth/earth-observatory/lena-river-delta-2704/';

export default function PreviewCardDemo() {
  return (
    <div style={{ width: 'min(22rem, 100%)' }}>
      <strong>Rivers, seen from orbit</strong>
      <p>
        A river that reaches the sea slows down, and drops what it was carrying.{' '}
        <PreviewCard.Root>
          <PreviewCard.Trigger href={lena}>The Lena delta</PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner>
              <PreviewCard.Popup style={{ display: 'grid', gap: 8 }}>
                <img src="/earth-studies/delta-thumb.webp" alt="" width={150} height={96} />
                The Lena, in false colour
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>{' '}
        is what comes of that, a grain at a time, over thousands of years.
      </p>
    </div>
  );
}
