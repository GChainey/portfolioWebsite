# Colour


**Track:** by rule. Production uses the White and Black modes, the copy-led palette and its own product
panel; Future uses White, Paper and Ink and the Hand palette.

One mode per asset:

| Mode | Ground | Panel (product shots) | Type and drawings | Track |
| --- | --- | --- | --- | --- |
| White | White `#FFFFFF` | Paper `#EEEBE4` (Production: Grey `#F7F7F7`) | Ink `#1B1B1B` | Shared |
| Paper | Paper `#EEEBE4` | Stone `#DCD5C7` | Ink `#1B1B1B` | Future |
| Ink | Ink `#1B1B1B` | Paper `#EEEBE4` | Paper `#EEEBE4` | Future |
| Black | Black `#000000` | Lifted ink `#2B2B2B` | White `#FFFFFF` | Production (its dark mode) |

The Hand palette:

| Name | Hex | Role | Track |
| --- | --- | --- | --- |
| Ink | `#1B1B1B` | Type and drawings on white and paper; the ground in Ink mode | Shared |
| Paper | `#EEEBE4` | The ground in Paper mode; type and drawings in Ink mode; the panel in White and Ink | Future |
| Stone | `#DCD5C7` | The panel on paper | Future |
| White | `#FFFFFF` | The ground in White mode | Shared |
| Warm grey | `#B3AEA5` | Small secondary text on ink (library sheets only) | Future |

The copy-led palette (no illustrations, the words are the thing):

| Name | Hex | Role | Track |
| --- | --- | --- | --- |
| Black | `#000000` | The ground in Black mode (Production's dark); title cards | Production |
| White | `#FFFFFF` | The ground in White mode; type and the wordmark in Black mode | Production |
| Cyan | `#5CE1FF` | The marker band behind one phrase, copy-led current version only | Production |
| Greys | `#F7F7F7` `#EBEBEB` `#D9D9D9` `#717171` `#454545` `#1B1B1B` | Surfaces and secondary text; `#F7F7F7` is the product panel on White | Production |
| Lifted ink | `#2B2B2B` | The product panel on Black, Production only | Production |

## Rules (Shared)

- No solid grey borders: hairline ink rings outside a surface (`#1B1B1B24`), small shadows.

## Rules (Production)

- Cyan marks one phrase per piece, the line's landing phrase (the Marker column in "What we say").
  Never body text, never a second phrase, never anywhere else (not in a product shot either: the
  Production stills have none).
- On White the marker is a highlighter band behind the lower part of the letters: from about 0.3em
  above the baseline (the lower half of the x-height) to just under it, 0.06em past the first and
  last letter. One band per row: a phrase that wraps gets a band on each row it sits on.
- On Black the band drops under the letters: from the baseline to about 0.16em below it, the letters
  white. White on cyan is 1.5:1, so a band behind white letters washes them out; turning the letters
  black where the band sits (13.7:1) was tried and reads as a strikethrough at feed size. Under the
  letters it reads as the underline Gareth asked for.
- The marker always sits behind the type. The asset maker sets it, on by default (its Marker switch).
- The product panel has no grain and no paper: Grey `#F7F7F7` on White, Lifted ink `#2B2B2B` on Black,
  with a hairline ring outside it. The stills keep their own soft shadows.
- The dark mode is Black `#000000` with white type and the light wordmark. Ink `#1B1B1B` is Future's.

## Rules (Future)

- No cyan: not in Hand, not with lock-up B, not in the maker's Future track (it has no Marker
  switch). The ink does the marking.
- Paper is a material, not a background colour: show it carried, folded, handed over.
- Never pure black behind the drawings; ink `#1B1B1B`. `#000` only for title cards.
- Drawings on ink are re-rendered in paper with a slightly thinner pen. Never invert a picture.
