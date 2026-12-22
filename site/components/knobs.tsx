'use client';

import type { CSSProperties } from 'react';
import { Button } from '@briar-ui/react/button';
import { Slider } from '@briar-ui/react/slider';
import { Toggle } from '@briar-ui/react/toggle';
import { ToggleGroup } from '@briar-ui/react/toggle-group';
import { CopyButton } from './copy-button';
import { accents, asRule, defaults, isDefault, setFinish, useFinish } from './finish-store';

/** Briar's three loudest knobs. They are set on the root element, so the whole page answers. */
export function Knobs() {
  const finish = useFinish();
  const relief = Math.round(finish.relief * 100);
  return (
    <div className="knobs">
      <Slider.Root value={relief} min={0} max={100} step={5} onValueChange={(value) => setFinish({ relief: value / 100 })}>
        <Slider.Label>Relief</Slider.Label>
        <Slider.Value>{() => `${relief}%`}</Slider.Value>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb getAriaValueText={() => `${relief} percent`} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      <Slider.Root value={finish.radius} min={0} max={12} step={1} onValueChange={(radius) => setFinish({ radius })}>
        <Slider.Label>Radius</Slider.Label>
        <Slider.Value>{() => `${finish.radius}px`}</Slider.Value>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb getAriaValueText={() => `${finish.radius} pixels`} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      <div className="knobs-row">
        <span className="knobs-label">Accent</span>
        <ToggleGroup
          aria-label="Accent"
          value={[finish.accent]}
          // One accent is always chosen, so pressing the one that is down leaves it down.
          onValueChange={([accent]) => accent && setFinish({ accent })}
        >
          {accents.map(({ name, rule }) => (
            <Toggle key={name} value={name} aria-label={name} data-icon-only>
              <i className="knobs-swatch" style={rule as CSSProperties} />
            </Toggle>
          ))}
        </ToggleGroup>
      </div>
      <div className="knobs-actions">
        {/* Pressing it disables it. It keeps the focus all the same, or Tab would start again at the top. */}
        <Button disabled={isDefault(finish)} focusableWhenDisabled onClick={() => setFinish(defaults)}>
          Reset
        </Button>
        <CopyButton text={asRule(finish)}>Copy rule</CopyButton>
      </div>
    </div>
  );
}
