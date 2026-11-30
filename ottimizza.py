#!/usr/bin/env python3
"""Ottimizza foto e video. Metti gli originali in originali/ chiamandoli 1, 2, 3... (es. 1.heic, 3.mov)
e lancia:  python3 ottimizza.py   → i file pronti finiscono in images/ (foto .jpg, video .mp4).
Richiede: pip install pillow pillow-heif  e  ffmpeg installato."""
import subprocess
from pathlib import Path
from PIL import Image, ImageOps
try:
    import pillow_heif; pillow_heif.register_heif_opener()
except ImportError:
    pass
SRC, DST = Path("originali"), Path("images"); DST.mkdir(exist_ok=True)
for f in sorted(SRC.iterdir()):
    e = f.suffix.lower()
    if e in {".jpg", ".jpeg", ".png", ".heic", ".webp"}:
        im = ImageOps.exif_transpose(Image.open(f)).convert("RGB"); im.thumbnail((1600, 1600))
        im.save(DST / f"{f.stem}.jpg", quality=82, optimize=True, progressive=True)
    elif e in {".mp4", ".mov", ".m4v"}:
        subprocess.run(["ffmpeg", "-y", "-i", str(f), "-vf", "scale='min(1080,iw)':-2", "-c:v", "libx264", "-crf", "28",
                        "-preset", "slow", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart",
                        str(DST / f"{f.stem}.mp4")], check=True)
    else:
        continue
    print("ok", f.name)
