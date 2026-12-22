'use client';

import { Button } from '@briar-ui/react/button';
import { Input } from '@briar-ui/react/input';

export default function InputDemo() {
  return (
    <div style={{ width: 'min(20rem, 100%)' }}>
      <strong>Hear when the next issue is out</strong>
      <div>One letter a season, and nothing else.</div>
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <Input
          type="email"
          placeholder="you@example.com"
          aria-label="Your email address"
          style={{ flex: 1 }}
        />
        <Button>Subscribe</Button>
      </div>
    </div>
  );
}
