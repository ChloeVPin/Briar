'use client';

import { Toolbar } from '@briar-ui/react/toolbar';
import { Toggle } from '@briar-ui/react/toggle';
import { CopyIcon, SearchIcon } from '@briar-ui/react/icons';

export default function ToolbarDemo() {
  return (
    <Toolbar.Root aria-label="Formatting">
      <Toolbar.Group aria-label="Style">
        <Toolbar.Button render={<Toggle data-variant="ghost" defaultPressed />} aria-label="Bold">
          Bold
        </Toolbar.Button>
        <Toolbar.Button render={<Toggle data-variant="ghost" />} aria-label="Italic">
          Italic
        </Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Toolbar.Button data-icon-only aria-label="Copy">
        <CopyIcon />
      </Toolbar.Button>
      <Toolbar.Button data-icon-only aria-label="Find">
        <SearchIcon />
      </Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Link href="/docs/quick-start">Help</Toolbar.Link>
    </Toolbar.Root>
  );
}
