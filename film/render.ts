/** Draws the film. bun render.ts still <out.png> <t…> | movie <out.mp4> [from] [to] */
import { openView } from '../packages/briar/test/page';
const FPS = 60, here = import.meta.dir;
const [mode, out, ...rest] = process.argv.slice(2);
const { notes } = await Bun.file(`${here}/audio/notes.json`).json();
const LEAD = 0.15; const film = notes.map((n: number) => n - notes[0] + LEAD); const CHORD = film[48];
const scale = Number(process.env.DPR ?? 2);
const v: any = await openView('about:blank', { width: 640, height: 320 }); const cdp = (m: string, g?: object) => v.view.cdp(m, g);
await cdp('Emulation.setDeviceMetricsOverride', { width: 960, height: 540, deviceScaleFactor: scale, mobile: false }); await v.media('light');
await v.view.navigate(`${process.env.ORIGIN ?? 'http://localhost:4317'}/docs/components`);
await v.evaluate(`(() => { window.NOTES = ${JSON.stringify(film)}; window.CHORD = ${CHORD};\n${await Bun.file(`${here}/film.js`).text()}\nreturn 0; })()`);
console.log(JSON.stringify(await v.evaluate('build()')), 'chord', CHORD);
const shot = async (t: number) => { await v.evaluate(`(seek(${t}), new Promise((d) => requestAnimationFrame(() => requestAnimationFrame(() => d(0)))))`); const { data } = await cdp('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true }); return Buffer.from(data, 'base64'); };
if (mode === 'still') { for (const t of rest) await Bun.write(out.replace('%', Number(t).toFixed(3)), await shot(Number(t))); }
else {
  const [from = '0', to = '960'] = rest; const [a, b] = [Number(from), Number(to)];
  // Fast moves are exposed for half of each frame, as a camera would.
  const busy: [number, number][] = [[film[16] - 0.1, film[16] + 0.75], [film[32] - 0.2, film[32] + 0.6], [film[45] - 0.02, CHORD]];
  const width = 960 * scale, height = 540 * scale; const sharp = (await import('../site/node_modules/sharp')).default;
  const raw = (png: Buffer) => sharp(png).removeAlpha().raw().toBuffer();
  const colour = 'scale=1920:1080:flags=lanczos:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709';
  const ff = Bun.spawn(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${width}x${height}`, '-r', String(FPS), '-i', '-', '-vf', colour, '-c:v', 'libx264', '-preset', 'slow', '-crf', process.env.CRF ?? '12', '-profile:v', 'high', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', out], { stdin: 'pipe', stderr: 'inherit' });
  const began = performance.now();
  for (let f = a; f < b; f++) {
    const t = f / FPS; const n = busy.some(([p, q]) => t >= p && t < q) ? Number(process.env.SHUTTER ?? 5) : 1;
    let picture = await raw(await shot(t));
    if (n > 1) { const sum = new Uint32Array(picture.length); for (let k = 0; k < n; k++) { let at = t + ((k - (n - 1) / 2) / n) * (0.5 / FPS); if (t < CHORD && at >= CHORD) at = CHORD - 1e-4; const one = k === (n - 1) / 2 ? picture : await raw(await shot(at)); for (let i = 0; i < one.length; i++) sum[i] += one[i]; } picture = Buffer.from(Uint8Array.from(sum, (x) => Math.round(x / n)).buffer); }
    ff.stdin.write(picture); await ff.stdin.flush();
    if ((f - a) % 120 === 0) console.log(f, Math.round((performance.now() - began) / 1000) + 's');
  }
  ff.stdin.end(); await ff.exited; console.log('done', b - a, 'frames', Math.round((performance.now() - began) / 1000) + 's');
}
v.close(); process.exit(0);
