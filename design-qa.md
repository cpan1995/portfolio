# Hero design QA

## Evidence

- Foreground source: `public/assets/hero/source/05-combined-foreground-source.png`
- Desktop capture: `qa/implementation-hero-1536x864.png`
- Mobile before: `qa/mobile-before-390x844.png`
- Mobile after: `qa/mobile-after-390x844.png`
- Mobile direct comparison: `qa/mobile-before-after-390x844.png`

## Mobile redesign

- Viewport: 390 × 844 CSS pixels at device scale factor 1
- Hero fills the full 844px viewport instead of rendering as a 219px 16:9 strip.
- Portrait crop centers the seated silhouette low in frame, retains the upper window arc, and uses Earth as the right-side counterweight.
- Foreground and background use independently tuned focal positions while retaining the same two-layer architecture.
- Foreground is static on mobile; only the background retains restrained depth drift.
- Image layers: 2
- Legacy headline/label overlays: 0
- Role cycler: top-left, progresses from `SysAdmin` to `AI Software Engineer`
- Final role remains stable after the sequence completes.
- Three compact experience rows type in sequentially after the role animation completes.
- The Explore control remains hidden until both text sequences complete, then becomes interactive beneath the rows.
- Horizontal overflow: none (`scrollWidth === clientWidth === 390`)
- Vertical overflow: none (`scrollHeight === clientHeight === 844`)
- Console errors: none
- Page errors: none

## Desktop regression

- Desktop hero remains 1536 × 864.
- Both 2560 × 1440 image layers load successfully.
- Legacy headline/label overlays remain removed; the new role cycler is the only copy treatment.
- Pointer parallax still updates the foreground.
- Foreground overscan covers every edge at both pointer extremes.
- Reduced-motion behavior remains active.
- Reduced motion skips the sequence and displays `AI Software Engineer` immediately.
- Console errors: none
- Page errors: none

## Visual inspection

- The mobile before/after comparison was inspected as one image.
- The redesigned crop removes the empty lower 625px region from the previous mobile layout.
- The silhouette remains readable against the bright Earth rim.
- No stretched imagery, exposed layer edges, clipped role text, or unintended scrollbar appears.
- No P0, P1, or P2 issues remain.

Final result: passed.
