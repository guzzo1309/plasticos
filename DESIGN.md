# Design reference

## Color

The shared palette lives in `packages/theme/src/colors.ts`. Web consumes it as
CSS custom properties; mobile imports the semantic tokens directly. Keep color
decisions in that package rather than introducing app-specific hex values.

| Token | Value | Use |
| --- | --- | --- |
| `background.canvas` | `#F4F4F0` | Main light page background; warm off-white to reduce glare |
| `background.surface` | `#FFFFFF` | Cards and elevated surfaces |
| `brand.navy` | `#142B69` | CanchApp brand blue for actions and brand emphasis |
| `brand.navyDeep` | `#0C1421` | Deep navy for strong text and dark sections |
| `brand.lime` | `#DEEF00` | High emphasis accent; use sparingly |
| `text.primary` | `#0C1421` | Main text on light surfaces |
| `text.secondary` | `#515A68` | Supporting text |
| `text.inverse` | `#FFFFFF` | Text over dark surfaces |
| `border.subtle` | `#D8D9D2` | Quiet separators and card outlines |

The CanchApp reference is [canchapp.dev](https://canchapp.dev), reviewed on
2026-11-28. Its landing pairs a deep navy hero with white typography and a lime
accent; its light sections use a warm off-white. The token file keeps the dark
landing navy and the separate brand blue distinct so components can choose by
semantic role.

## Usage rules

- Use semantic tokens such as `background.canvas` or `text.primary` in app code.
- Keep pure white for surfaces that need to sit above the warm canvas.
- Reserve lime for actions or highlights that need strong emphasis.
- The backend has no UI theme dependency.
