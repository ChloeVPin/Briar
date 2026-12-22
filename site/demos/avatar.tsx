'use client';

import { Avatar } from '@briar-ui/react/avatar';

const people = [
  { name: 'Ada Park', role: 'Editor', initials: 'AP', photo: 'delta' },
  { name: 'Noor Haddad', role: 'Photographer', initials: 'NH', photo: 'dunes' },
  { name: 'Iris Lam', role: 'Illustrator', initials: 'IL', photo: 'fans' },
  { name: 'Tomas Lind', role: 'Printer', initials: 'TL' },
];

export default function AvatarDemo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px 40px' }}>
      {people.map(({ name, role, initials, photo }) => (
        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar.Root>
            <Avatar.Image src={photo && `/earth-studies/${photo}-thumb.webp`} alt="" />
            <Avatar.Fallback aria-hidden="true">{initials}</Avatar.Fallback>
          </Avatar.Root>
          <div>
            <strong>{name}</strong>
            <div>{role}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
