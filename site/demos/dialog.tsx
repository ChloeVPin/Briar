'use client';

import { useState } from 'react';
import { Button } from '@briar-ui/react/button';
import { Dialog } from '@briar-ui/react/dialog';
import { Field } from '@briar-ui/react/field';
import { Form } from '@briar-ui/react/form';

export default function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Spring');

  const rename = (values: { name: string }) => {
    setName(values.name.trim() || name);
    setOpen(false);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <img src="/earth-studies/delta-thumb.webp" alt="" width={100} height={64} />
      <strong style={{ overflowWrap: 'anywhere' }}>{name}</strong>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger>Rename…</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Popup>
            <Dialog.Title>Rename issue</Dialog.Title>
            <Form onFormSubmit={rename} style={{ display: 'grid' }}>
              <Field.Root name="name" style={{ display: 'grid' }}>
                <Field.Control defaultValue={name} maxLength={24} aria-label="Name" />
              </Field.Root>
              <div style={{ display: 'flex', justifyContent: 'end', gap: 8 }}>
                <Dialog.Close>Cancel</Dialog.Close>
                <Button type="submit" variant="primary">
                  Rename
                </Button>
              </div>
            </Form>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
