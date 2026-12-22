/**
 * Films a component of the running site while it is used: a real Chrome, real clicks and real
 * keys. The page is on a clock of its own, which stands still while a frame is taken, so the
 * frames are evenly spaced however long each one takes and two takes are the same.
 */
import sharp from 'sharp';
import { openView } from '../../../packages/briar/test/page';

const STEP = 1000 / 30;
/** Drawn at twice its size, for sharp screens. */
const SCALE = 2;

export type Scheme = 'light' | 'dark';
type Frame = { png: string; ms: number };

/** Runs in the page before anything of its own: the clock, and the pointer Chrome does not draw. */
const inPage = () => {
  const film = {
    on: false,
    now: 0,
    timers: new Map<number, { at: number; run: () => void }>(),
    held: new Set<Animation>(),
    /** What runs is stopped where it starts, and moved on by hand. */
    hold() {
      for (const animation of document.getAnimations()) {
        if (film.held.has(animation) || animation.timeline !== document.timeline) continue;
        animation.pause();
        animation.currentTime = 0;
        film.held.add(animation);
      }
    },
    pass(ms: number) {
      film.now += ms;
      film.hold();
      for (const animation of film.held) {
        const end = Number(animation.effect?.getComputedTiming().endTime ?? 0);
        const time = Number(animation.currentTime ?? 0) + ms;
        if (animation.playState === 'idle') film.held.delete(animation);
        else if (time < end) animation.currentTime = time;
        else {
          animation.finish();
          film.held.delete(animation);
        }
      }
      for (const [id, timer] of [...film.timers].sort(([, a], [, b]) => a.at - b.at)) {
        if (timer.at > film.now || !film.timers.delete(id)) continue;
        timer.run();
      }
    },
    /** How long nothing will change by itself. */
    quiet() {
      film.hold();
      if (film.held.size) return 0;
      return Math.min(Infinity, ...[...film.timers.values()].map(({ at }) => at - film.now));
    },
    settle: () => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => (film.hold(), done())))),
    /** The middle of what is named, by its selector or by the words in it. `@1` is the second one. */
    find(called: string, across: number, down: number) {
      const [name, which = '0'] = called.split(/@(?=\d$)/);
      const seen = (element: Element | null) => element?.checkVisibility({ visibilityProperty: true }) && element.getBoundingClientRect().width > 1;
      let box: DOMRect | undefined;
      if (/^[.[]/.test(name)) box = [...document.querySelectorAll(name)].filter(seen)[Number(which)]?.getBoundingClientRect();
      else {
        const words = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        for (let text = words.nextNode(); text; text = words.nextNode()) {
          if (text.textContent!.trim() !== name || !seen(text.parentElement)) continue;
          range.selectNodeContents(text);
          const place = range.getBoundingClientRect();
          // The same words are in the source under the stage. Only what a pointer could reach counts.
          const top = document.elementFromPoint(place.left + place.width / 2, place.top + place.height / 2);
          if (top && (top.contains(text) || text.parentElement!.contains(top))) box = place;
        }
      }
      if (!box) throw new Error(`There is no ${called}`);
      return { x: box.left + box.width * across, y: box.top + box.height * down };
    },
    point(x: number, y: number) {
      const over = document.elementFromPoint(x, y);
      const cursor = over && getComputedStyle(over).cursor;
      film.pointer.dataset.over = cursor === 'text' || (cursor === 'auto' && over!.matches('input')) ? 'text' : 'arrow';
      film.pointer.style.translate = `${x}px ${y}px`;
    },
    pointer: document.createElement('i'),
    cap: document.createElement('kbd'),
    start() {
      film.pointer.id = 'film-pointer';
      film.pointer.innerHTML =
        '<svg class="arrow" width="17" height="24" viewBox="0 0 17 24"><path d="M1.5 1.5v17l4-3.7 2.6 6.1 3-1.3-2.6-6h5.6z" fill="#000" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>' +
        '<svg class="text" width="9" height="18" viewBox="0 0 9 18"><path d="M1 1.5c2 0 3.5.6 3.5 2v11c0 1.4-1.5 2-3.5 2M8 1.5c-2 0-3.5.6-3.5 2v11c0 1.4 1.5 2 3.5 2M3 9h3" fill="none" stroke="#fff" stroke-width="3"/><path d="M1 1.5c2 0 3.5.6 3.5 2v11c0 1.4-1.5 2-3.5 2M8 1.5c-2 0-3.5.6-3.5 2v11c0 1.4 1.5 2 3.5 2M3 9h3" fill="none" stroke="#000"/></svg>';
      film.cap.id = 'film-cap';
      film.cap.className = 'briar-raised';
      document.documentElement.append(film.pointer, film.cap);
      film.on = true;
    },
  };
  const { setTimeout: later, clearTimeout: never } = window;
  let last = -1;
  Object.assign(window, {
    film,
    setTimeout: (run: (...given: unknown[]) => void, ms = 0, ...given: unknown[]) => {
      if (!film.on || ms < 20) return later(run, ms, ...given);
      film.timers.set(--last, { at: film.now + ms, run: () => run(...given) });
      return last;
    },
    clearTimeout: (id: number) => (film.timers.delete(id) ? undefined : never(id)),
  });
  const watch = () => {
    if (film.on) film.hold();
    requestAnimationFrame(watch);
  };
  requestAnimationFrame(watch);
};

