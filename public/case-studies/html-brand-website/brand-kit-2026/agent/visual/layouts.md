# Layouts


**Track:** by rule. Production: Corners, One huge line and Product + line, no drawing. Future: all four.

## Rules (Shared)

- Every asset is one line, the lock-up, and at most one picture (Production: a product shot, never a
  drawing). Nothing else.
- **Margin:** short side ÷ 16. Instagram story: 256px clear top and bottom.
- **Room to breathe:** the line keeps at least short side ÷ 32 (half the margin) clear of the lock-up,
  the picture and its own other half (Gareth, 2026-11-30: "There needs to be a clearer gap between the
  text and the icon.").
- **Pictures are the marketer's choice:** any approved picture, or none, on any line. The match table
  only suggests (Layouts, "Suggested pictures"); the rubric's story line still judges whether the
  picture tells the line.
- **Product shots:** never blurry, soft or low quality, and never a rounded card on a white ground
  with nothing to sit in (Gareth, 2026-11-30, from `cal:b05` and `cal:j10`).
- **Empty space:** the marketer's call, not an automatic fail. A lot of space can work when the
  message is strong (Gareth, 2026-11-30); a line or drawing too small for the format still scores low.
- **Fallback:** when a layout can't work in a format (Corners on a one-sentence line, a drawing on
  the email header, a line that would drop below the format's smallest size), use One huge line.

| Layout | Id | Rules | Track |
| --- | --- | --- | --- |
| Corners | `corners` | A two-sentence line in two halves, one size: first half top-left, second bottom-right, sharing no row or column. Each half at most half the width. Size up to short side ÷ 8 (banner: short side ÷ 4.5) | Shared |
| One huge line | `huge` | The whole line as one block, as wide as the margins allow, hanging from the top. Size up to half the short side (banner: half the height) | Shared |
| Drawing + line | `drawing` | The line beside the drawing (landscape, banner, square) or above it (portrait). The line is capped at the format's size beside a picture. The drawing fills its space up to short side ÷ 480 of its drawn size (at least 1.05), so the pen keeps its weight. Lines that leave the drawing run to the edge of the asset and fade before the words and the lock-up | Future |
| Product + line | `product` | A Stageshow still in a nested panel, corners of short side ÷ 30 (at least 10px); or the bare screen in a phone, browser or laptop frame. Tall pictures rise out of the panel's bottom edge. Future: the Hand look's stills, the panel paper on White and Ink, stone on Paper, with a fine grain. Production: its own stills (the Current look), the panel Grey `#F7F7F7` on White and Lifted ink `#2B2B2B` on Black, no grain, a hairline ring; never on the LinkedIn banner (it goes out as type) | Shared |

## Suggested pictures (Shared)

Which pictures tell each approved line's story, per track: suggestions, not a rule. Gareth
(2026-11-30, the Decisions page): "I don't think we need to have a choice of certain messages that must
have a certain visual. It's basically that anyone could choose to have an illustration or a product
shot. It doesn't need to be a rule that we have." The machine half is
`pairs.json` (brand.json `pairs`); `check.py` keeps this table, the "What we say"
columns and the file in step, and checks every picture exists on its track.

- **Score:** the rubric's story line, "The picture tells the line's story", 1 to 5, its anchors as
  written (Production: its Production part). Every picture a line could take was looked at and scored
  (the audit: `brand/maker/MATCHING.md`).
- **Half the line can score 4** (decided, Gareth 2026-11-23): a picture that tells half the line's
  story clearly (the build but not the many, the sending but not the arriving) can score 4; 5 is for
  one that tells all of it.
- **Suggested:** a picture scoring 4 or 5 (`matched` in `pairs.json`). Each has a one-phrase reason
  (key handed over = a login).
- **State:** every line has one per track: `matched` (at least one suggested picture) or `none`. A
  line with none has a request for the picture it needs; until one comes, the marketer picks any
  picture, or none.
- **What uses it:** the asset maker's Generate, Generate 6 and a line's default picture prefer the
  suggested pictures; with none on the track they take the best of the rest (3 or more), or the line
  alone. The marketer can pick any approved picture, or none, on any line, with no warning: the maker
  shows each picture's score as a hint, and offers a new one: Generate a drawing (Future) or Request a
  still (Production).
- **The story still counts:** whatever the marketer picks, the rubric's story line judges whether the
  picture tells the line. A drawing that doesn't is a fail (p-1ec8c0); the table only saves the
  looking.
- **A line of your own** isn't in the table. When it says the same as an approved line, it takes that
  line's row. Otherwise Claude scores the track's pictures on the same story line (with a key on the
  server), or the maker ranks them by shared words and never calls that a match.
- **The grader agrees:** `grade.py` tells the judge the table's score for an approved line's picture.
- **A new drawing generated in the maker** is pending Gareth's review: usable in Future, never in
  Production, never in this table, and the hard check `picture.okay` fails it (it isn't from the Hand
  library yet) until he marks it okay in the ink library.
- **Generated drawings join this table only by hand** (decided, Gareth 2026-11-23): once he has okayed
  one in the ink library, a person or an agent scores it here like any drawing, with his yes. Nothing
  adds one automatically.
- Changes with Gareth's yes, like any rule.

| # | Track | State | Suggested (score: why), or the picture it needs | Lower scores (a hint) |
| --- | --- | --- | --- | --- |
| 1 | Future | matched | `laptop-phones` 4: built once on the laptop, the same app on every client's phone; `cookie-cutter` 4: one cutter, every cookie the same; `stamp-prints` 4: cut once, a print for each; `window-stack` 4: one window, then its identical copies; `copies` 4: the same app window, stacked; `mould` 4: one mould, every casting the same | still `builder-oakline` 3; `key-copies` 3; `cutter-sheet` 2 |
| 1 | Production | matched | still `prod-apps` 5: one app in three clients' colours | still `prod-app-oakline` 3; still `prod-builder` 2 |
| 2 | Future | matched | `stamp-prints` 5: the stamp made once, a print for each sale; `key-copies` 4: the original key, cut again for each client; `mould` 4: one mould, the castings keep coming; `cookie-cutter` 4: one cutter, as many as you sell | `cutter-sheet` 3; `rubber-stamp` 3 |
| 2 | Production | matched | still `prod-apps` 5: the same app sold to three clients | still `prod-app-fernhill` 3 |
| 3 | Future | matched | `parcel-label` 4: packed, labelled with the client's name, sent; still `live` 4: published at the client's own address: hosting done for you; `coffee` 4: built; have a coffee, the rest is handled | `parcel` 3; still `share` 3; `box` 3; `gift-ribbon` 2 |
| 3 | Production | matched | still `prod-ready` 5: sign-in, hosting, branding and billing, all on: everything after the build; still `prod-live` 4: published at the client's own address: hosting done for you | still `prod-plan` 3; still `prod-share` 3; still `prod-signin` 3 |
| 4 | Future | matched | `door-key` 5: a key left in their door: a login to what you built; still `signin` 5: the client's own sign-in, in their colours; `key` 4: a key on a cord, handed over: access given; `keyring` 4: a key for each client: a login each; `padlock-open` 4: their key turns the lock; `padlock-keys` 4: one lock, a key for each of them; still `login` 4: the app and its sign-in, in a browser and a phone | `tag` 3; `login` 3 |
| 4 | Production | matched | still `prod-signin` 5: the client's own sign-in, in their colours, on a phone | still `prod-app-oakline` 3 |
| 5 | Future | matched | `blocks-stack` 4: the same block, stacked again and again: parts you never make twice; `stamp-prints` 4: cut the stamp once, print for ever | `rubber-stamp` 3; `photocopier` 3; `mould` 2; `crank-copier` 2 |
| 5 | Production | matched | still `prod-ready` 4: sign-in, hosting, branding and billing already on: the parts every app needs | still `prod-apps` 3; still `prod-builder` 2; still `prod-live` 2 |
| 6 | Future | matched | `laptop-plane` 4: folded from the laptop's screen and flying off: off your laptop; `doormat-parcel` 4: the parcel waiting at their door: arrived, theirs; `letterbox` 4: through their door: delivered to the client; still `app-oakline` 4: the client's app on a phone: in their hands; still `signin` 4: the client's sign-in on a phone: in their hands; `paper-plane` 4: folded and sent off: off your laptop (Gareth passed it on line 6 twice: cal:g04, cal:h10) | `bridge` 3; still `login` 3; `plane-landed` 2; `window-stack` 2 |
| 6 | Production | matched | still `prod-signin` 4: the client's sign-in on a phone: in their hands | still `prod-app-northway` 3; still `prod-share` 3 |
| 7 | Future | none | A Hand drawing that tells "Free to build": building costs nothing, paying starts only when it goes live. Gareth failed every "goes live" drawing on this line (plug, open sign, switch): "there isn't a correlation between the two, so it's random." Until one tells it, nothing is suggested: the marketer picks any picture, or none. | still `live` 3; `toggle` 3; `open-sign` 2; `switch` 2; `plug-socket` 2 |
| 7 | Production | matched | still `prod-plan` 4: Experiment, free, the current plan; a paid plan beside it for later; still `prod-live` 4: Published: the moment it goes live, when paying starts | still `prod-builder` 3 |
| 8 | Future | matched | `lantern` 4: carried out, still lit: leave with it live; `plug-socket` 4: your plug, into the socket: it's live; still `live` 4: Published at a live address: leave with it live; `lighthouse` 4: lit and seen: leave with it live (Gareth passed it on line 8: cal:g05) | `plug` 3; `flag` 3; still `builder-oakline` 3 |
| 8 | Production | matched | still `prod-live` 4: Published at a live address: leave with it live | still `prod-builder` 3 |
| 9 | Future | matched | `tangle` 5: a tangle that comes out as one straight line; `scribble-list` 5: a scribble whose line becomes a three-step list; `tangle-down` 4: a tangle that drops out straight; `knot-three` 4: tight, loose, straight; `tangles-shrinking` 4: each knot smaller than the last; `scrawl` 4: loops that calm into a line; `yarn` 4: pull one end and it runs straight; `pile-stack` 4: loose sheets, squared up |  |
| 9 | Production | matched | still `prod-steps` 4: four plain steps, two done: the simple process (the mess is the line's) | still `prod-app-oakline` 3; still `prod-app-fernhill` 3; still `prod-builder` 2 |

## Files

The 6 suggested product stills (Production) are in `assets/stills/`, with the lines they tell in `assets/index.md`.
