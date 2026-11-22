'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '@briar-ui/react/button';
import { Field } from '@briar-ui/react/field';
import { Select } from '@briar-ui/react/select';
import { Slider } from '@briar-ui/react/slider';
import { Switch } from '@briar-ui/react/switch';
import { Toggle } from '@briar-ui/react/toggle';
import { ToggleGroup } from '@briar-ui/react/toggle-group';
import { CheckIcon, CopyIcon } from '@briar-ui/react/icons';
import styles from './print-studio.module.css';

const scenes = [
  {
    id: 'dunes',
    name: 'Namib',
    title: 'Namib Sand Sea',
    place: 'Namibia',
    sensor: 'Landsat 8',
    year: 2019,
    file: 'namib-sand-sea',
    source: 'https://science.nasa.gov/earth/earth-observatory/sandscapes-of-the-namib-desert-146138/',
  },
  {
    id: 'delta',
    name: 'Lena',
    title: 'Lena River Delta',
    place: 'Siberia',
    sensor: 'Landsat 7',
    year: 2000,
    file: 'lena-river-delta',
    source: 'https://science.nasa.gov/earth/earth-observatory/lena-river-delta-2704/',
  },
  {
    id: 'fans',
    name: 'Severny',
    title: 'Severny Island',
    place: 'Russian Arctic',
    sensor: 'Landsat 9',
    year: 2025,
    file: 'severny-island',
    source: 'https://science.nasa.gov/earth/earth-observatory/fans-of-the-arctic/',
  },
];

const papers = [
  { value: 'natural', label: 'Natural', color: '#f5f0e4', ink: '#232820' },
  { value: 'white', label: 'White', color: '#ffffff', ink: '#202020' },
  { value: 'carbon', label: 'Carbon', color: '#272923', ink: '#fbf7ee' },
];

// The print, in pixels. The photograph fills the top; the caption is set under it.
const WIDTH = 1200;
const PHOTO = 650;
const HEIGHT = 812;
const STORE = 'briar-print-studio';

type Scene = (typeof scenes)[number];
type Settings = { title: string; paper: string; exposure: number; contrast: number; monochrome: boolean };
type Edits = Record<string, Settings>;

function original(scene: Scene): Settings {
  return { title: scene.title, paper: 'natural', exposure: 0, contrast: 0, monochrome: false };
}

function same(a: Settings, b: Settings) {
  return (
    a.title === b.title &&
    a.paper === b.paper &&
    a.exposure === b.exposure &&
    a.contrast === b.contrast &&
    a.monochrome === b.monochrome
  );
}

/** Only the photographs that differ from their originals, in a fixed order, as text. */
function serialize(edits: Edits) {
  return JSON.stringify(
    scenes
      .filter((scene) => edits[scene.id] && !same(edits[scene.id], original(scene)))
      .map((scene) => [scene.id, edits[scene.id]]),
  );
}

/** Storage is outside our control. Anything that is not a setting we know is dropped. */
function restore(text: string | null): { selected: string; edits: Edits } | null {
  if (!text) return null;
  try {
    const data = JSON.parse(text);
    const edits: Edits = {};
    for (const scene of scenes) {
      const entry = data?.edits?.[scene.id];
      if (!entry || typeof entry !== 'object') continue;
      const base = original(scene);
      edits[scene.id] = {
        title: typeof entry.title === 'string' ? entry.title.slice(0, 48) : base.title,
        paper: papers.some((paper) => paper.value === entry.paper) ? entry.paper : base.paper,
        exposure: Number.isFinite(entry.exposure)
          ? Math.round(Math.min(1.5, Math.max(-1.5, entry.exposure)) * 10) / 10
          : 0,
        contrast: Number.isFinite(entry.contrast) ? Math.round(Math.min(50, Math.max(-50, entry.contrast))) : 0,
        monochrome: entry.monochrome === true,
      };
    }
    const selected = scenes.some((scene) => scene.id === data?.selected) ? data.selected : scenes[0].id;
    return { selected, edits };
  } catch {
    return null;
  }
}

