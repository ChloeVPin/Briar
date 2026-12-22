# Fonts cut from Allo

Three cuts of `AlloVariable.woff2` from the `allo-font` package, Allo 1.0.3 by Josh Puckett.

`Allo-Basic.woff2` is what a visit to the site fetches: roundness 0, weights 400 to 700, and
Basic Latin with the marks the site uses, a list's bullet among them. It is an eighth of the size of the original and
draws the same letters. The original serves every other character, so a letter missing from
the cut still comes out in Allo; the ranges are in `app/globals.css`.

`Allo-OG-Regular.ttf` and `Allo-OG-Medium.ttf` are static, at optical size 32 and weights 420
and 560. The share images are drawn by a renderer that reads TrueType outlines and cannot
read a variable WOFF2. They are not served to browsers.

All three are Modified Versions under the SIL Open Font License 1.1 and stay under it. The
licence is `OFL.txt` in this folder.

Made with fontTools. Keep the glyph names: macOS reads them to line letters up with the
pixel grid, and without them small text is drawn differently.

```python
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset

def cut(name, axes, marks, served=False):
    font = TTFont('AlloVariable.woff2'); font.flavor = None
    font = instantiateVariableFont(font, axes)
    options = subset.Options()
    options.layout_features = ['kern', 'liga', 'calt', 'case', 'tnum', 'ccmp', 'mark', 'mkmk']
    options.name_IDs = ['*']
    options.notdef_outline = True
    options.glyph_names = served
    subsetter = subset.Subsetter(options)
    subsetter.populate(text=''.join(map(chr, range(0x20, 0x7f))) + marks)
    subsetter.subset(font)
    font.flavor = 'woff2' if served else None
    font.save(name)

cut('Allo-Basic.woff2', {'ROND': 0, 'wght': (400, 700)}, '\u00a0©·×–—‘’“”•…←↑→↓−⌘', served=True)
cut('Allo-OG-Regular.ttf', {'ROND': 0, 'opsz': 32, 'wght': 420}, '·–—‘’“”…×→←↑↓✓©')
cut('Allo-OG-Medium.ttf', {'ROND': 0, 'opsz': 32, 'wght': 560}, '·–—‘’“”…×→←↑↓✓©')
```
