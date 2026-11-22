# Fonts for images drawn at build time

`Allo-OG-Regular.ttf` and `Allo-OG-Medium.ttf` are static instances of Allo 1.0.3 by Josh
Puckett, cut from `AlloVariable.woff2` at optical size 32 and roundness 0, at weights 420
and 560, and reduced to Basic Latin and a few marks. The share images are drawn by a
renderer that reads TrueType outlines and cannot read a variable WOFF2.

They are Modified Versions under the SIL Open Font License 1.1 and stay under it. The
licence is `OFL.txt` in this folder. They are not served to browsers; the site's own text
uses the unmodified files in `public/fonts/allo`.

Made with fontTools:

```python
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset

font = TTFont('AlloVariable.woff2'); font.flavor = None
instance = instantiateVariableFont(font, {'wght': 560, 'opsz': 32, 'ROND': 0})
options = subset.Options()
options.layout_features = ['kern', 'liga', 'calt', 'case', 'tnum', 'ccmp', 'mark', 'mkmk']
subsetter = subset.Subsetter(options)
subsetter.populate(text=''.join(map(chr, range(0x20, 0x7f))) + '·–—‘’“”…×→←↑↓✓©')
subsetter.subset(instance)
instance.save('Allo-OG-Medium.ttf')
```
