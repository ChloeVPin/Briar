'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Button } from '@briar-ui/react/button';
import { Field } from '@briar-ui/react/field';
import { Radio } from '@briar-ui/react/radio';
import { RadioGroup } from '@briar-ui/react/radio-group';
import { Select } from '@briar-ui/react/select';
import { Slider } from '@briar-ui/react/slider';
import { Switch } from '@briar-ui/react/switch';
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

// The print, in pixels: a sheet of paper, and a photograph with the same margin on three
// sides. The caption is set in the foot, that margin away from the photograph and the edge.
const SHEET = { width: 1320, height: 880 };
const PHOTO = { width: 1200, height: 650 };
const MARGIN = 60;
const STORE = 'briar-print-studio';

type Scene = (typeof scenes)[number];
type Settings = { title: string; paper: string; exposure: number; contrast: number; monochrome: boolean };
type Edits = Record<string, Settings>;

function original(scene: Scene): Settings {
  return { title: scene.title, paper: 'natural', exposure: 0, contrast: 0, monochrome: false };
}

const paperOf = (settings: Settings) => papers.find((paper) => paper.value === settings.paper) ?? papers[0];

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

/** A photograph as the colours in it, how often each occurs, and which of them each pixel is. */
type Negative = { colours: Uint32Array; counts: Uint32Array; pixels: Uint32Array };

function read(image: ImageData): Negative {
  const source = new Uint32Array(image.data.buffer);
  const [colours, counts, pixels] = Array.from({ length: 3 }, () => new Uint32Array(source.length));
  // A hash table: for each colour, its place in the list plus one. No photograph can fill it.
  const slots = new Uint32Array(1 << 20);
  let found = 0;
  for (let i = 0; i < source.length; i++) {
    let slot = Math.imul(source[i], 0x9e3779b1) >>> 12;
    while (slots[slot] && colours[slots[slot] - 1] !== source[i]) slot = (slot + 1) % slots.length;
    if (!slots[slot]) {
      colours[found] = source[i];
      slots[slot] = ++found;
    }
    pixels[i] = slots[slot] - 1;
    counts[pixels[i]]++;
  }
  return { colours: colours.slice(0, found), counts: counts.slice(0, found), pixels };
}

