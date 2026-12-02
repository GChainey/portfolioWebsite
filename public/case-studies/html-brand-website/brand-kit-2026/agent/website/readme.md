# Website


The website's own design system: for anything that should look like the Enterprise AI website (Paper
mockups, prototypes, share pages, code on the site). It lives beside this file, in `website/`, and
the atomic kit carries a copy (`agent/website/`).

- **The target:** the White theme (Paper, 30 Nov 2026), `website/SYSTEM.md`: white, near-black text,
  no dark surfaces, 8pt spacing, Less text. Its tokens are `website/tokens.css` and `website/tokens.json`,
  made from it by `website/tokens.py`.
- **The live site** still runs V3 navy (`website/SKILL.md`) until the move is its own ticket.
- **The skill** is `eai-website-design` (`website/SKILL.md`). Run its check,
  `website/scripts/check-website-design.mjs`, before showing a design: 0 fail.
- **Open:** the marker colour. SYSTEM.md's is the old book cyan; this file's is Cyan `#5CE1FF`
  ("Colour"). Gareth decides; the tokens carry SYSTEM.md's until then.
