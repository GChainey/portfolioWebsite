# Logo


**Track:** by rule. Production signs with the Current wordmark only; Future signs with lock-up B by
default.

| Logo | Id | What it is | Track | Use |
| --- | --- | --- | --- | --- |
| New | `new` | Lock-up B: the hand-drawn circle mark + "Enterprise AI" in IBM Plex Mono 500 | Future | The default in Future. Never in Production |
| Current | `current` | The company's wordmark, in black from `brand/guidelines/logo/wordmark-black.svg` (on white and paper) and in white from `brand/guidelines/logo/wordmark-white.svg` (on black and ink) | Shared | Production: always, the only logo. Future: when an asset must match the live brand. Use the file; never redraw it |

Both logos, SVG and PNG, for light and dark grounds, are files in the atomic kit's
`agent/visual/assets/logo/`.

## Lock-up B (Future)

- **Mark:** four rings of r 60 in `viewBox="20 22 160 156"`: three thin client rings at (100, 85),
  (117.32, 115), (82.68, 115) and one heavy build ring at (100, 105). Each ring is one pen loop that
  starts and lands a little past itself.
- **Files:** `brand/ink/out/mark-hand-v2-{lg,sm,xs}-{ink,paper,white}.svg` (from `brand/ink/mark.py`).
  `lg` above 48px (strokes 2.6 / 6.2 per 160), `sm` 25 to 48px (4.2 / 9), `xs` 24px and below
  (6.5 / 12.5). Small sizes get thicker rings so they still read.
- **Name:** "Enterprise AI", IBM Plex Mono 500, -0.02em. Mark height = 1.55 × name size. Gap between
  mark and name = 0.5 × name size. The name never moves, boils or gets drawn on.
- **Mark height by format:** 48px when the short side is 1000px or more, 32px from 640px, else 24px.
- **Minimum:** mark 24px in the lock-up; the mark alone down to 16px (favicons, avatars) in the `xs`
  weights.
- **Clear space:** nothing (words, pictures) inside the lock-up's box; drawing lines that would
  cross it fade out half a margin before it.
- **Placement:** bottom-left on the margin. LinkedIn banner: on the right (top-right in Corners,
  bottom-right otherwise), clear of the profile photo.
- **Colour:** ink mark on white and paper; paper mark (`-paper`) on ink.

## The Current wordmark (Shared)

- Set by height (mark height ÷ 2: 24 / 16 / 12px), in the same box and place as lock-up B, its own
  height kept clear all round.
- **Colour:** one colour, the dot included. Black `#000000` (`brand/guidelines/logo/wordmark-black.svg`)
  on White and Paper; white `#FFFFFF` (`brand/guidelines/logo/wordmark-white.svg`) on Black and Ink.
  No navy and no cyan dot: the only cyan is the marker. The old navy and light files in `socials/`
  stay for the pages that already use them; the brand points at these two.

## Never (Shared)

- Hand-letter the name, circle "AI" with a pen, use the retired geometric mark, recolour or redraw
  the Current wordmark.
- The cyan client ring is for hero moments of the copy-led version (Production) only, never in Hand.

## Files

Both logos, SVG and PNG, for light and dark grounds, are in `assets/logo/` (`assets/index.md` says which is which).
