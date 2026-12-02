---
name: eai-website-design
description: The EAI marketing website's V3 design system as hard rules plus a lint check. Load it before designing or changing anything that will look like the Enterprise AI website — Paper mockups, prototypes, share/test pages, HTML captures, and code in the EAI-Website/com.enterpriseaigroup repo (components, blocks, CSS, footer, header, forms, buttons). Run its check before showing a design to Gareth and before every PR. Use it even when the request only says "design", "mock up", "make variations", "put it in Paper", "make a page I can share" or "make it look like our website". Also the reference for any website ticket: SYSTEM.md has the target design system (Paper, 30 Nov 2026) and the page templates to copy.
---

# EAI website design system (V3)

Gareth's rule (2026-11-29): designing is pointless if the output ignores the website's design system.
The source is `src/app/design-v3.css` in the website repo. Its header says it in one line:
**navy for type, buttons and marks; cyan only as the headline underline; buttons are navy pills;
secondary is a white pill with the ring.** These rules apply to Paper and prototypes exactly as to code.

**Target system (30 Nov 2026): read [`SYSTEM.md`](SYSTEM.md) first.** Gareth's chosen direction: the whole
site redrawn in Paper (white, black text, the cyan marker, no dark surfaces, 8pt spacing, less text), one
artboard per page template at https://app.paper.design/file/01M885BNGM6SV0TPZJXCG0PZ52/p-N-1. New design
work follows SYSTEM.md; code on the live site keeps the V3 values below until the move is its own ticket,
but the rules listed under "How to use it on a ticket" in SYSTEM.md apply now.

## Hard rules (the check fails on 1 and 2)

1. **Never use cyan as a fill.** No cyan button, field, chip, badge, checkbox tick, focus ring or panel.
   Cyan (#8EDFF9, `--v3-cyan`; brand #5CE1FF) exists only as the headline underline (`--v3-highlight`).
   A cyan button on a navy footer is the exact mistake that triggered this rule — it is not "on brand".
2. **No monospace except code and terminals.** Section headings, footer column titles, labels, kickers
   and eyebrows use Inter Tight (headings) or Inter (labels, body). The existing mono footer titles and
   `.v3-kicker` are legacy: don't copy them, and remove them when you touch that area.
3. **Controls are solid.** Inputs, selects and buttons are white (#ffffff — use `bg-[#ffffff]`, plain
   `bg-white` gets repainted) or navy. Never transparent or underline-only fields.
4. **No text bloat.** Gareth's rule (2026-11-29): be extremely critical of every line of text. Before
   adding any text, ask whether the reader loses anything if it's gone. If not, cut it.
   - **No mini headings.** No eyebrow, kicker, overline or label above a heading ("Next step",
     "Pricing", "How it works", "Step 1", "Case study"). The heading does that job. His example: a
     call-to-action card with "Next step" over "Turn this into a real workflow" is wrong; the same
     card without "Next step" is right.
   - One heading plus at most one short line of body per card or section. No subheadings repeating
     the heading, no captions repeating a label, no "Learn more" next to a button that already says it.
   - Buttons carry the action; don't add a sentence explaining the button.
   - Exception: a label that carries real data the heading can't (a date, read time, category tag
     on a blog card, a step number in a numbered list). Category tags on blog cards and post headers
     can stay. Never a label that names the section.

## Look at the live site first (this is what got designs to match)

Before designing, open the live page the design will sit on (www.enterpriseaigroup.com) and measure it
with Playwright (`getComputedStyle` on `.v3-card`, `.v3-panel`, `.v3-highlight` and the headings), then
copy those values. Don't design from memory or from a screenshot of a page. Measured 2026-11-29:

