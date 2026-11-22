'use client';

import { AlertDialog } from '@briar-ui/react/alert-dialog';

export default function AlertDialogDemo() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger>Delete…</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Popup>
          <AlertDialog.Title>Delete project?</AlertDialog.Title>
          <AlertDialog.Description>This removes the project and its history. It can’t be undone.</AlertDialog.Description>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginBlockStart: '0.75rem' }}>
            <AlertDialog.Close>Cancel</AlertDialog.Close>
            <AlertDialog.Close data-variant="danger">Delete</AlertDialog.Close>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
