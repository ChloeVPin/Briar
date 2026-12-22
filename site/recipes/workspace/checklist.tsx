'use client';

import { useState } from 'react';
import { Avatar } from '@briar-ui/react/avatar';
import { Button } from '@briar-ui/react/button';
import { Checkbox } from '@briar-ui/react/checkbox';
import { CheckboxGroup } from '@briar-ui/react/checkbox-group';
import { Progress } from '@briar-ui/react/progress';
import styles from './workspace.module.css';

// `corner` is the part of a picture that is shown: at this size a whole landscape is a smudge.
const ada = { name: 'Ada Park', picture: '/earth-studies/delta-thumb.webp', corner: '100% 0' };
const noor = { name: 'Noor Haddad', picture: '/earth-studies/dunes-thumb.webp', corner: '0 100%' };
const iris = { name: 'Iris Lam', picture: '/earth-studies/fans-thumb.webp', corner: '100% 0' };

const checks = [
  { name: 'Keyboard navigation', person: ada },
  { name: 'Dark appearance', person: noor },
  { name: 'Touch targets', person: iris },
  { name: 'Reduced motion', person: ada },
];

export default function Checklist() {
  const [done, setDone] = useState(['Keyboard navigation', 'Dark appearance']);
  const [released, setReleased] = useState(false);
  const count = `${done.length} of ${checks.length}`;

  return (
    <section className={`briar-floating ${styles.panel}`} data-narrow="" aria-labelledby="checklist-title">
      <Progress.Root
        className={styles.progress}
        value={done.length}
        max={checks.length}
        getAriaValueText={() => `${count} checks done`}
      >
        <Progress.Label id="checklist-title" className={styles.title} render={<h2 />}>
          Version 2.4
        </Progress.Label>
        <Progress.Value>{() => count}</Progress.Value>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>

      <CheckboxGroup
        className={styles.checks}
        aria-label="Checks"
        value={done}
        onValueChange={(value) => {
          setDone(value);
          setReleased(false);
        }}
      >
        {checks.map(({ name, person }) => (
          <label key={name}>
            <Checkbox.Root value={name}>
              <Checkbox.Indicator />
            </Checkbox.Root>
            {name}
            <Avatar.Root data-size="sm">
              <Avatar.Image
                className={styles.picture}
                src={person.picture}
                alt={person.name}
                style={{ objectPosition: person.corner, transformOrigin: person.corner }}
              />
              <Avatar.Fallback delay={600}>{person.name[0]}</Avatar.Fallback>
            </Avatar.Root>
          </label>
        ))}
      </CheckboxGroup>

      <div className={styles.foot}>
        <p role="status">{released && 'Version 2.4 is out.'}</p>
        <Button
          variant="primary"
          disabled={released || done.length < checks.length}
          // Pressing it disables it, and the keyboard stays where it is.
          focusableWhenDisabled
          onClick={() => setReleased(true)}
        >
          Release
        </Button>
      </div>
    </section>
  );
}
