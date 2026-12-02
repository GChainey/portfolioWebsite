# Decks


**Track:** by rule. Both tracks have a template; make Production unless Gareth asks for Future.

PowerPoint decks keep every rule above (the lines, how we write, the track's colours, type and logo).
This section adds what a slide needs. The kit is in `brand/decks/`, with a preview page,
`brand/decks/index.html` (`/brand/decks/` on the server): thumbnails of every
layout, the downloads and how to use them. The machine half is `decks` in `brand.json`; `check.py`
keeps the two in step and checks the templates have every layout; `brand/decks/check_deck.py` checks
a deck. Gareth (2026-11-26): "We can have another related one, which is PowerPoint decks. We should
create templates, text styles, colours, illustrations and graphics that can be used."

| File | What it is | Track |
| --- | --- | --- |
| `brand/decks/enterprise-ai-production.pptx` | The template: theme, slide master, fifteen named layouts, one slide a layout, three hidden Graphics slides | Production |
| `brand/decks/enterprise-ai-future.pptx` | The same on paper and ink, with lock-up B and the drawings | Future |
| `brand/decks/examples/enterprise-ai-production-example.pptx` | A fifteen-slide deck from the approved lines | Production |
| `brand/decks/examples/enterprise-ai-future-example.pptx` | The same story in Future | Future |
| `brand/decks/graphics.zip` (`brand/decks/graphics/`) | Logos, the marker band, backgrounds, Production's matched stills, Future's matched drawings | Shared |
| `brand/decks/check_deck.py` | Checks a .pptx against the hard checks below | Shared |
| `brand/decks/build.py`, `graphics.py`, `render.py` | Build the templates and examples from `brand.json`, the graphics from the brand's files, and the previews | Shared |

## How to use (Shared)

1. Open the template for the track (Production unless told otherwise), save a copy, delete the example slides.
2. New slide, then pick a layout by name. Type in its placeholders. Never draw a text box where a placeholder is, never place the logo.
3. One idea a slide: an approved line word for word, at most one picture. Production: format-paint the marker onto the landing phrase.
4. Run `python3 brand/decks/check_deck.py deck.pptx` and fix every fail before it goes out.

## Layouts (Shared)

| Layout | Id | Use it for | Ground | Track |
| --- | --- | --- | --- | --- |
| Title | `title` | The first slide: the deck's line, and the event and date | Black (Production), Ink (Future) | Shared |
| Section | `section` | Between parts: a short label and one line | Black, Ink | Shared |
| One big line | `huge` | The copy-led hero: one approved line, as big as it goes | White, Paper | Shared |
| One big line, black | `huge-dark` | The same on the dark ground, for the line you most want remembered (Future calls it "One big line, ink") | Black, Ink | Shared |
| Line + picture | `picture` | A line beside its matched picture: a product still, whole, in the grey panel (Production); a drawing on paper (Future) | White, Paper | Shared |
| Two columns | `two` | Two halves of one idea, a heading and a sentence or two each | White, Paper | Shared |
| Three points | `three` | Three short parts of one idea, a heading and a sentence each | White, Paper | Shared |
| Quote | `quote` | Douglas Ross's words, as he said them | White, Paper | Shared |
| Big number | `number` | One real, sourced number, what it counts and its source | White, Paper | Shared |
| Image full-bleed | `bleed` | One picture carries the slide, no words, no logo | Grey `#F7F7F7` (Production), Paper (Future) | Shared |
| Table | `table` | A comparison with more parts than Three points holds | White, Paper | Shared |
| Chart | `chart` | One chart that answers the title's question | White, Paper | Shared |
| Agenda | `agenda` | The parts of the talk, three to five | White, Paper | Shared |
| Thank you | `thanks` | The last slide: a closing line and who to contact | Black, Ink | Shared |
| Blank with logo | `blank` | Anything else, signed by the logo | White, Paper | Shared |

## Type (Shared)

| Style | Font | Size | Tracking | Line height | Used for | Track |
| --- | --- | --- | --- | --- | --- | --- |
| Display | Inter Tight SemiBold | 120 pt | -0.035em | 0.95 | One big line, Title, Section, Big number, Thank you | Shared |
| Quote | Inter Tight SemiBold | 60 pt | -0.04em | 1.0 | Quote | Shared |
| Title | Inter Tight SemiBold | 36 pt | -0.04em | 1.0 | Slide titles, the line beside a picture, agenda items | Shared |
| Heading | Inter Tight SemiBold | 24 pt | -0.02em | 1.1 | Column and point headings | Shared |
| Body | Inter | 18 pt | 0 | 1.4 | Body text, table cells, contact | Shared |
| Small | Inter | 14 pt | 0 | 1.4 | Sources, chart labels | Shared |
| Label | IBM Plex Mono Medium, caps | 12 pt | 0.04em | 1.2 | Labels, table headers, attributions, slide numbers | Shared |

- Sizes are the Deck slide format's pixels halved (1920 × 1080 is 13.33 × 7.5 in, so 1px is 0.5pt):
  every size is a whole pixel. Display is 240px, under One huge line's cap (half the short side);
  Title is 72px, under the slide's line beside a picture (78px); nothing is under 12pt (24px).
- The theme's fonts are Inter Tight SemiBold (headings) and Inter (body); labels name IBM Plex Mono
  Medium. Install all three from Google Fonts before editing. Without them PowerPoint shows Arial, the
  fallback, and the line breaks move.
- The styles live in the master: the Title style, the body levels (level 1 Body, 2 Heading, 3 Small,
  4 Label; Tab and Shift-Tab switch) and each layout's placeholders. The hidden Graphics slide
  "text styles" has one of each to format-paint from.
- A line breaks where you'd pause: one row per sentence, unless that makes it much smaller; then break
  it yourself (Shift-Enter), never mid-phrase. Leading is exact, in points: pick a layout, don't
  resize text in a placeholder.

## Colour (Production)

- The theme's colours are the copy-led palette and nothing else: Ink `#1B1B1B` (text), White
  `#FFFFFF`, Black `#000000`, Grey `#F7F7F7`, the greys `#D9D9D9` `#717171` `#454545` `#EBEBEB`,
  Lifted ink `#2B2B2B`, and Cyan `#5CE1FF` (accent 6). Use the swatches, not the picker's lighter and
  darker rows: those tints are off the palette.
- White for content; Black for Title, Section, One big line, black, and Thank you.
- The marker is the cyan underline (a thick underline in `#5CE1FF`) under the approved line's landing
  phrase, without the full stop: one a slide, nowhere else. Format-paint it from the hidden Graphics
  slide "colours and logo", or Underline, Thick, underline colour Cyan. On White it is the same
  underline as on Black, because a band behind the letters can't follow the text when someone edits
  it; the band shape is on that slide for a line nobody will edit (send it to back, under the lower
  half of the phrase).
- Charts: the bars Grey `#D9D9D9`, the one that matters Cyan, values in Ink, axis labels `#717171`,
  no gridlines, no legend for one series. The cyan bar is that slide's marker: a chart slide has no
  marked phrase.
- Tables: no fills, no vertical rules, a `#D9D9D9` hairline under each row, an Ink rule under the
  head, the head in the Label style (the template's table style, "Enterprise AI").
- Product stills go in whole, never cropped: in the grey panel of Line + picture, or on the grey
  ground of Image full-bleed. Only matched stills (`pairs.json`, 4 or 5), never a drawing.

## Colour (Future)

- The theme's colours are Paper `#EEEBE4` (the ground), Ink `#1B1B1B` (type), Stone `#DCD5C7`, White
  `#FFFFFF` and Warm grey `#B3AEA5`. No cyan anywhere, so no marker: the ink does the marking.
- Paper for content; Ink for Title, Section, One big line, ink, and Thank you, with paper type and
  the paper lock-up.
- Charts: the bars Warm grey, the one that matters Ink. Tables: a warm grey hairline under each row,
  an Ink rule under the head.
- Drawings from the matched set only (`pairs.json`, 4 or 5; never pending or marked not okay), ink on
  paper or the `-dark` files on Ink, no bigger than short side ÷ 480 of their drawn size.

## Rules (Shared)

- One idea a slide: one line, at most one picture, the logo. The title says the idea; the rest only
  holds it up.
- Less copy: at most 30 words on a slide (60 with a table); a title of 12 words or fewer unless it is
  an approved line. No bullet lists: three parts are Three points, more are a table.
- The logo: the master places it, bottom-left on the margin (Production the Current wordmark, Future
  lock-up B). Never place, move, recolour or redraw it. Image full-bleed has none.
- Slide numbers: IBM Plex Mono, bottom-right on the margin, from the master.
- Pictures: one a slide, the line's matched picture. No stock photos, no icons, no screenshots that
  aren't ours.
- Numbers: only real ones, with their source on the slide (Big number has a Source line). Until then
  they stay in [brackets]; `check_deck.py` warns while any are left.
- Quotes: only Douglas Ross's words, as he said them. Never write a quote for him.
- Margin: short side ÷ 16 (0.47in) all round; the master's guides mark it and the centre.

## Never in a deck (Shared)

- Bullet lists, captions under pictures, spec lines, URLs, figure numbers.
- More than one idea, one line or one picture on a slide.
- Arrows or connector lines between boxes; diagrams that explain the idea.
- Small, fiddly fake UI; stock photos; icons standing in for a picture.
- Ticks, strike-throughs, faces, people, hands, a pen circle around "AI".
- Drawings, paper or the hand-drawn mark in Production; cyan in Future.
- A hand-placed, recoloured or redrawn logo.
- Invented numbers, customers, durations or quotes.

## Hard checks (Shared)

`check_deck.py` runs these on every slide; hidden slides (the Graphics slides) keep the fonts,
colours and sizes but not the copy rules.

| Id | Check | Tracks | Breaks when | If it breaks |
| --- | --- | --- | --- | --- |
| `deck.track` | Made from one of the templates | Shared | The theme isn't Enterprise AI Production or Enterprise AI Future | Fail |
| `deck.layouts` | Every slide on a named layout | Shared | A slide on a layout the template doesn't have | Fail |
| `deck.fonts` | Brand fonts only | Shared | Any typeface but Inter Tight SemiBold, Inter or IBM Plex Mono Medium (theme fonts included) | Fail |
| `deck.palette` | The track's colours only | Shared | A colour outside the track's palette, or a tint or shade of one, in text, shapes, tables or charts | Fail |
| `deck.marker` | The marker on the landing phrase only | Shared | Future: any cyan. Production: two marked phrases on a slide; a marked phrase that isn't an approved line's landing phrase; a marker and a cyan chart bar on one slide | Fail |
| `deck.words` | Less copy | Shared | More than 30 words on a slide (60 with a table); a title over 12 words | Fail |
| `deck.case` | Sentence case | Shared | A Title Case heading; a word in capitals outside a mono label | Fail |
| `deck.copy` | How we write | Shared | A hype word, an exclamation mark, an emoji or a hashtag; "Enterprise AI" written wrong | Fail |
| `deck.size` | Type at 12pt or more | Shared | Any text set under 12pt | Fail |
| `deck.pictures` | One picture a slide | Shared | Two or more pictures on a slide | Fail |
| `deck.numbers` | Numbers are real | Shared | A digit outside [brackets]: check it is real and sourced | Warning |
| `deck.brackets` | No placeholders left | Shared | Text still in [brackets] | Warning |

## Other apps (Shared)

- **Google Slides** imports the layouts, theme colours and placeholders. It has no underline colour,
  so the marker shows in the text colour there: use the band shape from the Graphics slide instead.
  It names weights its own way: if a heading shows in Arial, set it to Inter Tight, weight 600.
- **Keynote** imports the layouts as master slides and the table and chart styling as plain
  formatting; it has no theme colour picker, so take colours from the Graphics slide.
- Both show the SVG logo's PNG twin; the slide number field and the hidden Graphics slides carry over.
- The previews are rendered by LibreOffice, which leaves a small gap between a marked phrase and its
  full stop; check a marker in PowerPoint before judging its spacing.

## For agents (Shared)

1. Pick the track: Production unless Gareth asks for Future.
2. With python-pptx, open the track's template, delete its slides, and add slides by layout name
   (`next(l for l in prs.slide_layouts if l.name == 'One big line')`). Fill the placeholders by index
   (`decks.layouts[].ph` in `brand.json`): never add a text box where a placeholder is, never add the
   logo.
3. One idea a slide; approved lines word for word, a row per sentence; Production: the landing
   phrase's run gets `u="heavy"` and an `a:uFill` of `#5CE1FF`. `brand/decks/build.py` (`fill`,
   `set_line`, `fit_picture`, `table`, `chart`) does each of these and is the example to copy.
4. Run `python3 brand/decks/check_deck.py deck.pptx` (must pass), render it with
   `python3 brand/decks/render.py` or LibreOffice, and look at every slide before handing it over.
   The `brand-deck` skill has the same steps.
