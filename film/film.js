/*
 * Briar, for X. Everything on the screen is Briar itself: the drawings of the 37 components,
 * the knobs and the rose are taken from the built site. This file only says where they are
 * and what the knobs are set to at a time in seconds. `seek(t)` draws that time, alone.
 */
(() => {
  const N = window.NOTES; // when each note is struck, in seconds of the film
  const CHORD = window.CHORD;
  const W = 960, H = 540;

  /* ── Time ─────────────────────────────────────────────────────────────── */
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const span = (t, a, b) => clamp((t - a) / (b - a));
  const mix = (a, b, p) => a + (b - a) * p;
  const out = (p) => 1 - (1 - p) ** 4;
  const soft = (p) => p * p * p * (10 - 15 * p + 6 * p * p);
  /** Leaves quickly and takes its time to arrive. */
  const glide = (p) => soft(clamp(p) ** 0.6);
  /** Struck, and rings a little: 0 to 1 and just past it. */
  const spring = (t, f = 2.6, d = 0.62) => { if (t <= 0) return 0; const w = 2 * Math.PI * f, e = Math.exp(-d * w * t), q = w * Math.sqrt(1 - d * d); return 1 - e * (Math.cos(q * t) + ((d * w) / q) * Math.sin(q * t)); };
  /** The value of a list of [time, value, how] at a time. */
  const track = (t, keys) => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, from] = keys[i - 1], [b, to, ease = soft] = keys[i]; if (t >= b) v = to; else if (t > a) return mix(from, to, ease((t - a) / (b - a))); else return v; } return v; };

  /* ── The hexagon: 4 5 6 7 6 5 4 ───────────────────────────────────────── */
  const CW = 250, CH = 200, PX = 266, PY = 216;
  const rows = [
    ['accordion', 'avatar', 'separator', 'fieldset'],
    ['number-field', 'popover', 'progress', 'toggle-group', 'otp-field'],
    ['menubar', 'select', 'button', 'dialog', 'menu', 'toast'],
    ['radio', 'alert-dialog', 'combobox', 'toggle', 'context-menu', 'navigation-menu', 'meter'],
    ['input', 'switch', 'checkbox', 'slider', 'tabs', 'field'],
    ['scroll-area', 'autocomplete', 'preview-card', 'checkbox-group', 'form'],
    ['toolbar', 'drawer', 'tooltip', 'collapsible'],
  ];
  const cards = rows.flatMap((row, r) => row.map((slug, c) => ({ slug, r: r - 3, c: c - (row.length - 1) / 2 })));
  for (const card of cards) { card.x = card.c * PX; card.y = card.r * PY; card.d = Math.hypot(card.x, card.y); }
  const by = Object.fromEntries(cards.map((card) => [card.slug, card]));

  // Bar 1. The pattern is played twice: once plain, once finished.
  const eight = ['switch', 'checkbox', 'slider', 'tabs', 'select', 'button', 'dialog', 'menu'];
  eight.forEach((slug, i) => Object.assign(by[slug], { born: N[i], done: N[8 + i], first: true }));
  // Bar 2. The rest come from the middle out, then five close the gap the words leave.
  const five = ['alert-dialog', 'combobox', 'toggle', 'context-menu', 'navigation-menu'];
  five.forEach((slug, i) => (by[slug].born = N[25 + i]));
  const rest = cards.filter((card) => card.born === undefined).sort((a, b) => a.d - b.d || a.c - b.c);
  rest.forEach((card, i) => (card.born = mix(N[16] + 0.12, N[20], i / (rest.length - 1))));

  // A note that brings nothing lights a tile that is there.
  const lit = [[20, 'scroll-area'], [21, 'input'], [22, 'switch'], [23, 'menu'], [24, 'otp-field'], [30, 'button'], [31, 'separator']];
  for (const [note, slug] of lit) by[slug].lit = N[note];

  /* ── The knobs ────────────────────────────────────────────────────────── */
  const ACCENTS = { Ink: ['2b2b2b', '2b2b2b'], Blue: ['156cdd', '156cdd'], Green: ['1b7f4d', '177243'], Plum: ['8d53c7', '7c42b4'], Rose: ['c4387f', 'ac2f6f'] };
  const T = { panel: N[32] - 0.08, relief: [N[34], N[36] + 0.1], radius: [N[38] + 0.12, N[40] + 0.05], clicks: [['Green', N[42]], ['Plum', N[43]], ['Rose', N[44]]], away: N[45] - 0.02, gather: N[45] + 0.02 };
  const reliefAt = (t) => track(t, [[T.relief[0], 0.2], [T.relief[1], 1, soft], [T.gather, 1], [CHORD - 0.1, 0.45, soft]]);
  const radiusAt = (t) => track(t, [[T.radius[0], 6], [T.radius[1], 12, soft]]);
  const rgb = (hex) => [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const blend = (a, b, p) => { const [x, y] = [rgb(a), rgb(b)]; return `rgb(${x.map((v, i) => Math.sqrt(mix(v * v, y[i] * y[i], p)).toFixed(1)).join(' ')})`; };
  const accentAt = (t) => { let from = 'Blue', to = 'Blue', p = 1; for (const [name, at] of T.clicks) if (t >= at) [from, to, p] = [to, name, clamp((t - at) / 0.1)]; return [0, 1].map((k) => blend(ACCENTS[from][k], ACCENTS[to][k], p)); };
  /** A change is heard at the panel first and at the edge of the picture last. */
  const late = (card) => card.d / 2600;

  /* ── The camera ───────────────────────────────────────────────────────── */
  const NEAR = 0.8, FAR = 0.335, MID = 0.56;
  const zoom = (t) => Math.exp(track(t, [[0, Math.log(NEAR)], [N[16] - 0.1, Math.log(NEAR)], [N[16] + 1.15, Math.log(FAR), glide], [T.panel - 0.12, Math.log(FAR)], [T.panel + 0.85, Math.log(MID), glide]]));

  /* ── The rose ─────────────────────────────────────────────────────────── */
  const ROSE = 292, RX = W / 2, RY = 214, U = ROSE / 28;
  const petals = Array.from({ length: 5 }, (_, i) => { const a = ((-90 + i * 72) * Math.PI) / 180; return [RX + 7.5 * U * Math.cos(a), RY + 7.5 * U * Math.sin(a)]; });
  // Each tile goes to the petal that is nearest to the way it is already facing, as evenly as it comes out.
  { const room = [8, 8, 7, 7, 7]; const free = cards.map((card) => card);
    const pairs = free.flatMap((card) => petals.map(([x, y], i) => ({ card, i, far: Math.hypot(card.x * MID + W / 2 - (RX + (x - RX) * 3), card.y * MID + H / 2 - (RY + (y - RY) * 3)) }))).sort((a, b) => a.far - b.far);
    for (const { card, i } of pairs) if (card.petal === undefined && room[i] > 0) { card.petal = i; room[i]--; }
    // Of the tiles that end up in one place, the last one drawn is the one that is seen.
    for (let i = 0; i < 5; i++) cards.filter((card) => card.petal === i).at(-1).top = true; }

  /* ── The pointer ──────────────────────────────────────────────────────── */
  const PANEL = 1.45;

  let el;
  window.build = async () => {
    const drawings = Object.fromEntries([...document.querySelectorAll('.plate')].map((plate) => [plate.getAttribute('href').split('/').pop(), plate.querySelector('.plate-tray').innerHTML]));
    const home = new DOMParser().parseFromString(await (await fetch('/')).text(), 'text/html');
    const style = document.createElement('style');
    style.textContent = `
      html, body { margin: 0 !important; background: var(--briar-page) !important; overflow: hidden !important; block-size: 100vh !important; scrollbar-width: none }
      *, *::before, *::after { transition: none !important; animation: none !important; caret-color: transparent !important }
      #film { position: fixed; inset: 0; overflow: hidden; background: var(--briar-page); color: var(--briar-ink); font-family: var(--site-font); text-rendering: geometricPrecision; -webkit-font-smoothing: antialiased; cursor: none }
      #film .plate-tray, #film .blank {
        --_u: 0.9rem; --_r: var(--briar-relief);
        position: absolute; left: 0; top: 0; inline-size: ${CW}px; block-size: ${CH}px; padding: 12px; overflow: clip; transform-origin: 0 0; box-sizing: border-box;
        border: 1.25px solid var(--briar-edge-strong); background-color: var(--briar-raised); border-radius: var(--corner);
        background-image: linear-gradient(180deg, transparent 0 40%, transparent 60%, rgb(0 0 0 / calc(var(--_r) * 0.1)));
        box-shadow: inset 0 1px 0 rgb(255 255 255 / var(--_r)), 0 calc(var(--_u) * 0.1) calc(var(--_u) * 0.2) rgb(0 0 0 / calc(var(--_r) * 0.3)), 0 calc(var(--_u) * 0.7) calc(var(--_u) * 1.6) rgb(0 0 0 / calc(var(--_r) * 0.26));
      }
      #film .plate-tray > * { grid-area: 1 / 1 }
      #film .line { position: absolute; left: 0; top: 0; transform-origin: 0 0; white-space: pre; font-weight: 520; font-size: 50px; line-height: 1; letter-spacing: -0.022em }
      #film .line span { display: inline-block; white-space: pre }
      #film .hero-knobs { position: absolute; left: 0; top: 0; inset-block-end: auto; margin: 0; inline-size: 272px; block-size: 180px; padding: 0; transform-origin: 0 0; translate: none; box-sizing: border-box; overflow: clip }
      #film .hero-knobs .knobs { position: absolute; left: 50%; top: 50%; inline-size: 232px; translate: -50% -50%; display: grid !important; grid-template-columns: minmax(0, 1fr) !important; gap: 14px !important }
      #film .knobs-actions { display: none }
      #film .rose { position: absolute; left: ${RX - ROSE / 2}px; top: ${RY - ROSE / 2}px; inline-size: ${ROSE}px; translate: none !important; margin: 0 }
      #film .petal { --_corner: 50% } #film .rose-eye { border-radius: 50% }
      #film .arrow { position: absolute; left: 0; top: 0; transform-origin: 1px 1px; filter: drop-shadow(0 1px 1.5px #0006) }
      #film .url { font-size: 25px; font-weight: 440; letter-spacing: -0.008em; color: var(--briar-ink-2) }
      #film .name { font-size: 58px; font-weight: 560; letter-spacing: -0.03em }`;
    document.head.append(style);
    const film = Object.assign(document.createElement('div'), { id: 'film' });
    const make = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; film.append(e); return e; };
    for (const card of cards) { card.el = make('span', 'plate-tray', drawings[card.slug]); card.in = [...card.el.children]; }
    const line = (cls, ...words) => { const e = make('div', cls); e.append(...words.map((word) => Object.assign(document.createElement('span'), { textContent: word }))); return e; };
    el = { film, rose: make('div', 'rose', home.querySelector('.rose').innerHTML),
      one: line('line', 'Base UI', ', ', 'lightly ', 'finished.'),
      two: line('line', 'The same ', '37 ', 'components.'),
      panel: make('div', 'hero-knobs briar-floating', home.querySelector('.hero-knobs').innerHTML),
      arrow: make('div', 'arrow', '<svg width="17" height="24" viewBox="0 0 17 24" style="display:block"><path d="M1.5 1.5v17l4-3.7 2.6 6.1 3-1.3-2.6-6h5.6z" fill="#000" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>'),
      name: line('line name', 'Briar'), url: line('line url', 'briar.vercel.app') };
    el.rose.setAttribute('style', home.querySelector('.rose').getAttribute('style'));
    document.body.append(film);
    for (const other of [...document.body.children]) if (other !== film) other.style.display = 'none';
    await document.fonts.load('520 50px Allo'); await document.fonts.ready;
    await Promise.all([...document.images].map((i) => ((i.loading = 'eager'), i.decode().catch(() => {}))));
    // Where the words end up, measured once.
    for (const key of ['one', 'two', 'name', 'url']) { const e = el[key]; e.w = e.offsetWidth; e.h = e.offsetHeight; e.at = [...e.children].map((s) => [s.offsetLeft, s.offsetWidth]); }
    el.panel.w = el.panel.offsetWidth; el.panel.h = el.panel.offsetHeight;
    const [relief, radius] = el.panel.querySelectorAll('.briar-slider');
    el.sliders = [relief, radius].map((s) => ({ out: s.querySelector('output'), bar: s.querySelector('.briar-slider-indicator'), thumb: s.querySelector('.briar-slider-thumb'), track: s.querySelector('.briar-slider-track') }));
    el.toggles = Object.fromEntries([...el.panel.querySelectorAll('.briar-toggle')].map((b) => [b.getAttribute('aria-label'), b]));
    const base = el.panel.getBoundingClientRect(); const mid = (e, across = 0.5) => { const b = e.getBoundingClientRect(); return [b.left + b.width * across - base.left - base.width / 2, b.top + b.height / 2 - base.top - base.height / 2]; };
    el.spot = { track: el.sliders.map((s) => [mid(s.track, 0), mid(s.track, 1)]), toggle: Object.fromEntries(Object.entries(el.toggles).map(([k, b]) => [k, mid(b)])) };
    return { one: el.one.w, two: el.two.w, panel: [el.panel.w, el.panel.h], cards: cards.length };
  };

  const show = (e, opacity) => { e.style.visibility = opacity <= 0.001 ? 'hidden' : 'visible'; e.style.opacity = opacity >= 0.999 ? '' : opacity.toFixed(4); };
  const place = (e, x, y, s = 1) => { e.style.transform = `translate(${x.toFixed(3)}px, ${y.toFixed(3)}px) scale(${s.toFixed(5)})`; };
  const knobs = (e, relief, radius, accent, ink) => { const s = e.style; s.setProperty('--briar-relief', relief.toFixed(4)); s.setProperty('--briar-radius', `${radius.toFixed(2)}px`); s.setProperty('--briar-accent', accent); s.setProperty('--briar-accent-ink', ink); };

  window.seek = (t) => {
    const S = zoom(t);
    const g = span(t, T.gather, CHORD - 0.05);

    for (const card of cards) {
      const e = card.el;
      const age = t - card.born + 1 / 60;
      if (age < 0 || t >= CHORD) { show(e, 0); continue; }
      const come = spring(age, 2.2, 0.78);
      const finish = card.first ? t - card.done + 1 / 60 : 9;
      const f = clamp(finish / 0.2);
      // It is lifted as the light arrives, and settles where Briar leaves it.
      const ring = (a) => (a > 0 && a < 1.4 ? Math.exp(-a * 5.5) * clamp(a / 0.04) : 0);
      const flash = card.first ? ring(finish) : 0, glow = card.lit ? ring(t - card.lit + 1 / 60) : 0;
      const k = t - late(card);
      const relief = card.first && k < T.relief[0] ? mix(0, 0.2, out(f)) + flash * 0.75 + glow : reliefAt(k) + glow;
      const radius = card.first && k < T.radius[0] ? mix(0, 6, out(clamp(finish / 0.28))) : radiusAt(k);
      const [accent, ink] = card.first && finish < 0.12 ? [0, 1].map((i) => blend(ACCENTS.Ink[i], ACCENTS.Blue[i], clamp(finish / 0.12))) : accentAt(k);
      // Their shadows go as the rose brings its own.
      const hand = 1 - span(t, CHORD - 0.07, CHORD - 0.005);
      knobs(e, g > 0 && !card.top ? relief * (1 - soft(clamp(g * 1.35))) : relief * hand, radius, accent, ink);
      const lift = card.first && finish > 0 ? Math.exp(-finish * 6) * Math.sin(Math.min(Math.PI, finish * 14)) * 0.035 : 0;
      const hop = glow * 0.07;

      // Where it is in the hexagon.
      let w = CW, h = CH, corner = radius * 1.5 + (radius > 0 ? 3 * Math.min(1, radius / 6) : 0), s = S * mix(0.9, 1, come) * (1 + lift + hop);
      let x = W / 2 + card.x * S, y = H / 2 + card.y * S + (1 - come) * 14 * S;
      let inside = 1;
      if (g > 0) {
        const lag = (card.d / 830) * 0.2; const p = clamp((g - lag) / (1 - 0.2)); const go = p * p * p * (p * (6 * p - 15) + 10);
        const [px, py] = petals[card.petal]; const size = (13 * U) / S;
        // A little way round, not straight in.
        const bend = Math.sin(go * Math.PI) * 46; const a = Math.atan2(py - y, px - x) + Math.PI / 2;
        x = mix(x, px, go) + Math.cos(a) * bend; y = mix(y, py, go) + Math.sin(a) * bend;
        const shape = soft(clamp(p * 1.5)); w = mix(CW, size, shape); h = mix(CH, size, shape); corner = mix(corner, size / 2, shape);
        inside = 1 - soft(clamp(p * 3.4)); s = S;
      }
      e.style.inlineSize = `${w.toFixed(2)}px`; e.style.blockSize = `${h.toFixed(2)}px`; e.style.setProperty('--corner', `${corner.toFixed(2)}px`);
      e.style.setProperty('--_u', g > 0 ? `${mix(14.4, U / S, soft(g)).toFixed(2)}px` : '14.4px');
      for (const child of card.in) { child.style.opacity = inside >= 0.999 ? '' : inside.toFixed(3); child.style.filter = card.first && f < 1 ? `grayscale(${(1 - f).toFixed(3)})` : ''; }
      place(e, x - (w * s) / 2, y - (h * s) / 2, s);
      show(e, clamp(age / 0.07));
    }

    /* The words. One line at a time, and always in the middle. */
    { const e = el.one, lead = N[8] - 0.1, off = N[16] - 0.12; const kids = [...e.children];
      const p = glide(span(t, lead, lead + 0.42)); const short = e.at[0][1];
      place(e, W / 2 - mix(short, e.w, p) / 2, H / 2 - e.h / 2 - 1);
      [0, N[8] - 0.02, N[8], N[10]].forEach((at, i) => { const q = i ? clamp((t - at) / 0.16) : 1; kids[i].style.opacity = q.toFixed(3); kids[i].style.transform = i ? `translateX(${((1 - out(q)) * 14).toFixed(2)}px)` : ''; kids[i].style.filter = q > 0 && q < 1 ? `blur(${((1 - q) * 5).toFixed(2)}px)` : ''; });
      const gone = span(t, off, off + 0.13); show(e, 1 - gone); }
    { const e = el.two, on = N[16] + 0.18, off = N[24] + 0.02; const s = 0.77;
      place(e, W / 2 - (e.w * s) / 2, H / 2 - (e.h * s) / 2 - 1, s);
      [on, on + 0.09, on + 0.18].forEach((at, i) => { const q = clamp((t - at) / 0.18); const c = e.children[i]; c.style.opacity = q.toFixed(3); c.style.transform = `translateY(${((1 - out(q)) * 10).toFixed(2)}px)`; c.style.filter = q > 0 && q < 1 ? `blur(${((1 - q) * 5).toFixed(2)}px)` : ''; });
      show(e, t < on ? 0 : 1 - span(t, off, off + 0.12)); }

    /* The panel: the site's own, turned by hand. */
    { const e = el.panel, up = spring(t - T.panel, 2.1, 0.8), fold = glide(span(t, T.away + 0.02, CHORD - 0.2));
      const relief = track(t, [[T.relief[0], 0.2], [T.relief[1], 1, soft]]), radius = radiusAt(t); const [accent, ink] = accentAt(t);
      knobs(e, relief, radius, accent, ink); const s = PANEL * mix(0.92, 1, up); const w = mix(e.w, (8 * U) / s, fold), h = mix(e.h, (8 * U) / s, fold);
      e.style.inlineSize = `${w.toFixed(2)}px`; e.style.blockSize = `${h.toFixed(2)}px`; e.style.borderRadius = `${mix(10 + radius, Math.min(w, h) / 2, clamp(fold * 1.6)).toFixed(2)}px`;
      e.firstElementChild.style.opacity = (1 - soft(span(t, T.away - 0.02, T.away + 0.1))).toFixed(3);
      // On the chord it goes in, and is the eye.
      const pressed = span(t, CHORD - 1 / 60, CHORD + 0.07);
      place(e, mix(W / 2, RX, fold) - (w * s) / 2, mix(H / 2, RY, fold) - (h * s) / 2 + (1 - up) * 30, s); show(e, t < T.panel ? 0 : clamp((t - T.panel) / 0.1) * (1 - soft(pressed)));
      const stepped = [Math.round((relief * 100) / 5) * 5, Math.round(radius)];
      [[relief, `${stepped[0]}%`], [radius / 12, `${stepped[1]}px`]].forEach(([v, text], i) => { const k = el.sliders[i]; k.bar.style.width = `${v * 100}%`; k.thumb.style.insetInlineStart = `${v * 100}%`; if (k.out.textContent !== text) k.out.textContent = text; });
      let chosen = 'Blue'; for (const [name, at] of T.clicks) if (t >= at) chosen = name;
      for (const [name, b] of Object.entries(el.toggles)) { b.toggleAttribute('data-pressed', name === chosen); }
      /* The hand on it. */
      const at = ([x, y]) => [W / 2 + x * PANEL, H / 2 + y * PANEL]; const on = (i, v) => { const [a, b] = el.spot.track[i]; return at([mix(a[0], b[0], v), a[1] + 2]); };
      const toggle = (name) => { const [x, y] = el.spot.toggle[name]; return at([x + 1, y + 3]); };
      const stops = [[T.panel + 0.05, [W * 0.79, H * 0.93]], [T.relief[0] - 0.08, on(0, 0.2)], [T.radius[0] - 0.42, null], [T.radius[0] - 0.08, on(1, 0.5)], [T.radius[1] + 0.12, null], [T.clicks[0][1] - 0.04, toggle('Green')], [T.clicks[0][1] + 0.06, toggle('Green')], [T.clicks[1][1] - 0.03, toggle('Plum')], [T.clicks[1][1] + 0.05, toggle('Plum')], [T.clicks[2][1] - 0.03, toggle('Rose')], [T.away + 0.1, toggle('Rose')], [T.away + 0.5, [W * 0.8, H * 0.98]]];
      stops[2][1] = on(0, 1); stops[4][1] = on(1, 1);
      let [x, y] = stops[0][1];
      for (let i = 1; i < stops.length; i++) { const [a, from] = stops[i - 1], [b, to] = stops[i]; if (t < a) break; const p = soft(span(t, a, b)); const far = Math.hypot(to[0] - from[0], to[1] - from[1]); [x, y] = [mix(from[0], to[0], p), mix(from[1], to[1], p) - Math.sin(p * Math.PI) * far * 0.05]; }
      if (t >= T.relief[0] - 0.08 && t < T.radius[0] - 0.42) [x, y] = on(0, relief);
      if (t >= T.radius[0] - 0.08 && t < T.radius[1] + 0.12) [x, y] = on(1, radius / 12);
      place(el.arrow, x - 2, y - 2, 1.5); show(el.arrow, Math.min(clamp((t - T.panel - 0.05) / 0.12), 1 - span(t, T.away, T.away + 0.12))); }

    /* The rose, and its name. */
    { const e = el.rose; const a = t - CHORD; knobs(e, reliefAt(t), 12, ...accentAt(t));
      const settle = a < 0 ? 1 : 1 + Math.exp(-a * 7) * Math.cos(a * 16) * 0.022; e.style.transform = `scale(${settle.toFixed(5)})`; show(e, soft(span(a, -0.07, -0.005)));
      const enter = (x, at, y, by) => { const q = clamp((t - at) / 0.34); place(x, W / 2 - x.w / 2, y - x.h / 2 + (1 - out(q)) * by); show(x, soft(clamp(q * 1.4))); x.style.filter = q > 0 && q < 0.6 ? `blur(${((0.6 - q) * 7).toFixed(2)}px)` : ''; };
      enter(el.name, CHORD + 0.3, 417, 12); enter(el.url, CHORD + 0.62, 470, 8); }
  };
})();
