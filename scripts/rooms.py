"""Turn room photos into the web sizes the front page loads.

    python3 scripts/rooms.py ~/Downloads/rooms

The folder holds one image per room and time, named <room>-<time>.<png|jpg|webp>, e.g. living-night.png.
Rooms: living, kitchen, master. Times: morning, afternoon, evening, night.
Writes public/rooms/<room>-<time>.webp, 1376 x 768 (about 16:9, cropped to fit). Needs Pillow (pip install pillow).
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOMS, TIMES, SIZE = ('living', 'kitchen', 'master'), ('morning', 'afternoon', 'evening', 'night'), (1376, 768)
OUT = Path(__file__).resolve().parent.parent / 'public' / 'rooms'


def main(src: Path) -> None:
    missing = []
    for room in ROOMS:
        for time in TIMES:
            found = [p for p in src.iterdir() if p.stem.lower() == f'{room}-{time}' and p.suffix.lower() in ('.png', '.jpg', '.jpeg', '.webp')]
            if not found:
                missing.append(f'{room}-{time}')
                continue
            img = Image.open(found[0]).convert('RGB')
            out = OUT / f'{room}-{time}.webp'
            ImageOps.fit(img, SIZE, Image.LANCZOS).save(out, 'WEBP', quality=80, method=6)
            print(f'{out.name}  {out.stat().st_size // 1024} KB')
    if missing:
        print('missing (the page shows the room\'s one photo for these):', ', '.join(missing))


if __name__ == '__main__':
    if len(sys.argv) != 2 or not Path(sys.argv[1]).is_dir():
        sys.exit(__doc__)
    main(Path(sys.argv[1]).expanduser())
