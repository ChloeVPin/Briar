'use client';

import { declarations, useFinish } from './finish-store';
import { Knobs } from './knobs';

/** The knobs beside the rule they write: the one applied to this page, and the one that is copied. */
export function Finish() {
  const finish = useFinish();
  return (
    <div className="tray finish">
      <Knobs />
      <pre>
        <code>
          {':root {\n'}
          {Object.entries(declarations(finish)).map(([name, value]) => (
            <span key={name}>
              {`  ${name}: `}
              <b>{value}</b>
              {';\n'}
            </span>
          ))}
          {'}'}
        </code>
      </pre>
    </div>
  );
}
