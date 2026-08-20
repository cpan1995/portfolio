#!/usr/bin/env python3
"""Build the two-layer hero foreground without changing source RGB pixels."""

from pathlib import Path

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public/assets/hero/source/05-combined-foreground-source.png"
PERSON_MATTE = ROOT / "tmp/two-layer/combined-rembg.png"
BACKGROUND = ROOT / "public/assets/hero/processed/space-background-2560x1440.png"
FOREGROUND = ROOT / "public/assets/hero/processed/combined-foreground-cutout-2560x1440.png"
PREVIEW = ROOT / "public/assets/hero/processed/two-layer-composite-preview-2560x1440.png"

# Measured against the visible inner edge of the new source window.
OPENING_CENTER = (1277.0, 665.0)
OPENING_RADII = (565.0, 552.0)
FEATHER_PX = 1.5


def smoothstep(value: np.ndarray) -> np.ndarray:
    return value * value * (3.0 - 2.0 * value)


source = Image.open(SOURCE).convert("RGB")
person_matte = Image.open(PERSON_MATTE).convert("RGBA")
background = Image.open(BACKGROUND).convert("RGB")

if source.size != (2560, 1440) or person_matte.size != source.size or background.size != source.size:
    raise ValueError("All two-layer hero assets must be 2560×1440")

source_rgb = np.asarray(source, dtype=np.uint8)
person_alpha = np.asarray(person_matte.getchannel("A"), dtype=np.float32) / 255.0

height, width = source_rgb.shape[:2]
y, x = np.mgrid[:height, :width]
cx, cy = OPENING_CENTER
rx, ry = OPENING_RADII
normalized_radius = np.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2)
edge_width = FEATHER_PX / min(rx, ry)
opening = np.clip((1.0 + edge_width - normalized_radius) / (2.0 * edge_width), 0.0, 1.0)
opening = smoothstep(opening)

# Outside the opening the source stays opaque. Inside, only rembg's original
# seated silhouette remains. RGB always comes from the supplied source.
alpha = (1.0 - opening) + opening * person_alpha
alpha_u8 = np.rint(alpha * 255.0).astype(np.uint8)
foreground_rgba = np.dstack((source_rgb, alpha_u8))
foreground_rgba[alpha_u8 == 0, :3] = 0

foreground = Image.fromarray(foreground_rgba, "RGBA")
foreground.save(FOREGROUND)

preview = background.convert("RGBA")
preview.alpha_composite(foreground)
preview.convert("RGB").save(PREVIEW)

print(f"foreground: {FOREGROUND}")
print(f"preview: {PREVIEW}")
print(f"opening center={OPENING_CENTER} radii={OPENING_RADII} feather={FEATHER_PX}px")
