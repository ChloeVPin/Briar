'use client';

import { useId, useRef, useState } from 'react';
import { Button } from '@briar-ui/react/button';
import { Select } from '@briar-ui/react/select';
import { Slider } from '@briar-ui/react/slider';
import styles from './rosette.module.css';

const papers = [
  { value: 'lichen', label: 'Lichen', paper: '#dce5d1', ink: '#324835' },
  { value: 'blueprint', label: 'Blueprint', paper: '#164899', ink: '#e1efff' },
  { value: 'graphite', label: 'Graphite', paper: '#292929', ink: '#e5e5df' },
  { value: 'ivory', label: 'Ivory', paper: '#f3efdf', ink: '#373526' },
];

/** One closed curve about the middle of the sheet. The engraving is forty of it, each smaller and turned. */
function contour(petals: number) {
  const samples = petals * 40;
  return (
    Array.from({ length: samples }, (_, i) => {
      const turn = (2 * Math.PI * i) / samples;
      const radius = 181 + 29 * Math.cos(petals * turn);
      // From the top and clockwise: a petal that points up leaves both sides the same.
      const x = 256 + radius * Math.sin(turn);
      const y = 256 - radius * Math.cos(turn);
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
    }).join(' ') + ' Z'
  );
}

export default function Rosette() {
  const [petals, setPetals] = useState(9);
  const [paper, setPaper] = useState(papers[0]);
  const [status, setStatus] = useState('');
  const print = useRef<SVGSVGElement>(null);
  const curve = useId();
  const paperLabel = useId();

  function exportPrint() {
    if (!print.current) return;
    const name = `rosette-${paper.value}-${petals}.svg`;
    const svg = new XMLSerializer().serializeToString(print.current);
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setStatus(`Download started: ${name}`);
  }

  return (
    <section className={styles.press} aria-label="Rosette press">
      <div className={styles.wall}>
        {/* What hangs on the wall is the file that is exported. */}
        <svg
          ref={print}
          className={styles.sheet}
          xmlns="http://www.w3.org/2000/svg"
          width="512"
          height="512"
          viewBox="0 0 512 512"
          role="img"
          aria-label={`${petals}-petal rosette on ${paper.label} paper`}
        >
          <rect width="512" height="512" fill={paper.paper} />
          <defs>
            <path id={curve} d={contour(petals)} />
          </defs>
          <g fill="none" stroke={paper.ink} strokeWidth="1.45">
            {Array.from({ length: 40 }, (_, index) => {
              const t = index / 39;
              return (
                <use
                  key={index}
                  href={`#${curve}`}
                  transform={`translate(256 256) rotate(${(t * 198) / petals}) scale(${1 - t * 0.7}) translate(-256 -256)`}
                />
              );
            })}
          </g>
        </svg>
      </div>

      <div className={styles.tools}>
        <Slider.Root
          className={styles.petals}
          min={3}
          max={12}
          value={petals}
          onValueChange={(value) => {
            setPetals(value);
            setStatus('');
          }}
        >
          <Slider.Label>Petals</Slider.Label>
          <Slider.Value />
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
        <div className={styles.choice}>
          <span id={paperLabel}>Paper</span>
          <Select.Root
            items={papers}
            value={paper.value}
            onValueChange={(value) => {
              setPaper(papers.find((item) => item.value === value) ?? paper);
              setStatus('');
            }}
          >
            <Select.Trigger aria-labelledby={paperLabel}>
              <Select.Value>
                {() => (
                  <span className={styles.paper}>
                    <i style={{ backgroundColor: paper.paper }} />
                    {paper.label}
                  </span>
                )}
              </Select.Value>
              <Select.Icon />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  {papers.map((item) => (
                    <Select.Item key={item.value} value={item.value}>
                      <Select.ItemIndicator />
                      <Select.ItemText>
                        <span className={styles.paper}>
                          <i style={{ backgroundColor: item.paper }} />
                          {item.label}
                        </span>
                      </Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </div>
        <Button variant="primary" onClick={exportPrint}>
          Export SVG
        </Button>
      </div>
      <p role="status" className={styles.status}>
        {status}
      </p>
    </section>
  );
}
