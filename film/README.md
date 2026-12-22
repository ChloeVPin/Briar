# The film

Sixteen seconds of Briar. The components, the knobs and the rose are taken from the built site, and each note of the music brings something in. The plain tiles at the start are Briar too, with relief and radius at zero and an ink accent.

[Watch it with sound](https://briar.vercel.app/film.mp4)

## Make it again

It needs Chrome, FFmpeg, and Python with NumPy and SciPy. Build the site and start it on port 4317:

```sh
bun run build
bun run --cwd site start --port 4317
```

Then, in this folder:

```sh
mkdir -p work
python score.py && python mix.py
bun render.ts movie work/picture.mp4
ffmpeg -i work/picture.mp4 -i work/mix.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart ../site/public/film.mp4
```

For one frame, at 3.6 seconds: `bun render.ts still "work/%.png" 3.6`

| File | What |
| --- | --- |
| `film.js` | The film. `seek(t)` draws the picture at a time |
| `render.ts` | Draws each frame in Chrome and hands it to FFmpeg |
| `notes.py` | Finds when each note is struck, for `audio/notes.json` |
| `score.py`, `mix.py` | The cut of the music, then the clicks |

## Credits

- Bach, Prelude in C major, BWV 846, played by Kimiko Ishizaka for the [Open Well-Tempered Clavier](https://welltemperedclavier.org/). Public domain.
- Clicks from [Interface Sounds](https://kenney.nl/assets/interface-sounds) by Kenney, CC0.
- Made with the [Cinetic Studio](https://github.com/Leonxlnx/cinetic) workflow, MIT.
