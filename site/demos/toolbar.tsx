'use client';

import { useState } from 'react';
import { Toggle } from '@briar-ui/react/toggle';
import { Toolbar } from '@briar-ui/react/toolbar';

export default function ToolbarDemo() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [size, setSize] = useState(10);
  const Text = italic ? 'em' : 'span';

  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: 16 }}>
      <Toolbar.Root aria-label="Text">
        <Toolbar.Button render={<Toggle pressed={bold} onPressedChange={setBold} />}>
          Bold
        </Toolbar.Button>
        <Toolbar.Button
          render={<Toggle pressed={italic} onPressedChange={setItalic} />}
        >
          Italic
        </Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Input
          aria-label="Size"
          defaultValue="10 pt"
          onChange={(event) => setSize(parseFloat(event.target.value) || 10)}
        />
        <Toolbar.Separator />
        <Toolbar.Link href="/docs/components/toolbar">Help</Toolbar.Link>
      </Toolbar.Root>
      <Text style={{ fontWeight: bold ? 600 : 400, fontSize: `${size}pt` }}>
        Up by the stream, home along the wall.
      </Text>
    </div>
  );
}
