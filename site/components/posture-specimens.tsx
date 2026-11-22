'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Button } from '@briar-ui/react/button';
import { Checkbox } from '@briar-ui/react/checkbox';
import { Input } from '@briar-ui/react/input';
import { Slider } from '@briar-ui/react/slider';
import { Switch } from '@briar-ui/react/switch';
import { Tabs } from '@briar-ui/react/tabs';
import { Toggle } from '@briar-ui/react/toggle';
import { CheckIcon } from '@briar-ui/react/icons';

function Posture({ name, says, children }: { name: string; says: string; children: ReactNode }) {
  return (
    <figure className="posture">
      <div className="posture-stage">{children}</div>
      <figcaption>
        <strong>{name}</strong>
        <span>{says}</span>
      </figcaption>
    </figure>
  );
}

/** The four postures, each shown by parts that take it. Everything here works. */
export function PostureBoard() {
  return (
    <div className="posture-board">
      <Posture name="Raised" says="Press me.">
        <Button>Cancel</Button>
        <Button variant="primary">Save</Button>
        <Toggle defaultPressed aria-label="Bold">
          <strong>B</strong>
        </Toggle>
      </Posture>
      <Posture name="Recessed" says="Fill me.">
        <Input aria-label="Name" placeholder="Name" style={{ inlineSize: '8rem' }} />
        <Checkbox.Root aria-label="Remember">
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Switch.Root aria-label="Notify">
          <Switch.Thumb />
        </Switch.Root>
      </Posture>
      <Posture name="Floating" says="I am temporary.">
        {/* A menu, held open as a drawing: the same classes a real one carries. */}
        <div className="briar-floating posture-float" role="img" aria-label="A menu with three rows">
          <div className="briar-item" data-highlighted="">
            Rename
          </div>
          <div className="briar-item">Duplicate</div>
          <div className="briar-item">Move to…</div>
        </div>
      </Posture>
      <Posture name="Flush" says="I am the page.">
        <Tabs.Root defaultValue="one">
          <Tabs.List>
            <Tabs.Tab value="one">General</Tabs.Tab>
            <Tabs.Tab value="two">Members</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </Posture>
    </div>
  );
}

const steps = [0, 0.2, 0.5, 1];

/** The same five parts at four strengths of relief, each set on its own cell. */
export function ReliefScale() {
  return (
    <div className="relief-scale">
      {steps.map((relief) => (
        <figure key={relief} style={{ '--briar-relief': relief } as CSSProperties}>
          <div className="relief-stage">
            <Button>
              <CheckIcon />
              Done
            </Button>
            <Button variant="primary">Save</Button>
            <Input aria-label={`A field at relief ${relief}`} defaultValue="Briar" />
            <span className="relief-row">
              <Checkbox.Root defaultChecked aria-label={`A checked box at relief ${relief}`}>
                <Checkbox.Indicator />
              </Checkbox.Root>
              <Checkbox.Root aria-label={`An empty box at relief ${relief}`}>
                <Checkbox.Indicator />
              </Checkbox.Root>
              <Switch.Root defaultChecked aria-label={`A switch at relief ${relief}`}>
                <Switch.Thumb />
              </Switch.Root>
            </span>
            <Slider.Root defaultValue={60} aria-label={`A slider at relief ${relief}`}>
              <Slider.Control>
                <Slider.Track>
                  <Slider.Indicator />
                  <Slider.Thumb />
                </Slider.Track>
              </Slider.Control>
            </Slider.Root>
          </div>
          <figcaption>
            <code>{relief}</code>
            {relief === 0 ? 'Flat, and complete' : relief === 0.2 ? 'The default' : relief === 1 ? 'The strength of 2010' : ''}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
