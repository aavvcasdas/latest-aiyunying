"""Keep one local CJK subset for offline report readers."""

import sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

font = TTFont(sys.argv[1])
src = Path('src')
reports = Path('public/downloads')
content = [*src.rglob('*.tsx'), *src.rglob('*.ts'), src / 'index.css', *reports.glob('*.md'), reports/'inventory.csv', reports/'freeze-delta.csv', Path('index.html')]
glyphs = {ord(char) for p in content for char in p.read_text() if ord(char) > 127}
options = subset.Options()
options.layout_features = []
options.drop_tables += ['vhea', 'vmtx', 'VORG']
sub = subset.Subsetter(options=options)
sub.populate(unicodes=glyphs)
sub.subset(font)
instantiateVariableFont(font, {'wght': (400, 800)}, inplace=True)
font.flavor = 'woff2'
font.save(src / 'assets/noto-report.woff2')
print('Subset', len(glyphs), 'characters;', (src / 'assets/noto-report.woff2').stat().st_size, 'bytes')
