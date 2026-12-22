'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Button } from '@briar-ui/react/button';
import { Checkbox } from '@briar-ui/react/checkbox';
import { Input } from '@briar-ui/react/input';
import { Slider } from '@briar-ui/react/slider';
import { Switch } from '@briar-ui/react/switch';
import { Tabs } from '@briar-ui/react/tabs';
import { Toggle } from '@briar-ui/react/toggle';
import { ToggleGroup } from '@briar-ui/react/toggle-group';
import { CheckIcon } from '@briar-ui/react/icons';

/** One of four: a picture, its name, and parts at their real size. Everything in it works. */
function Specimen({
  label,
  picture,
  name,
  note,
  style,
  children,
}: {
  label: string;
  picture: ReactNode;
  name: ReactNode;
  note: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div className="specimen" role="group" aria-label={label} style={style}>
      {picture}
      <p>
        <strong>{name}</strong> <span>{note}</span>
      </p>
      {children}
    </div>
  );
}

function Posture({ name, height, children }: { name: string; height: string; children: ReactNode }) {
  return (
    <Specimen
      label={name}
      picture={<i className="disc" data-posture={name} aria-hidden="true" />}
      name={name}
      note={height}
    >
      {children}
    </Specimen>
  );
}

/** The four postures from the lowest to the highest, each as a petal and as parts that take it. */
export function PostureBoard() {
  return (
    <div className="tray posture-board">
      <Posture name="Recessed" height="Below the page">
        <Input aria-label="Name" placeholder="Name" />
        <label className="specimen-row">
          <Checkbox.Root>
            <Checkbox.Indicator />
          </Checkbox.Root>
          Remember me
        </label>
        <label className="specimen-row">
          <Switch.Root>
            <Switch.Thumb />
          </Switch.Root>
          Notify me
        </label>
      </Posture>
      <Posture name="Flush" height="Level with the page">
        <Tabs.Root defaultValue="notes">
          <Tabs.List>
            <Tabs.Tab value="notes">Notes</Tabs.Tab>
            <Tabs.Tab value="files">Files</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
          <Tabs.Panel value="notes">Proofs are due on Friday.</Tabs.Panel>
          <Tabs.Panel value="files">Three proofs and a cover.</Tabs.Panel>
        </Tabs.Root>
      </Posture>
      <Posture name="Raised" height="On the page">
        <div className="specimen-row">
          <Button>Cancel</Button>
          <Button variant="primary">Save</Button>
        </div>
        <ToggleGroup defaultValue={['bold']} multiple aria-label="Style">
          <Toggle value="bold">Bold</Toggle>
          <Toggle value="italic">Italic</Toggle>
        </ToggleGroup>
      </Posture>
      <Posture name="Floating" height="Above the page">
        {/* A menu, held open as a drawing: the same classes a real one carries. */}
        <div className="briar-floating specimen-menu" role="img" aria-label="A menu with three rows">
          <div className="briar-item" data-highlighted="">
            Rename
          </div>
          <div className="briar-item">Duplicate</div>
          <div className="briar-item">Move to…</div>
        </div>
      </Posture>
    </div>
  );
}

const steps = [
  [0, 'Flat'],
  [0.2, 'The default'],
  [0.5, 'Half'],
  [1, 'Full'],
] as const;

/** The same rose and the same parts at four strengths of relief, each set on its own column. */
export function ReliefScale({ rose }: { rose: ReactNode }) {
  return (
    <div className="tray relief-scale">
      {steps.map(([relief, note]) => (
        <Specimen
          key={relief}
          label={`Relief ${relief}`}
          picture={rose}
          name={relief}
          note={note}
          style={{ '--briar-relief': relief } as CSSProperties}
        >
          <Button>
            <CheckIcon />
            Done
          </Button>
          <Button variant="primary">Save</Button>
          <Input aria-label="Name" defaultValue="Briar" />
          <div className="specimen-row">
            <Checkbox.Root defaultChecked aria-label="First checkbox">
              <Checkbox.Indicator />
            </Checkbox.Root>
            <Checkbox.Root aria-label="Second checkbox">
              <Checkbox.Indicator />
            </Checkbox.Root>
            <Switch.Root defaultChecked aria-label="Switch">
              <Switch.Thumb />
            </Switch.Root>
          </div>
          <Slider.Root defaultValue={60}>
            <Slider.Control>
              <Slider.Track>
                <Slider.Indicator />
                <Slider.Thumb aria-label="Slider" />
              </Slider.Track>
            </Slider.Control>
          </Slider.Root>
        </Specimen>
      ))}
    </div>
  );
}
