# Wedding asset production specification

## Source references

- `../assets/references/bismillah.lottie`: approved Bismillah loading animation. Preserve unchanged.
- `../assets/references/envelope-reference.jpeg`: visual direction for an ivory paper envelope with a realistic champagne-gold botanical wax seal.
- Project palette: warm ivory, champagne gold, forest/olive green, white roses and cream peonies.

## Default deliverable set

When asked for the cinematic opening package, prepare:

1. `envelope-body.png` — realistic ivory envelope body, isolated.
2. `envelope-flap-closed.png` — matching closed flap, isolated.
3. `envelope-flap-open.png` — matching opened flap and inner liner, isolated.
4. `wax-seal.png` — dimensional champagne-gold botanical wax seal, isolated.
5. `garden-background.webp` — quiet distant garden plate with central negative space and no near-field flowers.
6. `botanical-rear-left.png` and `botanical-rear-right.png` — soft distant foliage.
7. `botanical-mid-left.png` and `botanical-mid-right.png` — white/cream florals with greenery.
8. `botanical-front-left.png` and `botanical-front-right.png` — sharp foreground florals for strongest parallax.
9. `asset-manifest.json` — integration metadata for every layer.

## Composition standards

- Design mobile-first for a 9:16 viewport; keep subjects usable on wider crops.
- Keep the envelope centered, front-facing, and free of baked background or cast-shadow planes.
- Keep seal lighting, perspective, paper grain, and gold tone consistent across every envelope component.
- Give cutouts generous padding; never crop petals, leaves, flap corners, or seal edges.
- Keep the title-safe center visually quiet.

## Parallax metadata defaults

Use depth tiers `rear`, `mid`, and `front`. Recommend initial scroll ratios of `0.15`, `0.32`, and `0.55`; treat these as integration starting points, not fixed animation code. Include an anchor such as `bottom-left`, `bottom-right`, or `center` and a safe scale range for each layer.

## Output quality

- Source cutouts: alpha PNG, longest edge at least 1600 px when generation permits.
- Web delivery: lossless/lossy WebP chosen after visual comparison; preserve PNG when alpha edges degrade.
- Background plate: at least 1536×2048 for portrait use; provide a wider crop only when requested.
- No text, monograms, people, rings, logos, watermarks, or baked checkerboards unless explicitly requested.
