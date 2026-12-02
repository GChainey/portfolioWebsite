# Enterprise AI atomic brand system


BRAND.md is the brand's one source, for people and for agents. This folder is SharePoint's copy of
it, cut into the files marketing already knows. Two tracks: **Production** (use now, the default:
white or black, Inter Tight, the cyan marker, the Current wordmark) and **Future** (exploration, not
for public use yet). Every section says which.

- Australian English. Names exactly as `agent/verbal/concepts.md` has them.
- Only the approved lines go on assets (`agent/verbal/messaging.md`, "What we say").
- Open items stay open (`agent/verbal/open.md`). Don't fill them in.
- People: start with `human/BRAND.md`. Agents: paste `human/BRAND.md` whole, or the group you need
  below, with its prompt.
- The brand hub renders this kit for people and agents: `brand/guidelines/index.html` in the prototypes repo.

The files, in four groups. `readme.md` (this file) and `SOURCES.md` describe the kit itself.

## Website tokens and rules

Design or build anything that should look like the Enterprise AI website.

**Skill:** `eai-website-design`: its SKILL.md is `agent/website/SKILL.md`. Copy `agent/website/` to `~/.claude/skills/eai-website-design/` and Claude Code loads it in every workspace.

| File | From | Versus the old kit |
| --- | --- | --- |
| `agent/page_structure.md` | "Web pages" | same name |
| `agent/paper_shells.md` | "Web pages" > "Paper shells (Shared)" | same name |
| `agent/website/SKILL.md` | `brand/guidelines/website/SKILL.md`, copied: the `eai-website-design` skill: the hard rules, and the values the live site runs (V3) | new |
| `agent/website/SYSTEM.md` | `brand/guidelines/website/SYSTEM.md`, copied: the target design system, the White theme (Paper, 30 Nov 2026) | new |
| `agent/website/readme.md` | "Web pages" > "Website (Shared)" | new |
| `agent/website/scripts/check-website-design.mjs` | `brand/guidelines/website/scripts/check-website-design.mjs`, copied: the check: 0 fail before you show a design | new |
| `agent/website/tokens.css` | `brand/guidelines/website/tokens.css`, copied: SYSTEM.md's tokens as CSS custom properties | new |
| `agent/website/tokens.json` | `brand/guidelines/website/tokens.json`, copied: the same tokens for tools | new |

**Prompt for your agent:**

```text
You're working on Enterprise AI's website tokens and rules. Fetch these files and follow them; they win over
anything you remember:

- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/agent/website/SYSTEM.md
- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/agent/website/tokens.css
- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/agent/website/SKILL.md
- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/agent/page_structure.md

New design work follows SYSTEM.md and tokens.css; code on the live site keeps the V3 values in SKILL.md until the move is its own ticket. Run check-website-design.mjs before you show anything: 0 fail.
If a rule seems wrong for the job, say so and ask; don't quietly break it.
```

## Marketing assets

Make or check a marketing asset: a post, banner, poster, email or deck.

**Skill:** `eai-brand`, global: Claude Code loads it in every workspace and it reads the current BRAND.md first. For decks, `brand-deck` (the prototypes repo, `.agents/skills/brand-deck/`).