// The display and the exported file share this pixel buffer. The histogram counts the
// adjusted pixels, so it follows the tone controls and the monochrome conversion.
function develop(source: ImageData, exposure: number, contrast: number, monochrome: boolean) {
  const pixels = new ImageData(source.width, source.height);
  const bins = new Uint32Array(64);
  const gain = 2 ** exposure;
  const curve = 1 + contrast / 100;
  const lut = Uint8ClampedArray.from({ length: 256 }, (_, i) => (i * gain - 128) * curve + 128);
  const from = source.data;
  const to = pixels.data;
  for (let i = 0; i < to.length; i += 4) {
    const r = lut[from[i]];
    const g = lut[from[i + 1]];
    const b = lut[from[i + 2]];
    const luminance = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
    to[i] = monochrome ? luminance : r;
    to[i + 1] = monochrome ? luminance : g;
    to[i + 2] = monochrome ? luminance : b;
    to[i + 3] = 255;
    bins[luminance >> 2]++;
  }
  const peak = Math.max(1, ...bins);
  const histogram =
    'M0 40 ' +
    Array.from(bins, (n, i) => `L${i * 4} ${(40 - 38 * Math.sqrt(n / peak)).toFixed(1)}`).join(' ') +
    ' L252 40 Z';
  return { pixels, histogram };
}

