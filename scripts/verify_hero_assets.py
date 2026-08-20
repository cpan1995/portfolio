"""Acceptance checks for the portfolio hero raster deliverables."""

from hashlib import sha256
from pathlib import Path

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public" / "assets" / "hero" / "source"
OUTPUT = ROOT / "public" / "assets" / "hero" / "processed"

EXPECTED_SOURCE_HASHES = {
    "01-person-source-baked-checkerboard.png": "09d56d9f7edbb97463cfe57788e991ade292291f501cd34b0a606bbce292245d",
    "02-window-source-baked-checkerboard.png": "111cbaf20685c843cd662dd2de4f63b21fda9cd39f798c0dd6dbaaaa0e25a5a2",
    "03-space-background.png": "3a8577850851901f3f650a3f54256b579c1210b86133139ad1f90aa4bb01ae35",
    "04-figma-current-reference.png": "e142463099ea7419e2fc13ee900f3ce641d7fbdd6fadb856cd0057939890690b",
    "05-combined-foreground-source.png": "88e22367180a9e790dfdb1b23b14aac95fb3bf14feef9816a3447ace95274a0d",
}


def file_hash(path: Path) -> str:
    digest = sha256()
    with path.open("rb") as file:
        for chunk in iter(lambda: file.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def alpha_report(path: Path, expected_size: tuple[int, int]) -> dict[str, object]:
    image = Image.open(path)
    if image.mode != "RGBA":
        raise AssertionError(f"{path.name}: expected RGBA, got {image.mode}")
    if image.size != expected_size:
        raise AssertionError(f"{path.name}: expected {expected_size}, got {image.size}")
    alpha = np.asarray(image.getchannel("A"))
    zero = int(np.count_nonzero(alpha == 0))
    opaque = int(np.count_nonzero(alpha == 255))
    partial = int(alpha.size - zero - opaque)
    if not zero or not opaque:
        raise AssertionError(f"{path.name}: requires both fully transparent and fully opaque pixels")
    return {
        "mode": image.mode,
        "size": image.size,
        "transparent_pixels": zero,
        "opaque_pixels": opaque,
        "partial_alpha_pixels": partial,
        "alpha_bbox": image.getchannel("A").getbbox(),
    }


def main() -> None:
    for name, expected in EXPECTED_SOURCE_HASHES.items():
        actual = file_hash(SOURCE / name)
        if actual != expected:
            raise AssertionError(f"{name}: source hash changed: {actual}")

    reports = {
        "person_1280": alpha_report(OUTPUT / "person-cutout-1280x720.png", (1280, 720)),
        "person_2560": alpha_report(OUTPUT / "person-cutout-2560x1440.png", (2560, 1440)),
        "window": alpha_report(OUTPUT / "window-frame-cutout-2560x1440.png", (2560, 1440)),
        "combined_foreground": alpha_report(
            OUTPUT / "combined-foreground-cutout-2560x1440.png", (2560, 1440)
        ),
    }

    window = np.asarray(Image.open(OUTPUT / "window-frame-cutout-2560x1440.png"))
    transparent_rgb = window[window[:, :, 3] == 0, :3]
    if np.any(transparent_rgb):
        raise AssertionError("window: transparent opening still contains nonzero checkerboard RGB")

    combined = np.asarray(Image.open(OUTPUT / "combined-foreground-cutout-2560x1440.png"))
    combined_transparent_rgb = combined[combined[:, :, 3] == 0, :3]
    if np.any(combined_transparent_rgb):
        raise AssertionError("combined foreground: transparent opening contains nonzero RGB")

    background_source_hash = file_hash(SOURCE / "03-space-background.png")
    background_output_hash = file_hash(OUTPUT / "space-background-2560x1440.png")
    if background_source_hash != background_output_hash:
        raise AssertionError("background: output is not a byte-for-byte copy")

    for name in ("composite-preview-2560x1440.png", "composite-preview-strict-2x-2560x1440.png"):
        image = Image.open(OUTPUT / name)
        if image.size != (2560, 1440):
            raise AssertionError(f"{name}: incorrect size {image.size}")

    two_layer_preview = Image.open(OUTPUT / "two-layer-composite-preview-2560x1440.png")
    if two_layer_preview.size != (2560, 1440):
        raise AssertionError(f"two-layer preview: incorrect size {two_layer_preview.size}")

    print("source_hashes: passed")
    print("background_copy: passed")
    print("transparent_opening_rgb: passed")
    for name, report in reports.items():
        print(f"{name}: {report}")
    print("acceptance_checks: passed")


if __name__ == "__main__":
    main()
