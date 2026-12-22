'use client';

import { AlertDialog } from '@briar-ui/react/alert-dialog';

export default function AlertDialogDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <img src="/earth-studies/fans-thumb.webp" alt="" width={100} height={64} />
      <div>
        <strong>Summer</strong>
        <div>64 pages, in draft</div>
      </div>
      <AlertDialog.Root>
        <AlertDialog.Trigger>Delete…</AlertDialog.Trigger>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop />
          <AlertDialog.Popup>
            <AlertDialog.Title>Delete Summer?</AlertDialog.Title>
            <AlertDialog.Description>
              The issue and its 64 pages can’t be brought back.
            </AlertDialog.Description>
            <div
              style={{ display: 'flex', justifyContent: 'end', gap: 8, marginTop: 12 }}
            >
              <AlertDialog.Close>Cancel</AlertDialog.Close>
              <AlertDialog.Close data-variant="danger">Delete</AlertDialog.Close>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </div>
  );
}
