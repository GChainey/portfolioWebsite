# Voice


## Voice

**Track:** Shared.

From SharePoint's verbal kit (the messaging work, Sept 2026), rewritten through "How we write", which
wins wherever the two differ ("Replaced" lists where). Gareth (2026-11-26): "Yes, bring SharePoint's
voice, audience, positioning etc. BUT I want our work on copy refinement from this to affect it."
The machine half is `voice` in `brand.json`; the rewrite reads it.

| Principle | What it means |
| --- | --- |
| Credit first | Start from what they've already built. Never say they've been doing it wrong; never call their work a toy, a hack or a proof of concept. |
| Plain about hard things | Every hard idea gets a plain word. If it needs a glossary, it isn't ready. |
| Concrete | Nouns with edges: a link, a login, a client's system, a security questionnaire. |

| Sounds like | Not like |
| --- | --- |
| You've already built the hard part. Here's what it takes to give someone a login. | Most consultants don't realise their prototype isn't production-ready. |
| Your client's IT team will ask where their data sits. We answer that. | Enterprise-grade multi-tenant architecture with full auditability. |
| A live link, a login for your client, and their real data behind it. | Accelerate your path to value. (Or any line a competitor could sign.) |

Plain words for hard things (`voice.plain`):

| Not | Write |
| --- | --- |
| multi-tenant | each client gets their own login and their own data |
| hosting and authentication | a link your client can sign in to |
| managed connectors | connected to your client's systems |
| forking | set it up for the next client |
| deploy | goes live |
| evals | it gives the same answer after a change |
| spend caps | a cap on what your client's users can spend |
| agents | the AI that does the work |
| prototype | what you built |
| AI-powered | the AI inside it |

- Australian English: organisation, colour, optimise, licence (noun), license (verb).
- Buttons: Sign in, never Login (a login is what the client gets). "Deploy" may stay on a button.
- Never: perform confidence, open with stats about AI projects failing, make someone feel behind,
  count down or say "only [n] left", say enterprise-grade before saying what it does, or be clever at
  the reader's expense.
- Words to avoid (`voice.avoid`): the rewrite leaves them out. The grader fails only `copy.hype`.
  - Corporate wallpaper: unlock, leverage, journey, seamless, robust, empower, holistic, north star, path to value, art of the possible, at pace, moving forward, in today's landscape, delve, navigate, deep dive, game-changing, cutting-edge, revolutionise, best-in-class, solution, enterprise-grade.
  - Category tells: AI-powered, AI-driven, supercharge, 10x, the future of work, production-ready, vibe coding, citizen developer.
  - Our own jargon: harden, refactor, no-code, low-code, deployment platform, delivery platform, hydrate.
  - To practice leads and their clients: developer, codebase, repo, CLI, API, tenant, MCP, pipeline, stack, POC, transformation, agent.
  - Hedges: just, simply, easily, effortlessly.

| Where | Leads with | How much |
| --- | --- | --- |
| An asset (social, banner, poster, slide) | An approved line | "How we write": one line, nothing under it |
| A web page section | Concrete | A title and one sentence |
| The prompt box | Concrete | One line, starting from what they deliver |
| Email | Credit first | Short, one ask, no postscript |
| Onboarding | Credit first | A sentence a step; well done once, then what's next |
| Billing | Plain | The cap, the spend against it, whose users |
| Errors | Plain | Cause, fix, what survived; never blame the user |
| Changelog | Concrete | What changed and why |

## How we write

**Track:** Shared.

- One line per asset. Two short sentences at most: a line and its answer.
- Eight words or fewer reads best.
- Less copy: no captions under the picture, no labels, spec lines, figure numbers, URLs or placeholder rows. The logo signs it; that's all.
- A second bit of copy only when the format can't work without it (an event card needs its date).
- Use the approved lines word for word. A new line keeps every rule here and needs Gareth's yes before it joins the list.
- Sentence case for headlines and body. Mono labels may be uppercase.
- Plain words. No exclamation marks, no emoji, no hashtags.
- No hype: revolutionary, game-changing, seamless, excited to announce, just.
- Never invent numbers, customer names, durations or results (in minutes, 10x, 3 clients). State the always-true claim instead.
- "Enterprise AI" is two words, capitalised like that.
- The named person is Douglas Ross, CEO.
- Placeholders (event, date, city, client) go in [brackets].
- Every word is set in type. Never hand-letter copy.
- A line of your own is eight words at most in all, and sets in three rows at most on a square post: "Build your app once and then sell to every client you have" is too long. The approved lines are exempt.
- Break a headline between phrases, never inside one: "Build once." on the first row, "Sell to many." on the next. A phrase may wrap onto a second row when it has to.

Rewriting someone's message into our voice:

1. If it means the same as an approved line, use that line, word for word.
2. Otherwise keep the writer's meaning and drop what breaks a rule: exclamation marks, emoji,
   hashtags, links, mentions, hype words (the full list is `copy.hype` in `brand.json`), any clause
   with a number or a duration. A client's name becomes "your client".
3. Keep the strongest one or two sentences. Offer two or three options, different in shape (a plain
   statement; a line and its answer).
4. Write names as "Names" has them, and keep the voice below: its plain words, none of its words to avoid.
