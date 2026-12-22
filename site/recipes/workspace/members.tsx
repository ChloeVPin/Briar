'use client';

import { useRef, useState } from 'react';
import { Avatar } from '@briar-ui/react/avatar';
import { Button } from '@briar-ui/react/button';
import { Field } from '@briar-ui/react/field';
import { Form } from '@briar-ui/react/form';
import { Select } from '@briar-ui/react/select';
import styles from './workspace.module.css';

/**
 * Someone who has only been invited is an address, with no name or picture yet. `corner` is
 * the part of a picture that is shown: at this size a whole landscape is a smudge.
 */
type Person = { email: string; role: string; name?: string; picture?: string; corner?: string };

const team: Person[] = [
  { name: 'Ada Park', email: 'ada@example.com', role: 'Owner', picture: '/earth-studies/delta-thumb.webp', corner: '100% 0' },
  { name: 'Noor Haddad', email: 'noor@example.com', role: 'Editor', picture: '/earth-studies/dunes-thumb.webp', corner: '0 100%' },
  { name: 'Iris Lam', email: 'iris@example.com', role: 'Viewer', picture: '/earth-studies/fans-thumb.webp', corner: '100% 0' },
];

const roles = ['Editor', 'Viewer'].map((role) => ({ value: role, label: role }));

export default function Members() {
  const [people, setPeople] = useState(team);
  const [email, setEmail] = useState('');
  const [added, setAdded] = useState('');
  const input = useRef<HTMLInputElement>(null);

  const address = email.trim().toLowerCase();

  function add() {
    setPeople((list) => [...list, { email: address, role: 'Viewer' }]);
    setAdded(address);
    setEmail('');
    // Ready for the next one.
    input.current?.focus();
  }

  return (
    <section className={`briar-floating ${styles.panel}`} aria-labelledby="members-title">
      <h2 id="members-title" className={styles.title}>
        Share Fieldwork
      </h2>

      {/* Checked on leaving the field and on Add, so nobody is corrected while they type. */}
      <Form className={styles.invite} validationMode="onBlur" onFormSubmit={add}>
        <Field.Root
          name="email"
          className={styles.field}
          validate={() => {
            const known = people.find((person) => person.email === address);
            return known ? `${known.name ?? known.email} is already here.` : null;
          }}
        >
          <Field.Label>Add by email</Field.Label>
          <div className={styles.entry}>
            <Field.Control
              ref={input}
              type="email"
              maxLength={254}
              autoComplete="off"
              placeholder="name@example.com"
              value={email}
              onValueChange={(value) => {
                setEmail(value);
                setAdded('');
              }}
            />
            <Button type="submit" disabled={!address}>
              Add
            </Button>
          </div>
          <div className={styles.answer} role="status">
            <Field.Error match="typeMismatch">That is not a full address.</Field.Error>
            <Field.Error match="customError" />
            <p>{added && `${added} can view.`}</p>
          </div>
        </Field.Root>
      </Form>

      <ul className={styles.people} aria-label="People">
        {people.map((person) => (
          <li key={person.email}>
            <Avatar.Root data-size="lg">
              <Avatar.Image
                className={styles.picture}
                src={person.picture}
                alt=""
                style={{ objectPosition: person.corner, transformOrigin: person.corner }}
              />
              {/* Shown for someone with no picture. The delay keeps it from flashing before one. */}
              <Avatar.Fallback delay={person.picture ? 600 : 0} aria-hidden="true">
                {(person.name ?? person.email)[0].toUpperCase()}
              </Avatar.Fallback>
            </Avatar.Root>
            <span className={styles.who}>
              <strong>{person.name ?? person.email}</strong>
              <small>{person.name ? person.email : 'Invited'}</small>
            </span>
            {person.role === 'Owner' ? (
              <span className={styles.owner}>Owner</span>
            ) : (
              <Select.Root
                items={roles}
                value={person.role}
                onValueChange={(role) => {
                  if (role) setPeople((list) => list.map((item) => (item === person ? { ...item, role } : item)));
                }}
              >
                <Select.Trigger className={styles.role} aria-label={`Role of ${person.name ?? person.email}`}>
                  <Select.Value />
                  <Select.Icon />
                </Select.Trigger>
                <Select.Portal>
                  <Select.Positioner>
                    <Select.Popup aria-label="Role">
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
    </section>
  );
}