function Adjustment({
  label,
  value,
  min,
  max,
  step,
  largeStep,
  format,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  largeStep: number;
  format: (value: number) => string;
  onChange: (value: number) => void;
}) {
  const zero = (-min / (max - min)) * 100;
  const at = ((value - min) / (max - min)) * 100;
  return (
    <Slider.Root
      className={styles.slider}
      min={min}
      max={max}
      step={step}
      largeStep={largeStep}
      value={value}
      onValueChange={onChange}
    >
      <Slider.Label>{label}</Slider.Label>
      <Slider.Value>{() => format(value)}</Slider.Value>
      <Slider.Control>
        <Slider.Track>
          {/* Zero is in the middle of these ranges, so the fill starts there. Base UI's
              own Indicator always starts at the left end, which would read as half full. */}
          <span
            className={styles.fill}
            style={{ insetInlineStart: `${Math.min(zero, at)}%`, inlineSize: `${Math.abs(at - zero)}%` }}
          />
          <Slider.Thumb getAriaValueText={() => format(value)} />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}

const signed = (value: number, digits: number) =>
  `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.abs(value).toFixed(digits)}`;

/** `sourceHref` adds a link to wherever this file can be read. Leave it out and there is none. */
export function PrintStudio({ sourceHref }: { sourceHref?: string }) {
  const [selected, setSelected] = useState(scenes[0].id);
  const [edits, setEdits] = useState<Edits>({});
  // What Save last wrote, as text. Compared with the working edits to know if they differ.
  const [saved, setSaved] = useState('[]');
  const [loaded, setLoaded] = useState<{ id: string; image: ImageData } | null>(null);
  const [notice, setNotice] = useState('');
  const [undo, setUndo] = useState<{ id: string; settings: Settings } | null>(null);
  const [copied, setCopied] = useState(false);

  const canvas = useRef<HTMLCanvasElement>(null);
  const histogram = useRef<SVGPathElement>(null);
  const images = useRef<Record<string, ImageData>>({});
  const developed = useRef<{ key: string; pixels: ImageData } | null>(null);
  const busy = useRef(false);
  const paperLabel = useId();

  const scene = scenes.find((item) => item.id === selected)!;
  const settings = edits[selected] ?? original(scene);
  const paper = papers.find((item) => item.value === settings.paper) ?? papers[0];
  const title = settings.title.trim() || scene.title;
  const ready = loaded?.id === selected;
  const changed = !same(settings, original(scene));
  const unsaved = serialize(edits) !== saved;

  // Saved work comes back after the first paint, so the server and the browser agree on
  // the markup they start from.
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORE);
    } catch {}
    const state = restore(stored);
    if (!state) return;
    setEdits(state.edits);
    setSelected(state.selected);
    setSaved(serialize(state.edits));
  }, []);

  // Each photograph is decoded once and kept, so going back to one is immediate.
  useEffect(() => {
    const kept = images.current[selected];
    if (kept) {
      setLoaded({ id: selected, image: kept });
      return;
    }
    let active = true;
    // Fetched and decoded off the main thread. This does not wait for the page to be
    // painted, so a studio opened in a background tab is ready when it is looked at.
    Promise.all([
      fetch(`/earth-studies/${selected}.webp`)
        .then((response) => (response.ok ? response.blob() : Promise.reject(new Error('Not found'))))
        .then((blob) => createImageBitmap(blob)),
      document.fonts.load('550 78px Allo'),
    ])
      .then(([bitmap]) => {
        const buffer = document.createElement('canvas');
        buffer.width = WIDTH;
        buffer.height = PHOTO;
        const ctx = buffer.getContext('2d', { willReadFrequently: true });
        if (!ctx) throw new Error('No 2D context');
        ctx.drawImage(bitmap, 0, 0, WIDTH, PHOTO);
        bitmap.close();
        const image = ctx.getImageData(0, 0, WIDTH, PHOTO);
        images.current[selected] = image;
        if (active) setLoaded({ id: selected, image });
      })
      .catch(() => {
        if (active) setNotice('This photograph could not be loaded. Choose another.');
      });
    return () => {
      active = false;
    };
  }, [selected]);

  // The slider's thumb and its readout update with the input. The pixels follow in the
  // next frame, and a frame that has been overtaken by a newer value is never drawn.
  useEffect(() => {
    if (!loaded || loaded.id !== selected) return;
    const frame = requestAnimationFrame(() => {
      const ctx = canvas.current?.getContext('2d');
      if (!ctx) return;
      const key = `${selected}/${settings.exposure}/${settings.contrast}/${settings.monochrome}`;
      if (developed.current?.key !== key) {
        const result = develop(loaded.image, settings.exposure, settings.contrast, settings.monochrome);
        developed.current = { key, pixels: result.pixels };
        histogram.current?.setAttribute('d', result.histogram);
      }
      ctx.fillStyle = paper.color;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      ctx.putImageData(developed.current!.pixels, 0, 0);
      ctx.fillStyle = paper.ink;
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';
      ctx.font = '550 78px Allo, sans-serif';
      const size = Math.min(78, (78 * 795) / Math.max(1, ctx.measureText(title).width));
      ctx.font = `550 ${size}px Allo, sans-serif`;
      ctx.fillText(title, 38, PHOTO + 104);
      ctx.textAlign = 'right';
      ctx.font = '500 25px Allo, sans-serif';
      ctx.fillText(scene.place, WIDTH - 38, PHOTO + 80);
      ctx.font = '19px ui-monospace, Menlo, monospace';
      ctx.fillText(`${scene.sensor} / ${scene.year}`, WIDTH - 38, PHOTO + 113);
    });
    return () => cancelAnimationFrame(frame);
  }, [loaded, selected, scene, title, paper, settings.exposure, settings.contrast, settings.monochrome]);

  function update(patch: Partial<Settings>) {
    setEdits((current) => ({ ...current, [selected]: { ...(current[selected] ?? original(scene)), ...patch } }));
    setNotice('');
    setUndo(null);
  }

  function choose(id: string) {
    setSelected(id);
    setNotice('');
    setUndo(null);
  }

  function save() {
    const text = serialize(edits);
    try {
      localStorage.setItem(STORE, JSON.stringify({ selected, edits: Object.fromEntries(JSON.parse(text)) }));
      setSaved(text);
      setNotice('Saved in this browser.');
    } catch {
      setNotice('Not saved. This browser is not keeping storage for the page.');
    }
    setUndo(null);
  }

  function reset() {
    setUndo({ id: selected, settings });
    setEdits(({ [selected]: _, ...rest }) => rest);
    setNotice(`${scene.title} is back to the original.`);
  }

  function restoreUndo() {
    if (!undo) return;
    setEdits((current) => ({ ...current, [undo.id]: undo.settings }));
    setSelected(undo.id);
    setUndo(null);
    setNotice('Your settings are back.');
  }

  function encode() {
    return new Promise<Blob>((resolve, reject) => {
      const sheet = canvas.current;
      if (!sheet) return reject(new Error('No canvas'));
      sheet.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('No image'))), 'image/png');
    });
  }

  async function copy() {
    if (busy.current || !ready) return;
    busy.current = true;
    try {
      // The promise is handed to the clipboard unresolved: Safari only allows a write
      // that begins inside the press itself.
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': encode() })]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      setNotice('The print is on the clipboard.');
    } catch {
      setNotice('Not copied. The browser kept the clipboard closed; export the PNG instead.');
    }
    busy.current = false;
    setUndo(null);
  }

  async function exportPng() {
    if (busy.current || !ready) return;
    busy.current = true;
    const name = `${scene.file}.png`;
    try {
      const url = URL.createObjectURL(await encode());
      const link = document.createElement('a');
      link.href = url;
      link.download = name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      setNotice(`Download started: ${name}`);
    } catch {
      setNotice('Not exported. The image could not be encoded.');
    }
    busy.current = false;
    setUndo(null);
  }

  const status =
    notice || (unsaved ? 'Unsaved changes.' : saved === '[]' ? 'Nothing changed yet.' : 'Saved in this browser.');

  return (
    <section className={styles.studio} aria-label="Print studio">
      <div className={styles.bench}>
        <div className={styles.viewer}>
          <div className={styles.mat}>
            <div className={styles.sheet} style={{ backgroundColor: paper.color }}>
              {!ready && <img className={styles.placeholder} src={`/earth-studies/${selected}.webp`} alt="" />}
              <canvas
                ref={canvas}
                width={WIDTH}
                height={HEIGHT}
                style={{ visibility: ready ? 'visible' : 'hidden' }}
                role="img"
                aria-label={`Print of ${scene.title}, ${scene.place}, titled ${title}, on ${paper.label.toLowerCase()} paper`}
              />
            </div>
          </div>
          <ToggleGroup
            className={styles.film}
            aria-label="Photograph"
            value={[selected]}
            onValueChange={(values) => {
              if (values[0]) choose(values[0]);
            }}
          >
            {scenes.map((item) => (
              <Toggle value={item.id} key={item.id} aria-label={item.title} className={styles.frame}>
                <img src={`/earth-studies/${item.id}-thumb.webp`} width="48" height="32" alt="" />
                <span>{item.name}</span>
              </Toggle>
            ))}
          </ToggleGroup>
        </div>

        <div className={styles.inspector}>
          <div className={styles.head}>
            <h2>Print studio</h2>
            {sourceHref ? <a href={sourceHref}>Source</a> : null}
          </div>

          <div className={styles.tone}>
            <figure className={styles.histogram}>
              <figcaption>Histogram</figcaption>
              <svg
                viewBox="0 0 252 40"
                preserveAspectRatio="none"
                role="img"
                aria-label="Tones, from shadows on the left to highlights on the right"
              >
                <path ref={histogram} />
              </svg>
            </figure>
            <Adjustment
              label="Exposure"
              value={settings.exposure}
              min={-1.5}
              max={1.5}
              step={0.1}
              largeStep={0.5}
              format={(value) => `${signed(Math.round(value * 10) / 10, 1)} EV`}
              onChange={(exposure) => update({ exposure: Math.round(exposure * 10) / 10 })}
            />
            <Adjustment
              label="Contrast"
              value={settings.contrast}
              min={-50}
              max={50}
              step={1}
              largeStep={10}
              format={(value) => `${signed(value, 0)}%`}
              onChange={(contrast) => update({ contrast })}
            />
          </div>

          <div className={styles.finish}>
            <label className={styles.row}>
              Monochrome
              <Switch.Root checked={settings.monochrome} onCheckedChange={(monochrome) => update({ monochrome })}>
                <Switch.Thumb />
              </Switch.Root>
            </label>
            <div className={styles.row}>
              <span id={paperLabel}>Paper</span>
              <Select.Root
                items={papers}
                value={settings.paper}
                onValueChange={(value) => {
                  if (value) update({ paper: value });
                }}
              >
                <Select.Trigger aria-labelledby={paperLabel}>
                  <Select.Value>
                    {() => (
                      <span className={styles.paper}>
                        <i style={{ backgroundColor: paper.color }} />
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
                              <i style={{ backgroundColor: item.color }} />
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
            <Field.Root className={styles.title}>
              <Field.Label>Title</Field.Label>
              <Field.Control
                maxLength={48}
                autoComplete="off"
                spellCheck={false}
                placeholder={scene.title}
                value={settings.title}
                onChange={(event) => update({ title: event.target.value })}
              />
            </Field.Root>
          </div>

          <div className={styles.foot}>
            <p className={styles.status}>
              <span role="status">{status}</span>
              {undo ? (
                <Button variant="ghost" size="sm" onClick={restoreUndo}>
                  Undo
                </Button>
              ) : null}
            </p>
            <div className={styles.actions}>
              <Button disabled={!changed} onClick={reset}>
                Reset
              </Button>
              <Button disabled={!unsaved} onClick={save}>
                Save
              </Button>
              <Button disabled={!ready} onClick={copy}>
                {copied ? <CheckIcon /> : <CopyIcon />}
                Copy image
              </Button>
              <Button variant="primary" disabled={!ready} onClick={exportPng}>
                Export PNG
              </Button>
            </div>
            <p className={styles.credit}>
              {WIDTH} × {HEIGHT} px · <a href={scene.source}>NASA Earth Observatory</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The studio with nothing passed, so this file can be a route's page as it stands. */
export default function Page() {
  return <PrintStudio />;
}
