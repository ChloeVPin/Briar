'use client';

import { useState } from 'react';
import { Checkbox } from '@briar-ui/react/checkbox';
import { Progress } from '@briar-ui/react/progress';
import styles from './workspace.module.css';

const checks = ['Keyboard navigation', 'Dark appearance', 'Touch targets', 'Reduced motion'];

export default function Checklist() {
  const [done, setDone] = useState([true, true, false, false]);
  const count = done.filter(Boolean).length;
  return (
    <section aria-label="Release checklist" className={styles.card}>
      <h2>Release checklist</h2>
      <p className={styles.subtitle} role="status">
        {count === checks.length ? 'Ready to ship.' : `${count} of ${checks.length} checks complete.`}
      </p>
      <div className={styles.progress}>
        <Progress.Root value={count} max={checks.length} aria-label="Release checks complete">
          <Progress.Track>
            <Progress.Indicator />
          </Progress.Track>
        </Progress.Root>
      </div>
      <div className={styles.checks}>
        {checks.map((label, index) => (
          <label key={label} data-complete={done[index]}>
            <Checkbox.Root
              checked={done[index]}
              onCheckedChange={(checked) =>
                setDone((list) => list.map((value, i) => (i === index ? checked : value)))
              }
            >
              <Checkbox.Indicator />
            </Checkbox.Root>
            <span>{label}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