/** Only the stage, filling the picture, with the round corners of the site's trays. */
const css = `
  html { clip-path: inset(0 round 14px); block-size: 100vh !important; min-block-size: 0 !important; overflow: hidden !important; background: none !important; transition: none !important; scroll-behavior: auto !important; scrollbar-width: none }
  body { background: none !important; overflow: hidden }
  * { caret-animation: manual }
  .header, .footer { display: none }
  #film-pointer { position: fixed; inset: 0 auto auto 0; z-index: 2147483647; pointer-events: none; filter: drop-shadow(0 1px 1px #0005) }
  #film-pointer svg { position: absolute; display: block }
  #film-pointer .arrow { inset: -1.5px auto auto -1.5px }
  #film-pointer .text { inset: -9px auto auto -4.5px }
  #film-pointer[data-over='text'] .arrow, #film-pointer:not([data-over='text']) .text { display: none }
  #film-cap { position: fixed; inset: auto auto 14px 14px; z-index: 2147483646; min-width: 26px; box-sizing: border-box; padding: 4px 8px; border-width: 1px; border-style: solid; border-radius: 6px; font: var(--type-tiny); line-height: 16px; text-align: center; color: var(--briar-ink) }
  #film-cap:empty { display: none }
`;

const NAMES: Record<string, string> = { ArrowDown: '↓', ArrowUp: '↑', ArrowLeft: '←', ArrowRight: '→', Escape: 'Esc' };

