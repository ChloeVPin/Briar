'use client';

import { useState } from 'react';
import { Avatar } from '@briar-ui/react/avatar';
import { Button } from '@briar-ui/react/button';
import { Field } from '@briar-ui/react/field';
import { Select } from '@briar-ui/react/select';
import { PlusIcon } from '@briar-ui/react/icons';
import styles from './workspace.module.css';

const initialMembers = [
  { name: 'Ada Martin', email: 'ada@example.com', role: 'Owner' },
  { name: 'Kit Howard', email: 'kit@example.com', role: 'Editor' },
  { name: 'Nora Ellis', email: 'nora@example.com', role: 'Viewer' },
];

const roles = ['Editor', 'Viewer'].map((role) => ({ value: role, label: role }));

export default function Members() {
  const [members, setMembers] = useState(initialMembers);
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [duplicate, setDuplicate] = useState(false);

  return (
    <section aria-label="Project members" className={styles.card}>
      <h2>Project members</h2>
      <p className={styles.subtitle}>Manage access to Fieldwork.</p>
      <ul className={styles.members}>
        {members.map((member, index) => (
          <li key={member.email}>
            <Avatar.Root aria-hidden="true" className={styles.avatar} data-tone={index % 3}>
              <Avatar.Fallback>
                {member.name
                  .split(' ')
                  .slice(0, 2)
                  .map((part) => part.charAt(0).toUpperCase())
                  .join('')}
              </Avatar.Fallback>
            </Avatar.Root>
            <span className={styles.identity}>
              <strong>{member.name}</strong>
              <small>{member.email}</small>
            </span>
            {member.role === 'Owner' ? (
              <span className={styles.owner}>Owner</span>
            ) : (
              <Select.Root
                items={roles}
                value={member.role}
                onValueChange={(role) => {
                  if (!role) return;
                  setMembers((list) =>
                    list.map((item) => (item.email === member.email ? { ...item, role } : item)),
                  );
                  setFeedback(`${member.name} is now a ${role.toLowerCase()}.`);
                }}
              >
                <Select.Trigger aria-label={`Role for ${member.email}`}>
                  <Select.Value />
                  <Select.Icon />
                </Select.Trigger>
                <Select.Portal>
                  <Select.Positioner>
                    <Select.Popup>
                      {roles.map((role) => (
                        <Select.Item key={role.value} value={role.value}>
                          <Select.ItemIndicator />
                          <Select.ItemText>{role.label}</Select.ItemText>
                        </Select.Item>
                      ))}
                    </Select.Popup>
                  </Select.Positioner>
                </Select.Portal>
              </Select.Root>
            )}
          </li>
        ))}
      </ul>
      <form
        className={styles.add}
        onSubmit={(e) => {
          e.preventDefault();
          const address = email.trim().toLowerCase();
          if (members.some((item) => item.email === address)) {
            setDuplicate(true);
            setFeedback('This person is already a member.');
            return;
          }
          setMembers((list) => [...list, { name: address.split('@')[0], email: address, role: 'Viewer' }]);
          setEmail('');
          setFeedback(`Added ${address} to this preview.`);
        }}
      >
        <Field.Root>
          <Field.Label>Add a member</Field.Label>
          <div className={styles.inputRow}>
            <Field.Control
              type="email"
              required
              placeholder="name@example.com"
              value={email}
              maxLength={254}
              aria-invalid={duplicate || undefined}
              onChange={(e) => {
                setEmail(e.target.value);
                setDuplicate(false);
                setFeedback('');
              }}
            />
            <Button type="submit">
              <PlusIcon />
              Add
            </Button>
          </div>
        </Field.Root>
      </form>
      <p role="status" className={styles.feedback}>
        {feedback}
      </p>
    </section>
  );
}
