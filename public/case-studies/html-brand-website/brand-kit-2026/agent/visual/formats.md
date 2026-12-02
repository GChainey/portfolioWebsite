# Formats


**Track:** Shared. "Line beside a picture" applies where a track has a picture layout.

The smallest line is the size below which a layout falls back to One huge line. The line beside a
picture is the most it may be when it shares the asset with a drawing or product shot.

| Format | Id | Size | Smallest line | Line beside a picture | Safe zones and platform areas |
| --- | --- | --- | --- | --- | --- |
| LinkedIn post | `li-post` | 1200 × 1200 | 48px | 86px | None |
| Instagram story | `ig-story` | 1080 × 1920 | 48px | 98px | Instagram's bars cover the top and bottom 256px; keep them clear |
| X card | `x-card` | 1200 × 675 | 36px | 68px | A link card crops it to 2:1 (38px off the top and bottom) |
| YouTube thumbnail | `yt-thumb` | 1280 × 720 | 48px | 76px | The timestamp covers the bottom-right (about 216 × 88). Shown about 360px wide on phones |
| LinkedIn banner | `li-banner` | 1584 × 396 | 40px | 60px | The profile photo covers the bottom-left on desktop (a circle about 304px across, from x 56, y 212), so the lock-up signs on the right. Phones crop the sides: keep words in the middle 1232 × 220 (a common estimate; LinkedIn publishes none) |
| Poster | `poster` | 1240 × 1754 | 56px | 124px | None |
| Email header | `email` | 600 × 300 | 24px | 34px | Shown 320px wide on a phone, so 24px reads as 13px. No drawings: the pen gets too thin |
| Deck slide | `slide` | 1920 × 1080 | 48px | 78px | None |
