# Good and bad assets (the rubric)


How any finished asset is judged before it goes out, whoever made it: a person in the asset maker, an
agent, a generator in the brand feed. It checks the rules above and adds none of its own. Two halves:

- **Hard checks:** pass or fail, no judgment; a few only warn. Code (`grade.js`) measures the asset as
  it is on the page; the numbers come from the sections above.
- **Judgment lines:** scored 1 to 5 by looking at the picture, against written anchors, each tied to
  something Gareth said. The grader asks Claude (`grade.py`); an agent judging its own work scores
  them the same way, before it hands anything over.

The machine half is `rubric` in `brand.json`. This section changes only the way "How this changes"
says.

**Track:** by check. An asset is judged on its own track: the asset says which (the maker writes
`made.track`); one that doesn't is Future. Each hard check lists the tracks it runs on; Production
adds three of its own. A judgment line with an "In Production" part is scored against those anchors
in Production; Future uses the line's own.

## The gate

- **Pass:** Every hard check passes and every judgment line scores 4 or 5.
- **Fail:** Any hard check fails, or any judgment line scores 1 or 2.
- **Needs a look:** Everything else: a judgment line at 3, or judgment lines unscored (no key, no server, Claude didn't answer).
- **Warnings:** A warning never fails an asset and never holds it back; it is shown so a person can look.

A fail or a needs-a-look goes to Gareth. Never pass an asset you couldn't score.

## Hard checks

An approved line (word for word, case and punctuation included) passes the copy checks it was
approved under; a line of your own has to keep each rule. Measured on the asset as it is, not as it
was meant to be.

"If it breaks" says what a break does: **Fail** fails the asset; **Warning** is shown, in plain words,
and the asset can still pass (`"severity": "warn"` in `brand.json`). The warnings are the rules Gareth
passed assets for breaking (calibration, 2026-11-23): the logo's size and place, the margin, YouTube's
timestamp and a caption; and a drawing small for its space, which starts as a warning (2026-11-30). The copy checks on the words themselves stay Fail.

| Id | Check | Tracks | Breaks when | If it breaks |
| --- | --- | --- | --- | --- |
| `copy.length` | One line, two short sentences at most | Shared | Three or more sentences; a sentence over eight words in a line that isn't approved | Fail |
| `copy.density` | Not too dense | Shared | A line that isn't approved: more than eight words in all, or set in more than three rows (every block's rows added up). The approved lines are exempt | Fail (more than three rows off a square format: Warning) |
| `copy.case` | Sentence case | Shared | A sentence starts in lower case; Title Case; a word in capitals | Fail |
| `copy.punctuation` | No exclamation marks, emoji, hashtags or links | Shared | `!`, emoji, `#tag`, `@mention`, a URL | Fail |
| `copy.claims` | No invented numbers, durations or names | Shared | A digit, `%`, a count ("three clients"), a duration ("in minutes"), a capitalised name mid-sentence | Fail |
| `copy.hype` | No hype words | Shared | Any word in `copy.hype` (seamless, game-changing, just, ...) | Fail |
| `copy.name` | "Enterprise AI" written right | Shared | "EnterpriseAI", "Enterprise Ai", "enterprise AI" | Fail |
| `copy.extra` | No extra copy | Shared | Any word that isn't the line, the lock-up's name or a word set inside a drawing | Warning |
| `colour.palette` | The mode's colours, in their roles | Shared | A ground that isn't one of the track's modes (Production: White or Black; Future: White, Paper or Ink); type, mark or drawing not in the mode's type colour; a panel not in its panel colour on the track (Production: Grey on White, Lifted ink on Black); any other colour (cyan is `colour.marker`'s) | Fail |
| `colour.marker` | The cyan marker, on the landing phrase only | Shared | Future: any cyan. Production: more than one marked phrase; a marked phrase that isn't the approved line's landing phrase (or any marker on a line of your own); a cyan band not behind the line; on Black, the marked words not white | Fail |
| `logo.lockup` | The right logo, once | Shared | No lock-up or two; not the hand-drawn mark (or the wrong weight for its size); the name not "Enterprise AI" in IBM Plex Mono 500; Current not the wordmark file | Fail |
| `logo.size` | Logo at the format's size | Shared | Mark not 48 / 32 / 24px for the format, or under 24px; name not mark ÷ 1.55; Current wordmark not mark ÷ 2 | Warning |
| `logo.place` | Logo in its place | Shared | Not bottom-left on the margin (LinkedIn banner: right, on the margin) | Warning |
| `logo.clear` | Logo clear space | Shared | Words or the drawn object inside the lock-up's box (Current: its height all round) | Fail |
| `layout.margins` | Inside the margins | Shared | The line or the lock-up past the short side ÷ 16 margin (story: 256px top and bottom) | Warning |
| `layout.overlap` | Nothing overlaps or is cut off | Shared | Blocks of the line overlap; the line runs into the picture; words, lock-up or drawn object run off the asset | Fail |
| `layout.gap` | The line has room to breathe | Shared | The line closer than short side ÷ 32 (half the margin) to the lock-up, the picture or its own other half. Closer than that to the asset's edge is a warning only | Fail (the edge: Warning) |
| `format.zones` | Clear of what the platform covers | Shared | Words or the lock-up under Instagram's bars or LinkedIn's profile photo. Under YouTube's timestamp, or outside a crop (X's 2:1, LinkedIn's phone area), is a warning only | Fail (the timestamp and the crops: Warning) |
| `type.size` | Line at least the format's smallest size | Shared | Any part of the line under the format's smallest line, or not in whole pixels | Fail |
| `type.face` | Inter Tight 600 | Shared | The line in another face or weight | Fail |
| `production.logo` | The current wordmark | Production | Lock-up B (the hand-drawn mark) or anything but the wordmark file | Fail |
| `production.ink` | No drawing, no hand-drawn mark | Production | A Hand drawing, or the hand-drawn mark anywhere on the asset | Fail |
| `production.layout` | A Production layout | Production | A drawing (Drawing + line), a product shot that isn't one of Production's stills (the Hand look's), or the line in more than two blocks | Fail |
| `picture.one` | One picture at most, where the format takes one | Shared | Two pictures; a drawing on the email header; a product shot on the LinkedIn banner in Production | Fail |
| `picture.size` | Drawing big enough for its space | Future | The drawing's longer reach fills less than half the space the layout gives it | Warning |
| `picture.okay` | Drawing from the library, not marked not okay | Future | A drawing Gareth marked not okay in the ink library, or one that isn't in it | Fail |

## Judgment lines

Score each line 1 to 5. The anchors for 5, 3 and 1 are below; 4 and 2 sit between them. Judge what
you see in the picture, not what the hard checks already cover.

### One idea, not noisy (`one-idea`)

Is there one thing to look at? Count what the eye has to read: the line, the picture, the lock-up. Anything more is noise.

- **5:** One line, one picture or none, the lock-up. You get it in a glance and the empty space is part of it.
- **3:** One idea, but something competes: a busy drawing against a long line, or a line broken into so many rows it reads as a paragraph.
- **1:** Several things shout at once: two pictures, captions, labels, a diagram. The idea is lost.
- **Gareth:** "Too noisy." (li-post, round 1). "There is copy under the images which adds too much bloat. Less is more." (round 1 pieces). "too hard to read what that is." (cal:b02, accepted as p-e5b8e2 on 2026-11-30)

### Balance (`balance`)

Does the weight sit evenly across the whole asset, or is it shoved to one side?

- **5:** Line and picture balance each other across the whole asset; the empty space looks chosen; platform zones are kept clear without pushing everything over.
- **3:** Holds together but leans: a heavy empty corner, a drawing slightly off its space, the line and picture not quite answering each other.
- **1:** Shoved to one side or dumped in a corner, with a large dead area for no reason.
- **Gareth:** "Why is it off-centre?" (li-banner, round 1). "Sometimes it's effective, especially if the message is strong. I'm happy to let the marketer decide if it's okay." (empty space, the Decisions page, 2026-11-30 (p-306935 declined))
- **Empty space** is the marketer's call, not an automatic fail: score it low only when it looks
  left over (the line or the drawing too small for the format), not because it is there.

### The picture tells the line's story (`story`)

Could you guess the line from the picture? Does the drawing show the idea through composition, scale or repetition, rather than explain it?

- **5:** The picture says the line without words (one sheet cut into many shapes for "Build once. Sell to many."), or there is no picture and the line carries it alone.
- **3:** On theme but loose: the drawing tells a neighbouring story (going live for a line about logins), or only makes sense with the line beside it.
- **1:** Unrelated, or explains with a diagram: a picture that fights the line, arrows between boxes, a generic UI card that could be anyone's. A drawing that looks good but has no clear connection to what the line says is a 1 too: the drawing must visibly show the message.
- **Gareth:** "Arrows are bad." (li-post, round 1). "Looks too generic." (poster, round 1). "The illustration looks good but doesn't make any sense related to the message." (cal:b01, accepted as p-1ec8c0 on 2026-11-30)

**In Production:** Production has no drawing, at most a product shot: does the line carry the idea, and does the way it's set (and the shot, where there is one) land it?

- **5:** The line says it and the setting lands it: the answer arrives in its own corner, one huge line holds one thought, or the product shot shows what the line says (one app in three clients' colours for "Sell to many.").
- **3:** The line is right but the setting doesn't land it: the split in the wrong place, the answer buried mid-row, the weight on the wrong phrase.
- **1:** The words don't carry it, or something stands in for a picture: an icon, a stock image, a generic UI card that could be anyone's, a diagram.
- **Gareth:** "Looks too generic." (poster, round 1). "We're going to need a production version, which is our current logo and probably no assets" (the two tracks, 2026-11-23). "So we can use product ones in the production." (product shots in Production, 2026-11-23)

### Craft (`craft`)

Does it look finished? Look for cramped or clipped elements, awkward breaks, type that doesn't sit well, a drawing too small to hold its line.

- **5:** Finished: the line breaks where you'd pause, nothing is cramped, clipped or crowded, the pen keeps its weight, spacing is even and generous; any UI is big, simple and finished.
- **3:** Fine at a glance but one thing is off: an awkward break or a lonely last word, the line tight against the picture, a drawing too small for its space.
- **1:** Looks cheap: elements cut off, cramped type, small fiddly UI, lines that look ruled.
- **Gareth:** "Too low quality." (speaker-card, round 1). "The client sign-in card looks too bad." (li-banner, round 1). "much higher craft" (round 1 overall). "it should break only between phrases, but you can wrap on it." (line breaks, the Decisions page, 2026-11-30 (p-aeeed8)). "the image is too blurry." (cal:j10, accepted as p-5184fa on 2026-11-30)

**In Production:** Does it look finished? With words, the wordmark and at most a product shot, the type is the craft: the break, the size, the space around it, where the marker sits.

- **5:** Finished: the line breaks where you'd pause, it is set big and tight, the marker sits under the landing phrase like a pen stroke, nothing is cramped or clipped, any UI is big and simple, the empty space is even and generous.
- **3:** Fine at a glance but one thing is off: an awkward break or a lonely last word, a corner half crowding the wordmark, a line timid for its space.
- **1:** Looks cheap: elements cut off, cramped type, a line squeezed into a corner, sizes that don't match.
- **Gareth:** "Too low quality." (speaker-card, round 1). "much higher craft" (round 1 overall)

### Feels like the brand (`brand`)

With the logo covered, is it still ours? Ink on paper, the hand-drawn line beside machine type, solid and high in contrast.

- **5:** Unmistakably ours: ink on paper, a human line beside machine type, solid and contrasty; something you'd only see from us.
- **3:** On palette and tidy, but could be anyone's: the template look, or the drawing and the type don't talk to each other.
- **1:** Off brand: generic SaaS (a headline and a UI card), soft and low in contrast, corporate, or cute in the wrong way.
- **Gareth:** "It's human fusing with computer." (why Hand works). "Enterprise AI is solid, and the style adds the human element." (why Hand works). "Needs a more contrasty colour palette" (round 1 overall)

**In Production:** With the logo covered, is it still ours? Calm and copy-led: the words are the thing, in big confident type, neutral like Vercel, high in contrast. Not paper and ink.

- **5:** Unmistakably the brand as it is: white or black, big tight type doing the work, the one cyan marker on the landing phrase, high contrast, calm; nothing hand-drawn, no paper.
- **3:** Neutral and tidy, but flat or forgettable: type too small or too polite to carry it, or a warm paper feel creeping in.
- **1:** Off brand: a hand-drawn mark, a drawing or a paper ground (that's Future), a generic SaaS headline beside a UI card, soft low-contrast colour, decoration.
- **Gareth:** "We're going to need a production version, which is our current logo and probably no assets" (the two tracks, 2026-11-23). "I think this is strongest" (Paper 08, black type on white with the cyan marker). "For production we want that underline with the blue." (the cyan marker in Production, 2026-11-23). "Needs a more contrasty colour palette" (round 1 overall)

## Examples

Assets Gareth has judged, in his words, quoted as he typed them. All Future-track (made before the tracks). Ids: `feed:<round>/<model>/<brief>` (the brand feed,
`brand/feedback/`), `cal:<case>` (the calibration set, `brand/guidelines/calibrate/`), `lib:<item>`
(the ink library, `brand/ink/library/`). Calibration cases and library items join once he has marked
them, through "Proposed".

| Verdict | Asset | Gareth | What it is | Lines |
| --- | --- | --- | --- | --- |
| Good | `feed:r01/fable/sticker-sheet`, `feed:r01/opus/sticker-sheet` | "“Built once.” is pretty cute." "The other stickers look bad." | The "Built once." sticker only: one short line, heavy type, the underline, nothing else. The rest of the sheet is bad. | `one-idea`, `brand` |
| Bad | `feed:r01/fable/li-post`, `feed:r01/opus/li-post` | "Too noisy." "Arrows are bad." "Looks bad." | Two client sign-in cards and the build, joined by lines, with numbered labels, URLs and steps: a diagram to read, not one idea. | `one-idea`, `story` |
| Bad | `feed:r01/fable/li-banner`, `feed:r01/opus/li-banner` | "Why is it off-centre?" "The client sign-in card looks too bad." | Everything pushed right to clear the profile photo; a small, fiddly sign-in card. | `balance`, `craft` |
| Bad | `feed:r01/fable/poster`, `feed:r01/opus/poster` | "Looks too generic." | A headline beside a UI card on bright grey: the template. | `story`, `brand` |
| Bad | `feed:r01/fable/speaker-card`, `feed:r01/opus/speaker-card` | "Too low quality." | A speaker pass full of placeholder rows and labels: small fake UI around a portrait placeholder. | `craft` |
| Bad | `feed:r01/overall` | "All of these are bad. Needs a more contrasty colour palette and much higher craft." | Round 1 as a whole: navy on bright grey with a pale cyan, too soft, and low craft. | `brand`, `craft` |
| Bad | `cal:b02` | "too hard to read what that is. is it a phone with a key going into a door?" | A drawing you have to decode: the door and key beside a new login line, too small and busy to read at a glance. | `story`, `craft` |
| Bad | `cal:b05` | "whats wrong is the product has a borde rradius but the bacgoreund is white so it looks bad. also too low quality asset" | The app in a phone frame on a deck slide: a rounded product on a white ground with nothing to sit in, and a soft, low-resolution still. | `craft`, `brand` |
| Bad | `cal:b01`, `cal:j01`, `cal:g11`, `cal:j05` | "The illustration looks good but doesn't make any sense related to the message." "It's cute, but the illustration doesn't really match the message." "there isn't a correlation between the two, so it's random." "A cup of coffee doesn't make sense to sell to me." | Good drawings beside lines they don't tell (a mould for line 5, a crank copier, a plug for "Free to build", a coffee cup for line 1): however well drawn, a drawing with no clear connection to the line fails (p-1ec8c0). | `story` |
| Bad | `cal:h12`, `cal:h17` | "The simple process is touching the logo. There needs to be a clearer gap between the text and the icon." "Text is pushing. There's no padding. It's going past the boundaries, so it looks really bad." | One huge line set so big it touches the lock-up, or runs past the edge: the line needs room to breathe (layout.gap, p-103b40). | `craft` |
| Bad | `cal:j07` | "Icon's a bit too small." "the illustration is too small for how big everything else is." | A small drawing lost in its half of a square post (picture.size, a warning, p-0a979b). | `balance`, `craft` |
| Bad | `cal:j10` | "The asset for the laptop is a bit too boring and looks low quality, and the image is too blurry." | A soft, blurry laptop still beside the line: no low-quality product shots (p-5184fa). | `craft` |

## Trusting the grader

The grader decides on its own only once it agrees with Gareth, measured: every case in the
calibration set marked by him (the set is Future-track: 46 cases, his marks of 2026-11-23), the grader's verdict matching his on at least 90% of them (a "needs a
look" counts as a miss), and no false pass (zero cases where the grader passes something he fails).
Until then, everything goes to Gareth. `python3 brand/guidelines/calibrate.py` reports where it
stands, and every disagreement with his note.
