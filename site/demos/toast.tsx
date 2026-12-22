'use client';

import { Button } from '@briar-ui/react/button';
import { Input } from '@briar-ui/react/input';
import { Toast } from '@briar-ui/react/toast';

const saved = { title: 'Changes saved', description: 'The printer can see them now.' };

function Editor() {
  const { add, toasts } = Toast.useToastManager();

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      <img src="/earth-studies/fans-thumb.webp" alt="" width={100} height={64} />
      <div style={{ display: 'grid', justifyItems: 'start', gap: 8 }}>
        <Input defaultValue="Above the tree line" aria-label="Title" />
        <Button onClick={() => add(saved)}>Save changes</Button>
      </div>
      <Toast.Portal>
        <Toast.Viewport>
          {toasts.map((toast) => (
            <Toast.Root key={toast.id} toast={toast}>
              <Toast.Content>
                <Toast.Title />
                <Toast.Description />
                <Toast.Close />
              </Toast.Content>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      </Toast.Portal>
    </div>
  );
}

export default function ToastDemo() {
  return (
    <Toast.Provider>
      <Editor />
    </Toast.Provider>
  );
}
