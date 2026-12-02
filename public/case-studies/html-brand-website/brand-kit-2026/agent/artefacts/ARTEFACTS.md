# Product UI in marketing (artefacts)

> **Draft: Gareth to approve.** Nothing here is decided until he says yes. Every rule is taken from
> something already decided and names its source; where two sources disagree it says so, and "Open"
> lists it. Nothing is invented.

Artefacts are the platform's own screens, simplified: what the home page shows, and what sits beside a
line in a marketing asset. Gareth (2026-11-30): "html artefacts is what we show on the homepage.
simplified UI of the marketing site. probably use /stageshow going forward. this would be helpful for
marketing both for website and marketing assets when we show our UI but in a simplified way."

Build them with the `stageshow` skill. `example.html` beside this file is one, built that way: the
builder, one beat (Publish, then Live), in the website's grey media frame.

Sources, short names used below:

- **BRAND.md**: `brand/guidelines/BRAND.md`.
- **SYSTEM.md**: `brand/guidelines/website/SYSTEM.md`, the website's target design system.
- **Stageshow**: the `stageshow` skill, its SKILL.md and `references/` (`craft.md`, `framing.md`, `motion.md`, `looks.md`).
- **Stage**: `brand/stage/README.md` and `brand/stage/production/` (the product UI made so far, and how its stills are captured).

## What to show and what to cut

| Rule | Source |
| --- | --- |
| The platform's real screens (the builder, an app's steps, its settings, sign-in, Published, Plan and Billing), recreated, not invented | Stage (`production/src/stills.html`: "recreated from the workspace's own screens") |
| One idea a picture: the screen that tells the line, cropped to where the story happens | Stageshow (SKILL.md, "The one idea"; `framing.md`); BRAND.md "Good and bad assets", one idea |
| Real words only on what the story is about, about 3 to 7 strings; quiet grey bars for the rest | Stageshow (`craft.md`, Restraint) |
| Big, simple and finished. No small, fiddly UI | BRAND.md "Illustration" and the rubric's craft line; Stageshow (`craft.md`, "Nothing outsized", "never 7px type") |
| Keep the product's character: its steps, its controls, its chrome. Simplify the words, not the context | Stageshow (SKILL.md; `craft.md`, "Simplification keeps the character") |
| No arrows or connectors between boxes, no diagrams | BRAND.md rubric, story line ("Arrows are bad.") |
| No stock AI marks: sparkles, purple, a letter in a coloured square | Stageshow (SKILL.md, faults; `craft.md`, Icons and logos) |

## The frame

| Rule | Source |
| --- | --- |
| On the website: a media frame, `#F5F5F5`, 16 radius, the product window inside | SYSTEM.md "Parts" (Media frame) |
| In a marketing asset (Production): the still in the product panel, Grey `#F7F7F7` on White, Lifted ink `#2B2B2B` on Black, a hairline ring, no grain; corners of short side ÷ 30, at least 10px | BRAND.md "Layouts" (Product + line), "Colour" Rules (Production) |
| The window runs off an edge or fills the frame; never whole and floating with air on four sides, never on a plate | Stageshow (`framing.md`, rules and "The page is the ground") |
| Product pictures are drawn product UI, never stock photos or illustrations | SYSTEM.md "Parts" (Media frame) |
| No Product + line on the LinkedIn banner: it goes out as type | BRAND.md "Tracks", Decided (Production) |

## Type and colour

| Rule | Source |
| --- | --- |
| The website's tokens (`website/tokens.css`): Inter, near-black `#0A0A0A` text, greys, one weight step for hierarchy | SYSTEM.md "Colour", "Type"; Stageshow (`looks.md`; `craft.md`, Type) |
| Inside an artefact, its own small scale: 12 to 15px text, 4px spacing allowed, small buttons 32 tall | SYSTEM.md "Type" ("artefacts have their own 12–15px scale"), "Spacing" |
| Sentence case; one family; mono only for code and identifiers | Stageshow (`craft.md`, Type); `website/SKILL.md` rule 2 |
| No cyan in the product: the marker belongs to the line, never inside a product shot | BRAND.md "Colour", Rules (Production) |
| A client keeps its own colour where the story is about that client; Enterprise AI's look stays quiet grey | Stage (README, "The looks": "The clients keep their own colours") |
| Future only: the Hand look's stills on paper; never in Production | BRAND.md "Tracks", "Layouts" |

