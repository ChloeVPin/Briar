'use client';

import { ArrowUpRightIcon, CopyIcon, SearchIcon } from '@briar-ui/react/icons';
import { Tooltip } from '@briar-ui/react/tooltip';

const tools = [
  { name: 'Look closer', icon: <SearchIcon /> },
  { name: 'Copy link', icon: <CopyIcon /> },
  { name: 'Open in a new window', icon: <ArrowUpRightIcon /> },
];

export default function TooltipDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <img src="/earth-studies/fans-thumb.webp" alt="" width={125} height={80} />
      <div>
        <strong>Fans of the Arctic</strong>
        <div>Pages 28 and 29</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <Tooltip.Provider>
            {tools.map(({ name, icon }) => (
              <Tooltip.Root key={name}>
                <Tooltip.Trigger data-icon-only aria-label={name}>
                  {icon}
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Positioner side="bottom">
                    <Tooltip.Popup>{name}</Tooltip.Popup>
                  </Tooltip.Positioner>
                </Tooltip.Portal>
              </Tooltip.Root>
            ))}
          </Tooltip.Provider>
        </div>
      </div>
    </div>
  );
}
