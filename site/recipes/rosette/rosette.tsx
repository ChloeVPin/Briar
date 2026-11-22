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

// Reuse one closed polar curve at different angles and scales for the engraving.
function contour(petals: number) {
  const samples = petals * 40;
  return (
    Array.from({ length: samples }, (_, i) => {
      const angle = (2 * Math.PI * i) / samples;
      const radius = 181 + 29 * Math.cos(petals * angle);
      const x = 256 + radius * Math.cos(angle);
      const y = 256 + radius * Math.sin(angle);
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
    }).join(' ') + ' Z'
  );
}

export default function Rosette() {
  const [petals, setPetals] = useState(9);
  const [paper, setPaper] = useState(papers[0]);
  const [status, setStatus] = useState('');
  const proof = useRef<SVGSVGElement>(null);
  const contourId = useId();
  const path = contour(petals);

  function exportPrint() {
    if (!proof.current) return;
    const svg = new XMLSerializer().serializeToString(proof.current);
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `rosette-${paper.value}-${petals}.svg`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Download started');
  }

  return (
    <section className={styles.press} aria-label="Rosette press">
      <div className={styles.titlebar}>
        <h2>Rosette press</h2>
        <span>512 × 512 SVG</span>
      </div>
      <div className={styles.stage} style={{ backgroundColor: paper.paper, color: paper.ink }}>
        <svg
          ref={proof}
          xmlns="http://www.w3.org/2000/svg"
          width="512"
          height="512"
          viewBox="0 0 512 512"
          role="img"
          aria-label={`${petals}-petal rosette on ${paper.label} paper`}
        >
          <title>{`${petals}-petal rosette · ${paper.label}`}</title>
          <rect width="512" height="512" fill={paper.paper} />
          <defs>
            <path id={contourId} d={path} />
          </defs>
          <g fill="none" stroke={paper.ink} strokeWidth="1.45">
            {Array.from({ length: 40 }, (_, index) => {
              const t = index / 39;
              const scale = 1 - t * 0.7;
              return (
                <use
                  key={index}
                  href={`#${contourId}`}
                  transform={`translate(256 256) rotate(${(t * 198) / petals}) scale(${scale}) translate(-256 -256)`}
                />
              );
            })}
          </g>
        </svg>
      </div>
      <div className={styles.tools}>
        <Slider.Root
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
        <div className={styles.paper}>
          <span aria-hidden="true">Paper</span>
          <Select.Root
            items={papers}
            value={paper.value}
            onValueChange={(value) => {
              const selected = papers.find((item) => item.value === value);
              if (selected) {
                setPaper(selected);
                setStatus('');
              }
            }}
          >
            <Select.Trigger aria-label={`Paper, ${paper.label}`}>
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  {papers.map((item) => (
                    <Select.Item key={item.value} value={item.value}>
                      <Select.ItemIndicator />
                      <Select.ItemText>{item.label}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </div>
        <Button onClick={exportPrint} className={styles.export}>
          Export SVG <span aria-hidden="true">↓</span>
        </Button>
      </div>
      <p role="status" className={styles.status}>
        {status}
      </p>
    </section>
  );
}