## Words and numbers

| Rule | Source |
| --- | --- |
| No prices. Plan and Billing shows plan names and what each includes | BRAND.md "Tracks", Decided (Production): "No prices in product stills" |
| No invented numbers, customers, durations or results | BRAND.md "How we write" |
| Placeholders in [brackets]: a client's address, an event, a date | BRAND.md "How we write"; Stage (README, "Placeholders to know about") |
| Clients are invented and neutral, plain text wordmarks, no logos (Fernhill, Oakline, Northway), and never a real customer without written permission | Stage (README); BRAND.md "Messaging" (Customers and logos) |
| Names as BRAND.md has them: Enterprise AI, the plans Experiment, Pro, Team, Enterprise | BRAND.md "Names" |

## Still or animated

| Rule | Source |
| --- | --- |
| Marketing assets take a still. Production has no motion | BRAND.md "Tracks" (Production: Motion none), "Motion" |
| On the website a demo may move: one beat with a cause, three to five beats at most, a payoff that holds, a loop that ends where it began | Stageshow (SKILL.md, workflow 3 and 6; `motion.md`) |
| The cursor only where a person does something; no move you can't explain | Stageshow (SKILL.md, workflow 3) |
| Set the poster first: the frame that tells the story on its own. It is what reduced motion, a thumbnail and a still export show | Stageshow (SKILL.md, workflow 7) |
| Honour `prefers-reduced-motion`: show the poster | Stageshow (`kit/reduced-motion.ts`); the `emil-design-eng` skill |

## Sizes

| Where | Size | Source |
| --- | --- | --- |
| Website hero beside copy | about 720 × 340 | Stageshow (SKILL.md, workflow 1) |
| Website full-width hero | 900 to 1100 wide | Stageshow (SKILL.md, workflow 1) |
| Website card or bento tile | about 400 × 300 | Stageshow (SKILL.md, workflow 1) |
| Phone column | a compact design at 358 wide: a redesign, not a squeeze | Stageshow (`framing.md`, Small formats) |
| Marketing asset | the format's own size and its "line beside a picture" size | BRAND.md "Formats" |

## Export a still for the asset maker

| Step | Source |
| --- | --- |
| 1. Build the screen as HTML in the Current look: quiet greys, Inter, hairline rings, soft shadows, no cyan, no paper | Stage (`production/src/stills.html`) |
| 2. Capture it at 2x on a transparent ground with room round it for its ring and shadow (`node brand/stage/production/stills.mjs`, or `capture.mjs` for the Stageshow demos) | Stage (`production/stills.mjs`, `capture.mjs`) |
| 3. Add it to `SHOTS` in `brand/maker/maker.js`, tagged Production, and score it against the approved lines in `pairs.json` | Stage (`capture.mjs` header); BRAND.md "Layouts", Suggested pictures |
| 4. A still suggested for a line (4 or 5) joins the atomic kit's `assets/stills/` on the next export | BRAND.md "Layouts"; `export_atomic.py` |

## Open

For Gareth. Until he decides, follow the first option and say so when you hand the artefact over.

1. **Cyan in website demos.** The Stageshow demos in `brand/stage/` put the cyan marker on the active
   client and the Live pill; BRAND.md keeps cyan out of product shots. The stills already drop it.
2. **The marker colour,** where an artefact sits under a heading: BRAND.md's Cyan `#5CE1FF` or
   SYSTEM.md's (see "Website").
3. **Media frame grey.** SYSTEM.md `#F5F5F5` on the website; BRAND.md `#F7F7F7` in assets. Two greys, or one.
4. **Where the Stageshow source lives.** The demos in `brand/stage/` were built in `.context/stage-src/`,
   which isn't tracked; `example.html` is plain HTML. Which one new artefacts use.
5. **A skill.** Whether these rules become a skill of their own, or a section of `stageshow`.
