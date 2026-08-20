# Portfolio hero asset handoff

## Current two-layer implementation

The live React hero now uses exactly two raster layers:

1. `combined-foreground-cutout-2560x1440.png` — the supplied combined spacecraft/person image with only the circular view made transparent.
2. `space-background-2560x1440.png` — the existing Earth and star-field background.

Supporting files:

- Source: `public/assets/hero/source/05-combined-foreground-source.png`
- Composite preview: `public/assets/hero/processed/two-layer-composite-preview-2560x1440.png`
- Processing script: `scripts/process_combined_foreground.py`

The foreground opening uses a deterministic ellipse centered at `(1277, 665)`
with radii `(565, 552)` and a `1.5 px` smoothstep feather. Inside that opening,
the original seated silhouette is retained from a default-model rembg matte;
all visible RGB pixels come from the supplied source image. Fully transparent
pixels have zeroed RGB.

The built-in image-editing pass was tested first but rejected because it changed
the person and window geometry. It is not referenced by the project.

Exact additional commands:

```bash
U2NET_HOME=/home/cheng/portfolio/.models \
  .venv/bin/rembg i \
  public/assets/hero/source/05-combined-foreground-source.png \
  tmp/two-layer/combined-rembg.png

.venv/bin/python scripts/process_combined_foreground.py
.venv/bin/python scripts/verify_hero_assets.py
```

## Outputs

All production files live in `public/assets/hero/processed/`:

- `person-cutout-1280x720.png` — default-model rembg result, RGBA.
- `person-cutout-2560x1440.png` — full 1280×720 canvas scaled exactly 2× with Lanczos, RGBA.
- `window-frame-cutout-2560x1440.png` — deterministic elliptical opening, RGBA.
- `space-background-2560x1440.png` — byte-for-byte source copy.
- `composite-preview-2560x1440.png` — reference-aligned display composite.
- `composite-preview-strict-2x-2560x1440.png` — audit composite with the mandated no-offset 2× person layer.

The original verified files are preserved under `public/assets/hero/source/`.

## Exact commands used

```bash
python3 -m venv .venv
.venv/bin/pip install 'rembg[cpu] pillow'
.venv/bin/pip install 'rembg[cpu,cli]'

U2NET_HOME=/home/cheng/portfolio/.models \
  .venv/bin/rembg i \
  public/assets/hero/source/01-person-source-baked-checkerboard.png \
  public/assets/hero/processed/person-cutout-1280x720.png

.venv/bin/python scripts/process_hero_assets.py
.venv/bin/python scripts/verify_hero_assets.py
npm run build
```

The installed rembg version defaults to `bria-rmbg`; no model override, alpha matting,
ViTMatte, post-processing, or generative editing was used. The default result was
inspected on saturated magenta and blue backgrounds and at 200% around the hairline.

## Dependency versions

- Python `3.14.4`
- rembg `2.0.81`
- default `bria-rmbg` ONNX model SHA-256: `5b486f08200f513f460da46dd701db5fbb47d79b4be4b708a19444bcd4e79958`
- Pillow `12.3.0`
- NumPy `2.5.2`
- ONNX Runtime `1.29.0`
- React `19.2.8`
- React DOM `19.2.8`
- Vite `7.3.6`
- `@vitejs/plugin-react` `5.2.0`

## Window mask geometry

The largest connected neutral-bright checkerboard component measured
`x=739–1836, y=142–1241`. The deterministic opening uses:

- center: `(1287.5, 691.5)`
- elliptical radii: `(549.0, 550.0)`
- feather: `1.5 px` smoothstep
- transition decontamination: radial sample `4 px` outward from the preserved rim

Fully transparent opening pixels are stored with black RGB, eliminating latent
checkerboard pixels. Every fully opaque window pixel remains unchanged.

## Person geometry note

The required exact 2× layer has an alpha bound of approximately
`x=461–1799, y=98–1439`. That is about twice the displayed subject size in the
approved Figma reference. Both requirements are preserved as follows:

- The required `person-cutout-2560x1440.png` remains the untouched exact 2× output.
- The website applies a non-destructive wrapper transform of `scale(0.471)` with
  a `(536 px, 594 px)` placement, matching the approved reference.
- The main composite preview uses the same display transform.
- The strict no-transform composite is included separately for inspection.

## Verification

`scripts/verify_hero_assets.py` checks source hashes, dimensions, RGBA modes,
fully transparent/opaque alpha values, zeroed transparent-window RGB, background
byte identity, and preview dimensions.
