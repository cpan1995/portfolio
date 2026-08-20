"""Build the aligned 2560×1440 portfolio hero layers.

The person extraction is intentionally performed separately with rembg's CLI so
the exact baseline command remains auditable. This script preserves the rembg
RGBA result, scales its full canvas exactly 2×, builds the deterministic window
opening mask, copies the background byte-for-byte, and creates a strict aligned
composite preview.
"""

from pathlib import Path
import shutil

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public" / "assets" / "hero" / "source"
OUTPUT = ROOT / "public" / "assets" / "hero" / "processed"

PERSON_1280 = OUTPUT / "person-cutout-1280x720.png"
PERSON_2560 = OUTPUT / "person-cutout-2560x1440.png"
WINDOW_SOURCE = SOURCE / "02-window-source-baked-checkerboard.png"
WINDOW_OUTPUT = OUTPUT / "window-frame-cutout-2560x1440.png"
BACKGROUND_SOURCE = SOURCE / "03-space-background.png"
BACKGROUND_OUTPUT = OUTPUT / "space-background-2560x1440.png"
COMPOSITE_OUTPUT = OUTPUT / "composite-preview-2560x1440.png"
STRICT_COMPOSITE_OUTPUT = OUTPUT / "composite-preview-strict-2x-2560x1440.png"

# Measured from the largest connected neutral-bright checkerboard component.
# Component bounds: x=739..1836, y=142..1241.
WINDOW_CENTER = (1287.5, 691.5)
WINDOW_RADII = (549.0, 550.0)
FEATHER_PX = 1.5
EDGE_SAMPLE_OFFSET_PX = 4.0

# The mandated exact-2× person layer is retained unchanged. The approved Figma
# composition uses that layer at this display transform; see HERO-ASSETS.md.
PERSON_DISPLAY_SCALE = 0.471
PERSON_DISPLAY_OFFSET = (536, 594)


def require_size(image: Image.Image, expected: tuple[int, int], name: str) -> None:
    if image.size != expected:
        raise ValueError(f"{name} must be {expected}, got {image.size}")


def scale_person() -> None:
    person = Image.open(PERSON_1280).convert("RGBA")
    require_size(person, (1280, 720), PERSON_1280.name)
    person.resize((2560, 1440), Image.Resampling.LANCZOS).save(PERSON_2560)


def build_window_cutout() -> None:
    source = Image.open(WINDOW_SOURCE).convert("RGB")
    require_size(source, (2560, 1440), WINDOW_SOURCE.name)
    rgb = np.asarray(source).copy()

    height, width = rgb.shape[:2]
    yy, xx = np.mgrid[0:height, 0:width]
    cx, cy = WINDOW_CENTER
    rx, ry = WINDOW_RADII

    normalized_radius = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)
    signed_distance = (normalized_radius - 1.0) * ((rx + ry) / 2.0)

    # Smoothstep across a tightly constrained 1.5 px band.
    t = np.clip((signed_distance + FEATHER_PX / 2) / FEATHER_PX, 0.0, 1.0)
    smooth = t * t * (3.0 - 2.0 * t)
    alpha = np.rint(smooth * 255).astype(np.uint8)

    # Fully transparent pixels contain black RGB, not latent checkerboard data.
    rgb[alpha == 0] = 0

    # For the antialiased band, sample a few pixels radially outward from the
    # preserved metal rim. This prevents gray checkerboard contamination while
    # leaving every fully opaque source pixel unchanged.
    transition = (alpha > 0) & (alpha < 255)
    if np.any(transition):
        dx = xx[transition] - cx
        dy = yy[transition] - cy
        length = np.hypot(dx, dy)
        scale = (length + EDGE_SAMPLE_OFFSET_PX) / np.maximum(length, 1e-6)
        sample_x = np.clip(np.rint(cx + dx * scale), 0, width - 1).astype(int)
        sample_y = np.clip(np.rint(cy + dy * scale), 0, height - 1).astype(int)
        rgb[transition] = np.asarray(source)[sample_y, sample_x]

    rgba = np.dstack((rgb, alpha))
    Image.fromarray(rgba, "RGBA").save(WINDOW_OUTPUT)


def copy_background() -> None:
    with Image.open(BACKGROUND_SOURCE) as background:
        require_size(background, (2560, 1440), BACKGROUND_SOURCE.name)
    shutil.copyfile(BACKGROUND_SOURCE, BACKGROUND_OUTPUT)


def build_composite() -> None:
    background = Image.open(BACKGROUND_OUTPUT).convert("RGBA")
    window = Image.open(WINDOW_OUTPUT).convert("RGBA")
    person = Image.open(PERSON_2560).convert("RGBA")
    base = Image.alpha_composite(background, window)

    strict = Image.alpha_composite(base, person)
    strict.convert("RGB").save(STRICT_COMPOSITE_OUTPUT)

    display_size = tuple(round(value * PERSON_DISPLAY_SCALE) for value in person.size)
    display_person = person.resize(display_size, Image.Resampling.LANCZOS)
    positioned_person = Image.new("RGBA", background.size, (0, 0, 0, 0))
    positioned_person.alpha_composite(display_person, PERSON_DISPLAY_OFFSET)
    composite = Image.alpha_composite(base, positioned_person)
    composite.convert("RGB").save(COMPOSITE_OUTPUT)


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    scale_person()
    build_window_cutout()
    copy_background()
    build_composite()


if __name__ == "__main__":
    main()
