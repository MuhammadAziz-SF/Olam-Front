"""Regenerate checked-in web fonts: pip install fonttools brotli; python scripts/subset-fonts.py."""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

directory = Path(__file__).resolve().parents[1] / 'public' / 'fonts'
# Latin (including Uzbek modifier apostrophes), combining marks, Cyrillic,
# extended Latin, punctuation, currency and letterlike symbols.
characters = set(range(0x0530)) | set(range(0x1E00, 0x1F00)) | set(range(0x2000, 0x2150))
for weight in (400, 500, 700):
    source = directory / f'google-sans-{weight}.ttf'
    output = directory / f'google-sans-{weight}-latin-cyrillic-v1.woff2'
    font = TTFont(source)
    expected = set(font.getBestCmap()) & characters
    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = ['*']
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=characters)
    subsetter.subset(font)
    font.flavor = 'woff2'
    font.save(output)
    result = TTFont(output)
    assert expected <= set(result.getBestCmap()), 'Character coverage changed'
    print(f'{weight}: {source.stat().st_size:,} -> {output.stat().st_size:,} bytes; {len(expected)} characters preserved')
