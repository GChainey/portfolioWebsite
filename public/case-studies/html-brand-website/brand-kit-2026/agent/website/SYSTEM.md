# EAI website: the target design system (Paper reference, 30 Nov 2026)

Gareth (30 Nov 2026): "okay i think this is pretty good, lets save this system so as im working on other
tickets which are relevant to the site, they can reference this."

This is the direction for the website: the live site redrawn on the updated brand guide. It's in Paper, **not
built yet**. The live code still runs V3 (navy on light blue, see SKILL.md).

## Where it lives

| What | Where |
|---|---|
| **The Paper file** | "EAI marketing — design system and work" (`01M885BNGM6SV0TPZJXCG0PZ52`), Marketing Website folder. Pages: **System** (top) → **Work** (Gareth's designs; they pull from the file's tokens) → Archive. Design new work on the Work page, or a new page in that section, in this file so it uses the tokens |
| Tokens and components (start here) | page `p-O-0` "System — tokens and components": colour, type, spacing, component masters, header and footer, all token-bound |
| The whole site, one artboard per page template | page `p-N-1` "System — page templates (whole site)": https://app.paper.design/file/01M885BNGM6SV0TPZJXCG0PZ52/p-N-1 |
| Old design system board | page `p-2-0`, now "Archive — design system v1" (the audit and the Blue vs White comparison; **White** won) |
| Paper tokens | the file's tokens hold the White theme (30 Nov): `--color-*` (incl. `--color-bg-subtle`), `--text-*`, `--space-*`, `--radius-*`, `--font-*`. Use `var(--token)` in Paper, never hex. `get_tokens({format:"css"})` exports them |
| Product UI drawn small (artefacts) | pages `p-5-0` and `p-9-1` (System section) |
| Brand guide (copy, voice, "Web pages", "Less text") | `EAI-Website/prototypes` → `brand/guidelines/BRAND.md`; SharePoint copy is generated from it (`export_atomic.py`) |
| 10/10 component examples | `EAI-Website/prototypes` → `benchmarks/library.json` (cards: `action-card`) |

Artboards on `p-N-1`, left to right: Home `/`, Pricing, Solution landing (`/enterprise-ai-platform`, template for
the solution pages), Audience (`/for/*`), Service (`/services/*`), Compare hub, Compare detail
(`/compare/*`), Customer stories, ROI calculator, About, Get started, Support (the form pattern), Trust,
Legal (`/privacy-policy`, terms, scam warning), Blog index, Blog post, Learn course, Learn lesson, Docs
(`/docs/*`), DAISY (`/daisy*`), Applications, Configurator. Find the template for your page there first and
copy it; don't design a page from scratch.

## How to use it on a ticket

- **New design work (Paper, prototypes, share pages):** follow this file. Duplicate parts (header, footer,
  cards, action card) from `p-N-1`; never edit the originals (paper-safe-variation).
- **Code changes to the live site:** until the move to this system is its own ticket, keep the live V3
  look on the page you touch (SKILL.md values), but apply the rules that hold for both systems: Less text,
  no mini headings, the marker on every heading, no cyan fills, no mono outside code, solid controls,
  action cards with the buttons in a footer.
- Say which one you followed when you hand work to Gareth.

## Colour (White theme)

| Role | Value | Use |
|---|---|---|
| page | #FFFFFF | every page; no zebra bands, sections are separated by space |
| subtle | #F5F5F5 | media frames, card footers, code blocks |
| border | #E5E5E5 | the only line colour (hairlines, card outlines). Form fields need a darker edge for WCAG 3:1 (open) |
| text-strong | #0A0A0A | headings, links, anything you act on |
| text | #525252 | body |
| action | #0A0A0A | primary button (black pill, white text) |
| marker | #8EDFF9 | **only** the band under each heading's landing phrase |
| success / danger | #15803D / #B91C1C | ticks / errors |

No navy and no dark surfaces anywhere: no dark cards, no dark footer, no dark call-to-action band, no dark
terminals (terminals are white with a light bar). The Warp shader stays on the live hero for now; it will
probably go.

