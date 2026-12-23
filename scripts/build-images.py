"""Responsive Team- und Kartenbilder. Originale und Hero bleiben unverändert."""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1] / 'assets'
for name in ['Beni.png', 'Rebecca.png', 'Mathis.png',
             'Wiriehorn_Sommer_Test.webp', 'Wiriehorn_Winter_Test.webp']:
    portrait = name.endswith('.png')
    with Image.open(root / name) as source:
        widths = [320, 448, 640, 832, source.width] if portrait else [480, 800, 1024, 1280, 1600]
        for width in widths:
            size = (width, round(source.height * width / source.width))
            image = source.resize(size, Image.Resampling.LANCZOS) if size != source.size else source.copy()
            target = root / f'{Path(name).stem}-{width}.webp'
            image.save(target, 'WEBP', quality=97 if portrait else 90, method=6)
            print(f'{target.name}: {target.stat().st_size:,} Bytes')
