"""Make the two shop sizes of a product photo.

python3 tools/photo.py picture.jpg p9 [left top right bottom]

The optional numbers are the crop box in pixels, after the phone's rotation is
applied. Without them the largest centered 4:3 area is used. Only crops and
resizes; colors are left alone. Location and other phone data are dropped.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

try:  # iPhone .heic files
    from pillow_heif import register_heif_opener
    register_heif_opener()
except ImportError:
    pass

src, pid, *box = sys.argv[1:]
im = ImageOps.exif_transpose(Image.open(src))
icc = im.info.get("icc_profile")
if box:
    im = im.crop(tuple(map(int, box)))
im = im.convert("RGB")
out = Path(__file__).resolve().parent.parent / "photos"
out.mkdir(exist_ok=True)
for width, name in ((1200, pid), (600, pid + "-600")):
    path = out / f"{name}.webp"
    ImageOps.fit(im, (width, width * 3 // 4), Image.LANCZOS).save(path, quality=80, method=6, icc_profile=icc)
    print(path.name, path.stat().st_size // 1024, "KB")