## Type

| Role | Spec |
|---|---|
| display | Inter Tight 56/60 700, −0.03em |
| heading-1 | Inter Tight 40/44 700, −0.025em |
| heading-2 | Inter Tight 24/30 700, −0.02em |
| heading-3 | Inter 18/26 600 |
| lead | Inter 18/28 400, max 720 wide |
| body | Inter 16/26 400 |
| label | Inter 15/20 600 (buttons, nav, form labels, links) |
| small / meta | Inter 14/20 400 (date, read time, category) |
| code | IBM Plex Mono 14/20 — code and terminals only |

Sentence case everywhere; no uppercase or letter-spaced labels; nothing under 14px on the page (artefacts
have their own 12–15px scale, see `p-5-0`). Headings are left-aligned.

**The marker:** every display/H1/H2 underlines its landing phrase (the last few words, or the second
sentence). In Paper it's a rich-text span, no spaces inside the span, explicit line breaks where it wraps:
`text-decoration-line:underline; text-decoration-color:#8EDFF9; text-decoration-thickness:13px;
text-underline-offset:-11px; text-decoration-skip-ink:none` (56px → 13/−11, 48px → 11/−9, 40px → 10/−8,
72px → 17/−14). In code it's `--v3-highlight` (cyan band 66%–88% of the line). Small headings (24px card
titles, docs steps, list groups) usually go without it so a page doesn't carry six markers.

## Spacing (8pt grid)

Scale 8 16 24 32 48 64 96 128 256 (4 only inside artefacts).
- Between top-level sections: **256** (128 on phones). Columns side by side: **64**. Text group to its
  content (demo, card, table): **64**.
- Inside a text group: heading → lead 24, lead → buttons 32.
- Artboard 1440, container 1152 (144 sides), reading column 720 (centred, text left-aligned), lesson content 960.
- Header 72 tall; hero starts 96 below it; footer 96 top / 64 bottom padding.
- Buttons and page inputs 48 tall; small buttons inside artefacts 32.

## Parts

- **Buttons:** pills (999 radius). Primary black, secondary white with a 1px #E5E5E5 ring. One primary per view.
- **Card:** white, 16 radius, 1px #E5E5E5, no shadow, padding 32. **Group, don't box:** many items share one
  card divided by hairlines.
- **Action card (the 10/10 `action-card`):** title, at most one sentence, then a #F5F5F5 footer under a
  hairline with the buttons on the right, primary last. Every closing call to action uses it.
- **Media frame:** #F5F5F5, 16 radius, the product window inside. Product pictures are drawn product UI
  (artefact kit), never stock photos or illustrations (Production track).
- **Forms:** solid white 48px fields, labels above (Inter 14/20 600), "(optional)" instead of asterisks,
  one black submit, error = red border + one line under the field (see Support artboard).
- **Footer:** wordmark, one line, three link columns, contact + business numbers, legal row. Light.

## Less text (hard rule, also in BRAND.md "Less text")

- No mini headings: no eyebrow, kicker or label above a heading ("Next step", "Pricing", "Blog").
- A card or section is a heading, at most one short sentence, and its buttons. Cut subtitles that repeat the
  heading, captions that repeat a label, sentences that explain a button, duplicate "Learn more" links,
  back links above titles.
- Above a heading only a fact it can't carry: date, read time, blog category, step number.
- Never invent numbers, customer names or results.

## Still open (ask Gareth, don't decide)

- Logo strip ("Trusted by" Microsoft, Adaptovate, Gadali) vs the brand rule "no logo strip without a named
  customer's permission".
- BRAND.md "Web pages" still says 128px sections and black dark surfaces; this system says 256 and no dark
  surfaces. Update BRAND.md only with his yes.
- Whether White adopts the brand repo's Production values (#5CE1FF, weight 600, ink ring).
- Form field edge contrast (#E5E5E5 is below 3:1).
- Blog post cover that repeats the title (cut it?); support consent wording (legal sign-off).