// The display and the exported file share the pixels in `print`. The histogram counts them,
// so it follows the tone controls and the monochrome conversion. A photograph has four to
// twenty times fewer colours than pixels, so the tones are worked out by colour.
function develop({ colours, counts, pixels }: Negative, print: ImageData, exposure: number, contrast: number, monochrome: boolean) {
  const bins = new Uint32Array(64);
  const gain = 2 ** exposure;
  const curve = 1 + contrast / 100;
  const lut = Uint8ClampedArray.from({ length: 256 }, (_, i) => (i * gain - 128) * curve + 128);
  const tones = new Uint32Array(colours.length);
  for (let i = 0; i < colours.length; i++) {
    const r = lut[colours[i] & 255];
    const g = lut[(colours[i] >> 8) & 255];
    const b = lut[(colours[i] >> 16) & 255];
    const luminance = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
    tones[i] = 0xff000000 | (monochrome ? luminance * 0x010101 : (b << 16) | (g << 8) | r);
    bins[luminance >> 2] += counts[i];
  }
  const to = new Uint32Array(print.data.buffer);
  for (let i = 0; i < to.length; i++) to[i] = tones[pixels[i]];
  const peak = Math.max(1, ...bins);
  return (
    'M0 40 ' +
    Array.from(bins, (n, i) => `L${i * 4} ${(40 - 38 * Math.sqrt(n / peak)).toFixed(1)}`).join(' ') +
    ' L252 40 Z'
  );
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

/** Sets the caption in the foot of the sheet, in the typeface of the page it is on. */
function caption(ctx: CanvasRenderingContext2D, family: string, title: string, lines: [string, string]) {
  const foot = SHEET.height - MARGIN;
  const edge = SHEET.width - MARGIN;
  // Letters are placed by their ink, so that they start and end in line with the photograph.
  ctx.textAlign = 'right';
  ctx.letterSpacing = '0px';
  ctx.font = `440 26px ${family}`;
  const widths = lines.map((line, index) => {
    const { width, actualBoundingBoxRight } = ctx.measureText(line);
    // Two lines are as tall as the capitals of the title beside them.
    ctx.fillText(line, edge - actualBoundingBoxRight, foot - (1 - index) * 30.5);
    return width;
  });

  // The title is set smaller sooner than it would run into them.
  const room = PHOTO.width - Math.max(...widths) - MARGIN;
  const set = (size: number) => {
    ctx.font = `540 ${size}px ${family}`;
    ctx.letterSpacing = `${size * -0.03}px`;
    return ctx.measureText(title);
  };
  ctx.textAlign = 'left';
  const { width } = set(68);
  const { actualBoundingBoxLeft } = set(Math.min(68, (68 * room) / Math.max(1, width)));
  ctx.fillText(title, MARGIN + actualBoundingBoxLeft, foot);
}

/** `sourceHref` puts a heading over the controls, with a link to wherever this file can be read. */
export function PrintStudio({ sourceHref }: { sourceHref?: string }) {
  const [selected, setSelected] = useState(scenes[0].id);
  const [edits, setEdits] = useState<Edits>({});
  // What Save last wrote, as text. Compared with the working edits to know if they differ.
  const [saved, setSaved] = useState('[]');
  const [loaded, setLoaded] = useState<{ id: string; negative: Negative } | null>(null);
  const [notice, setNotice] = useState('');
  const [undo, setUndo] = useState<{ id: string; settings: Settings } | null>(null);
  const [copied, setCopied] = useState(false);
  const tick = useRef<ReturnType<typeof setTimeout>>(undefined);

  const photograph = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const histogram = useRef<SVGPathElement>(null);
  const resetButton = useRef<HTMLButtonElement>(null);
  const negatives = useRef<Record<string, Negative>>({});
  const developed = useRef<{ key: string; print: ImageData } | null>(null);
  const drawn = useRef<Negative | null>(null);
  const busy = useRef(false);
  const paperLabel = useId();

  const scene = scenes.find((item) => item.id === selected)!;
  const settings = edits[selected] ?? original(scene);
  const paper = paperOf(settings);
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
    const kept = negatives.current[selected];
    if (kept) {
      setLoaded({ id: selected, negative: kept });
      return;
    }
    let active = true;
    const picture = photograph.current!;
    const arrived = new Promise<unknown>((resolve, reject) => {
      if (picture.complete) (picture.naturalWidth ? resolve : reject)(null);
      picture.onload = resolve;
      picture.onerror = reject;
    });
    // Decoded off the main thread. This does not wait for the page to be painted, so a
    // studio opened in a background tab is ready when it is looked at.
    Promise.all([
      arrived.then(() => createImageBitmap(picture)),
      // Without its typeface a print is set in the next one along.
      document.fonts.load(`540 68px ${getComputedStyle(canvas.current!).fontFamily}`).catch(() => []),
    ])
      .then(([bitmap]) => {
        const buffer = document.createElement('canvas');
        buffer.width = PHOTO.width;
        buffer.height = PHOTO.height;
        const ctx = buffer.getContext('2d', { willReadFrequently: true });
        if (!ctx) throw new Error('No 2D context');
        ctx.drawImage(bitmap, 0, 0, PHOTO.width, PHOTO.height);
        bitmap.close();
        const negative = read(ctx.getImageData(0, 0, PHOTO.width, PHOTO.height));
        negatives.current[selected] = negative;
        if (active) setLoaded({ id: selected, negative });
      })
      .catch(() => {
        if (active) setNotice('Not loaded. Choose another photograph.');
      });
    return () => {
      active = false;
    };
  }, [selected]);

  useLayoutEffect(() => {
    if (!loaded || loaded.id !== selected) return;
    const draw = () => {
      const ctx = canvas.current?.getContext('2d');
      if (!canvas.current || !ctx) return;
      const key = `${selected}/${settings.exposure}/${settings.contrast}/${settings.monochrome}`;
      const last = (developed.current ??= { key: '', print: new ImageData(PHOTO.width, PHOTO.height) });
      if (last.key !== key) {
        last.key = key;
        const shape = develop(loaded.negative, last.print, settings.exposure, settings.contrast, settings.monochrome);
        histogram.current?.setAttribute('d', shape);
      }
      ctx.fillStyle = paper.color;
      ctx.fillRect(0, 0, SHEET.width, SHEET.height);
      ctx.putImageData(last.print, MARGIN, MARGIN);
      ctx.fillStyle = paper.ink;
      caption(ctx, getComputedStyle(canvas.current).fontFamily, title, [scene.place, `${scene.sensor}, ${scene.year}`]);
    };
    // Another photograph is drawn before the browser paints, so the last one is never seen
    // in its place.
    if (drawn.current !== loaded.negative) {
      drawn.current = loaded.negative;
      draw();
      return;
    }
    // The slider's thumb and its readout update with the input. The pixels follow in the
    // next frame, and a frame that has been overtaken by a newer value is never drawn.
    const frame = requestAnimationFrame(draw);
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
      localStorage.setItem(STORE, JSON.stringify({ selected, edits }));
      setSaved(text);
      setNotice('Saved in this browser.');
    } catch {
      setNotice('Not saved. The browser refused to store it.');
    }
    setUndo(null);
  }

  function reset() {
    setUndo({ id: selected, settings });
    setEdits(({ [selected]: _, ...rest }) => rest);
    setNotice('Back to the original.');
  }

  function restoreUndo() {
    if (!undo) return;
    setEdits((current) => ({ ...current, [undo.id]: undo.settings }));
    setSelected(undo.id);
    setUndo(null);
    setNotice('Your settings are back.');
    // The button that was pressed goes. This one does the opposite.
    resetButton.current?.focus();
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
      clearTimeout(tick.current);
      tick.current = setTimeout(() => setCopied(false), 2000);
      setNotice('The print is on the clipboard.');
    } catch {
      setNotice('Not copied. Export the PNG instead.');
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
      setNotice('Not exported. The PNG could not be made.');
    }
    busy.current = false;
    setUndo(null);
  }

  const status = notice || (unsaved ? 'Unsaved changes.' : saved === '[]' ? '' : 'Saved in this browser.');

  return (
    <section className={styles.studio} aria-label="Print studio">
      <div className={styles.bench}>
        <div className={styles.wall}>
          <div className={styles.hang}>
            <figure className={styles.print}>
              <div className={styles.sheet} style={{ backgroundColor: paper.color }}>
                {/* On another page than its own it may be far down, and waits until someone is near. */}
                {!ready && (
                  <img
                    ref={photograph}
                    className={styles.placeholder}
                    src={`/earth-studies/${selected}.webp`}
                    alt=""
                    loading={sourceHref ? 'lazy' : 'eager'}
                  />
                )}
                <canvas
                  ref={canvas}
                  width={SHEET.width}
                  height={SHEET.height}
                  style={{ visibility: ready ? 'visible' : 'hidden' }}
                  role="img"
                  aria-label={`Print of ${scene.title}, ${scene.place}, titled ${title}, on ${paper.label.toLowerCase()} paper`}
                />
              </div>
              <figcaption>
                <a href={scene.source}>NASA Earth Observatory</a>
              </figcaption>
            </figure>
            <RadioGroup
              className={styles.strip}
              aria-label="Photograph"
              value={selected}
              onValueChange={(id) => choose(id as string)}
            >
              {scenes.map((item) => {
                const its = edits[item.id] ?? original(item);
                return (
                  <label key={item.id} className={styles.frame}>
                    {/* A small print of each, developed with the settings its large one has. */}
                    <span className={styles.mini} style={{ backgroundColor: paperOf(its).color }}>
                      <img
                        src={`/earth-studies/${item.id}-thumb.webp`}
                        width="150"
                        height="96"
                        alt=""
                        loading="lazy"
                        style={{
                          filter: `brightness(${2 ** its.exposure}) contrast(${1 + its.contrast / 100}) grayscale(${Number(its.monochrome)})`,
                        }}
                      />
                    </span>
                    <span className={styles.name}>
                      <Radio.Root value={item.id}>
                        <Radio.Indicator />
                      </Radio.Root>
                      {item.name}
                    </span>
                  </label>
                );
              })}
            </RadioGroup>
          </div>
        </div>

        <div className={styles.controls}>
          {sourceHref ? (
            <div className={styles.head}>
              <h3>Print studio</h3>
              <a href={sourceHref} aria-label="Source of the print studio">
                Source
              </a>
            </div>
          ) : null}

          <svg
            className={styles.histogram}
            viewBox="0 0 252 40"
            preserveAspectRatio="none"
            role="img"
            aria-label="Tones, from shadows on the left to highlights on the right"
          >
            <path ref={histogram} />
          </svg>

          <div className={styles.group}>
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

          <div className={styles.group}>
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
                <Select.Trigger className={styles.field} aria-labelledby={paperLabel}>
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
                    <Select.Popup aria-labelledby={paperLabel}>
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
            <Field.Root className={styles.row}>
              <Field.Label>Title</Field.Label>
              <Field.Control
                className={styles.field}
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
              {/* A press disables these two. They keep the focus, so that the keyboard stays where it is. */}
              <Button ref={resetButton} disabled={!changed} focusableWhenDisabled onClick={reset}>
                Reset
              </Button>
              <Button disabled={!unsaved} focusableWhenDisabled onClick={save}>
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
