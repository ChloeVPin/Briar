'use client';

import { useState } from 'react';
import { Slider } from '@briar-ui/react/slider';

export default function SliderDemo() {
  const [light, setLight] = useState(100);
  const percent = `${light}%`;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <img
        src="/earth-studies/dunes-thumb.webp"
        alt=""
        width={125}
        height={80}
        style={{ filter: `brightness(${percent})` }}
      />
      <Slider.Root value={light} onValueChange={setLight} min={50} max={150}>
        <Slider.Label>Brightness</Slider.Label>
        <Slider.Value>{() => percent}</Slider.Value>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb getAriaValueText={() => percent} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </div>
  );
}
