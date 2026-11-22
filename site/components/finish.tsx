'use client';

import { useEffect, useState } from 'react';
import { Button } from '@briar-ui/react/button';
import { Slider } from '@briar-ui/react/slider';
import { CopyButton } from './copy-button';

const DEFAULTS = { relief: 20, radius: 6 };

/**
 * Briar's two loudest knobs, set on the root element, so the whole page answers: the
 * site is made of the components it documents. The rule on the right is the one that
 * is applied, and the one that is copied. Leaving the page puts the defaults back.
 */
export function Finish() {
  const [relief, setRelief] = useState(DEFAULTS.relief);
  const [radius, setRadius] = useState(DEFAULTS.radius);
  const changed = relief !== DEFAULTS.relief || radius !== DEFAULTS.radius;
  const rule = `:root {\n  --briar-relief: ${relief / 100};\n  --briar-radius: ${radius}px;\n}`;

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--briar-relief', String(relief / 100));
    root.style.setProperty('--briar-radius', `${radius}px`);
    return () => {
      root.style.removeProperty('--briar-relief');
      root.style.removeProperty('--briar-radius');
    };
  }, [relief, radius]);

  return (
    <div className="finish">
      <div className="finish-knobs">
        <Slider.Root value={relief} min={0} max={100} step={5} onValueChange={(value) => setRelief(value)}>
          <Slider.Label>Relief</Slider.Label>
          <Slider.Value>{() => `${relief}%`}</Slider.Value>
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb getAriaValueText={() => `${relief} percent`} />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
        <Slider.Root value={radius} min={0} max={12} step={1} onValueChange={(value) => setRadius(value)}>
          <Slider.Label>Radius</Slider.Label>
          <Slider.Value>{() => `${radius}px`}</Slider.Value>
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb getAriaValueText={() => `${radius} pixels`} />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </div>
      <div className="finish-rule">
        <pre>
          <code>{rule}</code>
        </pre>
        <div className="finish-actions">
          <Button
            disabled={!changed}
            onClick={() => {
              setRelief(DEFAULTS.relief);
              setRadius(DEFAULTS.radius);
            }}
          >
            Reset
          </Button>
          <CopyButton text={rule}>Copy rule</CopyButton>
          <span role="status">{changed ? 'Applied to this page' : 'The defaults'}</span>
        </div>
      </div>
    </div>
  );
}
