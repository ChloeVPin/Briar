'use client';

import { Toast } from '@briar-ui/react/toast';
import { Button } from '@briar-ui/react/button';

function SaveButton() {
  const toasts = Toast.useToastManager();
  return (
    <Button
      onClick={() => {
        toasts.add({ title: 'Changes saved', description: 'Everyone on the project can see them now.' });
      }}
    >
      Save changes
    </Button>
  );
}

function Toasts() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Content>
        <Toast.Title />
        <Toast.Description />
        <Toast.Close />
      </Toast.Content>
    </Toast.Root>
  ));
}

export default function ToastDemo() {
  return (
    <Toast.Provider>
      <SaveButton />
      <Toast.Portal>
        <Toast.Viewport>
          <Toasts />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