/** One take: the page at an address, of which `only` leaves what is filmed, on a picture this big. */
export async function take(
  origin: string,
  { path, width, height, scheme, only, start = [width - 40, height - 34], pointer = true }: { path: string; width: number; height: number; scheme: Scheme; only: string; start?: number[]; pointer?: boolean },
) {
  // A Chrome to itself: after a dozen takes one runs out of room.
  const chrome = await openView('about:blank', { width: 640, height: 320 });
  const { cdp } = chrome.view as unknown as { cdp(method: string, given?: object): Promise<any> };
  const send = cdp.bind(chrome.view);
  await send('Page.enable');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `(${inPage})()` });
  await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });

  const frames: Frame[] = [];
  let [x, y] = start;
  let button: 'none' | 'left' = 'none';

  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: SCALE, mobile: false });
  await chrome.media(scheme);
  await chrome.view.navigate(origin + path);
  await chrome.run(async (css) => {
    document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
    await document.fonts.ready;
    await Promise.all([...document.images].map((image) => ((image.loading = 'eager'), image.decode().catch(() => {}))));
    await new Promise((done) => setTimeout(done, 150));
    (window as any).film.start();
  }, css + only + (pointer ? '' : '#film-pointer { display: none }'));

  const mouse = (type: string, more: object = {}) => send('Input.dispatchMouseEvent', { type, x, y, button, buttons: button === 'none' ? 0 : 1, ...more });
  const settle = () => chrome.evaluate('film.settle()');

  const film = {
    frames,
    page: chrome,
    close: () => chrome.close(),
    /** Keeps what is on the screen for as long as it lasts. */
    async shoot(ms: number) {
      const { data } = await send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true });
      const before = frames.at(-1);
      if (before && before.png === data) before.ms += ms;
      else frames.push({ png: data, ms });
    },
    async step(ms = STEP) {
      await chrome.evaluate(`film.pass(${ms})`);
      await settle();
      await film.shoot(ms);
    },
    /** One element, on nothing. */
    async cut(name: string) {
      const box = await chrome.run((name) => {
        const { left, top, width, height } = document.querySelector(name)!.getBoundingClientRect();
        return { x: left + scrollX, y: top + scrollY, width, height, scale: 1 };
      }, name);
      const { data } = await send('Page.captureScreenshot', { format: 'png', clip: box, captureBeyondViewport: true });
      return still({ png: data, ms: 0 });
    },
    /** Lets time go by. While nothing changes that is one frame. */
    async wait(ms: number) {
      for (let left = ms; left > 1; ) {
        await settle();
        const quiet = (await chrome.evaluate('film.quiet()')) ?? Infinity;
        const step = quiet > STEP ? Math.min(left, quiet) : Math.min(left, STEP);
        await film.step(step);
        left -= step;
      }
    },
    async to(name: string, across = 0.5, down = 0.5) {
      const end = await chrome.run((...given) => (window as any).film.find(...given) as { x: number; y: number }, name, across, down);
      return film.move(end.x, end.y);
    },
    async move(toX: number, toY: number, ms?: number) {
      const [fromX, fromY] = [x, y];
      const far = Math.hypot(toX - fromX, toY - fromY);
      const steps = Math.max(1, Math.round((ms ?? Math.min(620, 220 + far * 1.1)) / STEP));
      for (let at = 1; at <= steps; at++) {
        const t = at / steps;
        // The path a hand takes: slow, fast, slow.
        const eased = t ** 3 * (10 - 15 * t + 6 * t * t);
        [x, y] = [fromX + (toX - fromX) * eased, fromY + (toY - fromY) * eased];
        await mouse('mouseMoved');
        await chrome.evaluate(`film.point(${x}, ${y})`);
        await film.step();
      }
    },
    async down(more: object = {}) {
      button = 'left';
      await mouse('mousePressed', { clickCount: 1, ...more });
    },
    async up(more: object = {}) {
      await mouse('mouseReleased', { clickCount: 1, ...more });
      button = 'none';
    },
    /** Goes there, presses, and gives the eye time to see what came of it. */
    async press(name?: string, after = 700, across?: number, down?: number) {
      if (name) await film.to(name, across, down);
      await film.wait(90);
      await film.down();
      await film.wait(110);
      await film.up();
      await film.wait(after);
    },
    async menu(name: string, across?: number, down?: number) {
      await film.to(name, across, down);
      await film.wait(120);
      await mouse('mousePressed', { button: 'right', buttons: 2, clickCount: 1 });
      await mouse('mouseReleased', { button: 'right', buttons: 0, clickCount: 1 });
      await film.wait(700);
    },
    async scroll(by: number, ms: number) {
      const steps = Math.round(ms / STEP);
      for (let at = 0; at < steps; at++) {
        await mouse('mouseWheel', { deltaX: 0, deltaY: by / steps });
        await film.step();
      }
    },
    /** A key, and its name in the corner while it is down. */
    async key(name: string, after = 450, modifiers: ('Shift' | 'Meta')[] = []) {
      const cap = [...modifiers, NAMES[name] ?? name].join(' ').replace('Meta', '⌘');
      await chrome.evaluate(`film.cap.textContent = ${JSON.stringify(cap)}`);
      // The browser menus that would do this one are not there.
      if (name === 'A') await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'a', code: 'KeyA', modifiers: 4, commands: ['selectAll'] });
      else await chrome.view.press(name as any, { modifiers } as any);
      await film.wait(Math.min(after, 320));
      await chrome.evaluate(`film.cap.textContent = ''`);
      await film.wait(Math.max(60, after - 320));
    },
    async type(text: string, each = 110, after = 500) {
      for (const letter of each ? text : [text]) {
        await chrome.view.type(letter);
        await film.wait(each);
      }
      await film.wait(after);
    },
  };
  await chrome.evaluate(`film.point(${x}, ${y})`);
  await mouse('mouseMoved');
  // Pictures are sharpened after they are first drawn. Begin when two frames are the same.
  for (let last = '', tries = 0; tries < 40; tries++) {
    await film.shoot(0);
    const { png } = frames.pop()!;
    if (png === last) break;
    last = png;
    await settle();
  }
  await film.wait(700);
  return film;
}

export type Film = Awaited<ReturnType<typeof take>>;

const bytes = (frame: Frame) => Buffer.from(frame.png, 'base64');

/** One frame, without loss, or at the `quality` of a photograph. */
export const still = (frame: Frame, quality?: number) =>
  sharp(bytes(frame)).webp(quality ? { quality, smartSubsample: true } : { lossless: true, effort: 6 }).toBuffer();

/**
 * All of them, one after another, for ever. A `quality` is for photographs: where a shadow
 * goes it leaves a ghost, because what has nearly not changed is not drawn again. Without one
 * a colour is a step or two off at most, which shows only where a wide shadow moves. For that
 * there is `exact`.
 */
export async function moving(frames: Frame[], quality?: number | 'exact') {
  if (frames.length === 1) return still(frames[0]);
  return sharp(frames.map(bytes), { join: { animated: true }, limitInputPixels: false })
    .webp({
      ...(quality === 'exact' ? { lossless: true } : quality ? { quality, smartSubsample: true } : { nearLossless: true, quality: 60 }),
      effort: 4,
      minSize: true,
      loop: 0,
      delay: frames.map(({ ms }) => Math.round(ms)),
    })
    .toBuffer();
}