| File | From | Versus the old kit |
| --- | --- | --- |
| `agent/rubric.md` | "Good and bad assets (the rubric)" | new |
| `agent/verbal/audience.md` | "Audience" | same name |
| `agent/verbal/concepts.md` | "Names" | same name |
| `agent/verbal/differentiation.md` | "Differentiation" | same name |
| `agent/verbal/messaging.md` | "What we say", "Messaging" | same name |
| `agent/verbal/open.md` | "Open (messaging)" | new |
| `agent/verbal/positioning.md` | "Who we are", "Positioning" | same name |
| `agent/verbal/voice.md` | "Voice", "How we write" | same name |
| `agent/visual/assets/logo/` (12 files) | "Logo"; `brand/decks/graphics/` | new (the old kit's `assets/` was empty) |
| `agent/visual/colors_and_type.css` | brand.json "colour", "type" | same name |
| `agent/visual/colour.md` | "Colour" | new |
| `agent/visual/decks.md` | "Decks" | new |
| `agent/visual/formats.md` | "Formats" | new |
| `agent/visual/layouts.md` | "Layouts" | new |
| `agent/visual/logo.md` | "Logo" | new |
| `agent/visual/tracks.md` | "Tracks" | new |
| `agent/visual/type.md` | "Type" | new |
| `human/BRAND.md` | all of it | new |
| `human/README.md` | this export | same name |
| `human/examples/web-no-mini-heading.png` | this export | new |
| `magic_trick.md` | "Open (messaging)" > "Slots nobody has filled (Shared)" | same name |
| `replaced.md` | "Replaced" | new |

**Prompt for your agent:**

```text
You're working on Enterprise AI's marketing assets. Fetch these files and follow them; they win over
anything you remember:

- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/human/BRAND.md
- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/agent/rubric.md

Make Production unless told otherwise. Only approved lines go on an asset, word for word. Before you hand it over, judge it against the rubric and say which track it is on.
If a rule seems wrong for the job, say so and ask; don't quietly break it.
```

## Illustrations

Pick, place or draw a picture for a line: the Hand drawings (Future: exploration, not for public use yet) and the product stills (Production).

**Skill:** `hand-ink` (the prototypes repo, `.agents/skills/hand-ink/`), for drawing, varying and animating Hand drawings.

| File | From | Versus the old kit |
| --- | --- | --- |
| `agent/visual/assets/illustrations/` (120 files) | "Illustration", "Suggested pictures"; `brand/decks/graphics/` | new (the old kit's `assets/` was empty) |
| `agent/visual/assets/index.json` | "Logo", "Illustration", "Suggested pictures" | new |
| `agent/visual/assets/index.md` | "Logo", "Illustration", "Suggested pictures" | same name, now filled |
| `agent/visual/assets/stills/` (6 files) | "Suggested pictures"; `brand/decks/graphics/` | new (the old kit's `assets/` was empty) |
| `agent/visual/illustration.md` | "Illustration" | new |
| `agent/visual/motion.md` | "Motion" | new |

**Prompt for your agent:**

```text
You're working on Enterprise AI's illustrations. Fetch these files and follow them; they win over
anything you remember:

- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/agent/visual/illustration.md
- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/agent/visual/assets/index.json
- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/agent/visual/layouts.md

Hand drawings are the Future track: exploration, not for public use yet. Production has no drawings; its pictures are the product stills. The suggested pictures for each line are suggestions: the choice is the marketer's. Use a picture with a line it tells, never on its own.
If a rule seems wrong for the job, say so and ask; don't quietly break it.
```

## HTML artefacts

Simplified product UI, the platform's own screens drawn small and simple, for the website and for marketing assets.

**Skill:** `stageshow`, global (Gareth's machine, `~/.claude/skills/stageshow/`): faux product UI as a still or an animated demo.

| File | From | Versus the old kit |
| --- | --- | --- |
| `agent/artefacts/ARTEFACTS.md` | `brand/guidelines/artefacts/ARTEFACTS.md`, copied: how to make simplified product UI, each rule with its source (draft: Gareth to approve) | new |
| `agent/artefacts/example.html` | `brand/guidelines/artefacts/example.html`, copied: an artefact built the Stageshow way: the builder, one beat | new |
| `agent/artefacts/readme.md` | "Product UI in marketing (artefacts)" | new |

**Prompt for your agent:**

```text
You're working on Enterprise AI's HTML artefacts. Fetch these files and follow them; they win over
anything you remember:

- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/agent/artefacts/ARTEFACTS.md
- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/agent/artefacts/example.html
- https://raw.githubusercontent.com/EAI-Website/prototypes/main/brand/guidelines/atomic/agent/website/tokens.css

Start from example.html. The rules are a draft: if one doesn't fit the job, say so rather than quietly breaking it.
If a rule seems wrong for the job, say so and ask; don't quietly break it.
```

## Removed from the old kit

Delete these from SharePoint when you upload.

| File | Why |
| --- | --- |
| `agent/visual/shaders.md` | the Warp shader is replaced (replaced.md) |
| `agent/visual/shaders/README.md` | the Warp shader is replaced |
| `agent/visual/shaders/marketing_warp.jsx` | the Warp shader is replaced |
| `human/Gareth_refinements.md` | retired: what still holds is in BRAND.md (replaced.md) |
| `human/Configurator_by_EAI_Brand_Book_v3.pdf` | replaced by human/BRAND.md; the Configurator name and mark are retired |
| `agent/visual/{components,fonts,motion,tokens,artifacts}/` | empty folders, dropped |
