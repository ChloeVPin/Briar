'use client';

import { useState } from 'react';
import { Button } from '@briar-ui/react/button';
import { Dialog } from '@briar-ui/react/dialog';
import { Field } from '@briar-ui/react/field';

export default function DialogDemo() {
  const [name, setName] = useState('Field notes');
  const [draft, setDraft] = useState(name);
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(name);
        setOpen(next);
      }}
    >
      <span role="status" style={{ maxWidth: '100%', overflowWrap: 'anywhere' }}>
        {name}
      </span>
      <Dialog.Trigger>Rename…</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Rename project</Dialog.Title>
          <Dialog.Description>Choose the name shown in the preview.</Dialog.Description>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!draft.trim()) return;
              setName(draft.trim());
              setOpen(false);
            }}
          >
            <Field.Root style={{ marginBlockStart: '0.75rem' }}>
              <Field.Label>Name</Field.Label>
              <Field.Control
                required
                maxLength={80}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                style={{ inlineSize: '100%' }}
              />
            </Field.Root>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginBlockStart: '1rem' }}>
              <Dialog.Close type="button">Cancel</Dialog.Close>
              <Button type="submit" disabled={!draft.trim()} variant="primary">
                Rename
              </Button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
