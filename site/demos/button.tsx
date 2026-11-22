'use client';

import { Button } from '@briar-ui/react/button';
import { PlusIcon } from '@briar-ui/react/icons';

export default function ButtonDemo() {
  return (
    <>
      <Button variant="primary">Save</Button>
      <Button>Cancel</Button>
      <Button variant="danger">Delete</Button>
      <Button variant="ghost">Skip</Button>
      <Button>
        <PlusIcon />
        New file
      </Button>
      <Button disabled>Unavailable</Button>
    </>
  );
}