| Part | Live values |
|---|---|
| Card (`.v3-card`) | white, `border-radius: 16px`, **no border**, `box-shadow: 0 0 0 1px rgb(13 56 87 / .06), 0 2px 8px rgb(13 56 87 / .05)` (`--v3-lift`), padding 24px (32px for a wide card) |
| Panel (`.v3-panel`, closing call to action) | white, `border-radius: 24px`, `--v3-float` shadow, padding 64px |
| Section heading (h2) | Inter Tight 700, 48px / 50px, −1.2px, navy, **left-aligned** |
| Card heading (h3) | Inter Tight 700, 20px / 25px, −0.5px, navy |
| Card body | Inter 14.5px / 22.5px, #3C5468; article body 16px / 28px |
| Highlight | every V3 heading underlines its key phrase (the last sentence if there are two, otherwise the last few words: "deliver **the work**", "**a plan**") with `--v3-highlight`: a cyan band from 66% to 88% of the line |

- **Left-aligned.** V3 headings, cards and forms are left-aligned. Don't centre a heading or a card's
  contents (some legacy blocks, like the blog's call-to-action card, still are; don't copy them).
- **Every heading gets its highlight.** In code that's the heading's `highlight` field / `.v3-highlight`.
  In Paper, text spans can't take a background, so put the phrase in its own frame with
  `background-image: linear-gradient(transparent 66%, #8EDFF9 66%, #8EDFF9 88%, transparent 88%)`
  inside a baseline-aligned row, with a gap of about 0.26em for the space.
- **Cards are rings, not outlines.** A 1px #DDE5EC border plus radius is the legacy look and reads heavier
  and rounder than the live cards.

## The palette and parts

| Token | Value | Use |
|---|---|---|
| navy | #0D3857 (hover #0F4368) | headings, body emphasis, primary buttons, marks, focus ring |
| text | #3C5468 | body copy |
| muted | #6B7F90 | secondary copy, placeholders |
| line | #DDE5EC | rules and dividers; field border #C9D5DF. **Not** card borders (cards use the ring shadow) |
| ground | #F3F7FA | page background; panels are pure white |
| cyan | #8EDFF9 | **headline underline only** |

| Part | Light background | Navy background (footer, dark panel) |
|---|---|---|
| Primary button | navy pill, white text, 600 weight | white pill, navy text |
| Secondary button | white pill with the ring (`--v3-chip`), navy text | white outline pill or white text link |
| Field + button | white pill field, navy button (can sit inside the pill) | same white pill field, **navy button inside it** |
| Checkbox | white box, navy tick (`accent-color: #0D3857`) | white box, navy tick |
| Headings | Inter Tight 700, navy, sentence case | Inter Tight 700, white |
| Labels / column titles | Inter 600, 13–14px | Inter 600, white at 72% |

Press feedback `scale(0.97)`; hover changes colour only. Pills are `border-radius: 999px`.

## The check

Fails: cyan fill, monospace outside code. Warns: transparent controls, a card drawn with a 1px #DDE5EC
border instead of the ring shadow, a centred heading, and an eyebrow/kicker class or a short label
written just above a heading (text bloat).

The check can't judge wording. Before showing a design, also read every text layer and cut anything
that fails rule 4. In Paper, `find_nodes` for small text directly above an Inter Tight heading.


Run it before showing any design and before any PR. It must report **0 fail**.

```bash
# code: lines added on this branch (run from the website repo root)
node ~/.claude/skills/eai-website-design/scripts/check-website-design.mjs            # or --base <ref>
# Paper build scripts, prototype HTML/CSS, share pages
node ~/.claude/skills/eai-website-design/scripts/check-website-design.mjs --files <file> [...]
```

- When designing in Paper through scripts, keep the HTML in a file and lint that file before writing it.
  When writing HTML by hand to Paper, apply the same rules and screenshot-check for cyan and mono.
- A line that genuinely needs an exception (code sample, terminal) carries `design-lint-ignore` and
  the PR or message says why.
- Report the result as `Website design check: <n> fail, <n> warn` in the PR body next to the
  Payload compliance section, and say it when handing a design to Gareth.
