import { Avatar } from '@briar-ui/react/avatar';

const people = ['MK', 'JP', 'AL'];

export default function AvatarDemo() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      {people.map((initials) => (
        <Avatar.Root key={initials}>
          <Avatar.Fallback>{initials}</Avatar.Fallback>
        </Avatar.Root>
      ))}
    </div>
  );
}
