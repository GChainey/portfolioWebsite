> Generated from BRAND.md, all of it on 2026-11-30. Don't edit this file: edit `brand/guidelines/BRAND.md` in the prototypes repo, then run `python3 brand/guidelines/export_atomic.py` and upload `atomic.zip`.

# Enterprise AI brand guidelines

> **Two tracks.** **Production** (use now, the default): the current Enterprise AI wordmark only, no
> illustrations, no drawings, no hand-drawn mark, copy-led layouts or a product shot, white or black,
> and the cyan marker under each line's landing phrase. **Future** (exploration, not for
> public use yet): lock-up B with the hand-drawn mark, Hand ink illustrations, paper, motion loops.
> If nobody says which, make Production. Every rule below says whether it is **Shared**, **Production**
> or **Future**. "Tracks" has the detail.

**Copy and paste for any agent.** This file is self-contained: an agent given only this file can make an asset and judge whether it is good or bad.

The single source for Enterprise AI's brand wording, rules and rubric. Written for agents: follow every
rule as written. To use it as a brand prompt, paste this whole file into Claude, ChatGPT or any agent.

- **Read by:** the asset maker (`brand/maker/`), the rewrite endpoint (`brand_rewrite.py`,
  `/api/brand-rewrite`), the grader (`grade.js`, `grade.py`, `/api/brand-grade`), and the
  `hand-ink` and `brand-feed` skills.
- **Good and bad:** "Good and bad assets (the rubric)" below is the one definition. Every tool and
  skill that judges an asset reads it from here; none restates it.
- **Machine-readable half:** `brand.json` (lines, pairs, copy rules, colours, type,
  formats, logo, and the rubric under `rubric`). `python3 brand/guidelines/check.py` fails if the two
  disagree.
- **Decks:** PowerPoint templates for both tracks, examples, graphics and the deck rules: "Decks"
  below, previewed at `brand/decks/index.html`.
- **Precedence:** this file, then `brand/LEARNED.md` (rules learned from Gareth's feedback), then a
  generator's own taste. `socials/BRAND.md` is the old book v4 style (navy, `#8EDFF9` cyan), kept
  for the `/socials` pages only; don't use it for new work.
- **SharePoint gets a copy:** marketing's "atomic brand system" is generated from this file and
  `brand.json` by `export_atomic.py` (`atomic/`, zipped as `atomic.zip`). Edit here, never there;
  `check.py` fails when the copy is stale. What it used to say that this file replaces: "Replaced".

## Tracks

**Track:** this section defines them. Gareth (2026-11-23): "We're going to need a production version, which is our current logo and probably no assets, and then our potential future one with the logo and illustrations."

| Track | Id | Status | Logo | Pictures | Layouts | Modes | Motion |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Production | `production` | Use now. The default. | Current (`current`) only | Product shots (Production's own stills, the Current look). No drawings, no hand-drawn mark | Corners (`corners`), One huge line (`huge`), Product + line (`product`; not on the LinkedIn banner) | White (`white`), Black (`black`) | None |
| Future | `future` | Exploration. Not for public use yet. | New (`new`, the default), Current (`current`) | Hand drawings, product shots | Corners (`corners`), One huge line (`huge`), Drawing + line (`drawing`), Product + line (`product`) | White (`white`), Paper (`paper`), Ink (`ink`) | The official loops ("Motion") |

- **Production** is the brand as it is today, and the default for anything that goes out: the words
  are the thing, set big in Inter Tight on white or black, with the cyan marker under the line's
  landing phrase, signed with the Current wordmark. A product shot may sit beside the line, in the product's
  own quiet greys. Calm, copy-led, neutral (Vercel is the reference), not paper and ink.
- **Future** is the exploration: lock-up B, the Hand drawings, paper, the motion loops. Nothing from
  Future goes out in public until Gareth says so.
- **Shared** by both: who we are, the approved lines, how we write, the formats, margins, type sizes,
  and the rubric's copy, layout and logo-placement checks.
- **Which track:** Production, unless Gareth asks for Future. An asset or an asset-maker link that
  doesn't say its track is Future: everything made before the tracks was.
- **Machine half:** `tracks` in `brand.json`. The asset maker has a Track switch; the grader reads the
  track from the asset (`made.track`) and runs that track's checks.

### Decided (Production)

- Product shots (Product + line) are on. Gareth (2026-11-23): "So we can use product ones in the production. I just don't think we have assets. Let's try it."
- The cyan marker sits on each line's landing phrase. Gareth (2026-11-23): "For production we want that underline with the blue."
- Two sizes and Single word: not now. They stay out of Production's layouts and the open questions. Gareth (2026-11-23), to the recommendations: "yes, go ahead and do the recommendations".
- The dark mode is Black #000000 with white type (the copy-led palette), not Ink #1B1B1B with paper type. Future's Ink stays. Gareth (2026-11-23), to the recommendations: "yes, go ahead and do the recommendations".
- The marker on Black is a band, not a full block: it sits under the white letters (from the baseline down), an underline, because white on cyan is 1.5:1 and black letters on the band read as struck through at feed size. Gareth (2026-11-23), to the recommendations: "yes, go ahead and do the recommendations".
- No Product + line on the LinkedIn banner: the banner is too short for a still beside a line, so it goes out as type. Gareth (2026-11-23), to the recommendations: "yes, go ahead and do the recommendations".
- More stills: three more screens, recreated from the workspace in the Current look: the app's settings with everything on (prod-ready), its four steps (prod-steps) and Plan and Billing (prod-plan). Gareth (2026-11-23), to the recommendations: "yes, go ahead and do the recommendations".
- The product still keeps its grey panel, as it is (option A of three). Gareth (2026-11-24): "Today is the best. Product shots: keep the grey panel."
- No prices in product stills: Plan and Billing shows plan names and what each includes, never a price. Prices change and a post outlives them. Gareth (2026-11-24): "Go recommended B: plan names only."

### Open questions (Production)

None waiting. A new one needs Gareth's yes or no; until then, Production stays as the table says.

## Who we are

**Track:** Shared.

- Enterprise AI is a platform where agency developers build an AI app once and give each client
  their own login to it.
- Audience: people who build AI apps for clients (agency developers, consultants, small studios).
  They use Claude Code and Cursor, have taste, and can smell a template.
- The platform stays neutral (white label) so the client's brand leads.
- Who exactly, how we sound, and what we say about ourselves: "Voice" to "Open (messaging)", below
  "How we write".

## What we say

**Track:** Shared. The lines are for both tracks. The Drawings column is Future. Product shots: each
still belongs to one track (ids starting `prod-` are Production's, the rest Future's). The Marker
column is Production.

The approved lines. Use them word for word. One line per asset. The Drawings and Product shots columns
are each line's suggested pictures, best first: the ones that score 4 or 5 on the rubric's story line in
the match table (Layouts, "Suggested pictures (Shared)"; `pairs.json`), shot id and its device frame
where it has one. They are suggestions, not a rule: any approved picture, or none, is the marketer's
choice on any line (decided, Gareth 2026-11-30). The marker is the line's landing phrase: the words the cyan marker sits under
in Production, word for word, without the full stop.

| # | Line | When to use it | Drawings | Product shots | Marker |
| --- | --- | --- | --- | --- | --- |
| 1 | Build once. Sell to many. | The lead line and the default. The core promise: one build, every client. | laptop, three phones (`laptop-phones`), cutter and cookies (`cookie-cutter`), stamp and prints (`stamp-prints`), window → stack (`window-stack`), copies (`copies`), mould and castings (`mould`) | One app, three clients (`prod-apps`) | Sell to many |
| 2 | Sold twice. Built once. | The same promise from the agency's side: the second sale costs no second build. Short formats, stickers. | stamp and prints (`stamp-prints`), One key, cut again (`key-copies`), mould and castings (`mould`), cutter and cookies (`cookie-cutter`) | One app, three clients (`prod-apps`) | Built once |
| 3 | Everything after the build. | What the platform does: logins, hosting, branding, billing. Product and launch pieces. | parcel, labelled (`parcel-label`), coffee, steam (`coffee`) | Published (`live`), Settings, all on (`prod-ready`), Published (`prod-live`) | after the build |
| 4 | Give your client a login to what your team built. | The handover: the client gets a login, not a zip file. Pieces about client access. | key in the door (`door-key`), key on a cord (`key`), keyring (`keyring`), padlock, open (`padlock-open`), padlock, keys (`padlock-keys`) | Sign-in, phone (`signin`), Browser and phone (`login`), Sign-in, phone (`prod-signin`) | a login |
| 5 | Everything your app needs that you should never have to build twice. | For developers: the parts every app needs (auth, hosting, billing). Long, so wide and large formats. | one block, stacked (`blocks-stack`), stamp and prints (`stamp-prints`) | Settings, all on (`prod-ready`) | build twice |
| 6 | Off your laptop. Into your client's hands. | Shipping: from a local build to the client, live. | laptop, plane (`laptop-plane`), parcel at the door (`doormat-parcel`), letterbox (`letterbox`), paper plane (`paper-plane`) | App, Oakline (`app-oakline`, phone), Sign-in, phone (`signin`), Sign-in, phone (`prod-signin`) | your client's hands |
| 7 | Free to build. You pay when it goes live. | Pricing. Plans and billing pieces, sign-up prompts. | None suggested yet: the marketer's choice | Plan and Billing (`prod-plan`), Published (`prod-live`) | Free to build |
| 8 | Bring what you built. Leave with it live. | For builders who already have an app (Claude Code, Cursor): bring it, publish it. | lantern, lit (`lantern`), plug in the socket (`plug-socket`), lighthouse, lit (`lighthouse`) | Published (`live`), Published (`prod-live`) | Leave with it live |
| 9 | Most work is messy. We make it a simple process. | Process and consulting: mess in, one simple process out. | tangle → line (`tangle`), scribble → list (`scribble-list`), tangle ↓ line (`tangle-down`), knot, in three states (`knot-three`), three tangles (`tangles-shrinking`), scrawl → line (`scrawl`), ball → thread (`yarn`), pile → stack (`pile-stack`) | Four steps (`prod-steps`) | a simple process |

- Drawing ids are in the Hand library (`brand/maker/ink/library.json`, from `brand/ink/`). Shot ids
  are Stageshow stills: Future's (the Hand look) in `brand/stage/paper/`, Production's (the Current
  look: quiet greys, the clients in their own colours, no cyan, no paper) in `brand/stage/production/`.
  `tracks.<track>.shots` in `brand.json` says which track each is for.
- Suggested pictures are what the maker's Generate and a line's default picture prefer. Any approved
  picture, or none, is yours to pick on any line, with no warning: the maker shows its score as a hint.
- Lines with two sentences (1, 2, 6, 7, 8, 9) can split across Corners; the others can't.
- The landing phrase is what the line lands on: the answer (1, 2, 6, 8), the promise (7), the thing
  handed over (4) or the turn of the sentence (3, 5, 9). A line of your own has none, so no marker.
- Older book lines ("You don't need to be an enterprise to build like one.", "Helping you deliver AI
  your client can trust.") are not on the list. Don't use them in new work without Gareth's yes.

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

## Audience

**Track:** Shared.

Who we write for (`audience` in `brand.json`). Which of them leads is open ("Open (messaging)").
Where they pull apart, write to the practice lead; every line should still work for the builder.

| Who | Cares about | What hurts | Hears | Starts at |
| --- | --- | --- | --- | --- |
| Practice lead | Selling one client build again; a link to send; keeping her tools; free to build | It's stuck on a laptop: no login, no client systems, no answer for IT, built again for each client | Give your client a login to what your team built. | The home page prompt box |
| Builder in the firm | Putting it in front of a client without waiting on a platform team | No login to give anyone | Bring what you built. Leave with it live. | The prompt box (often signs up first) |
| Developer | Shipping from the AI coding tool they already use | Open | Everything your app needs that you should never have to build twice. | The CLI page |
| Client's IT and security | Saying yes without new risk: where data sits, who signs in, what happens when it breaks | An unanswered security questionnaire | The controls your organisation already asks for. | Security and enterprise pages, never the home page |

- The practice lead runs a specialist delivery firm, reads a domain report faster than anyone, and
  has never written production code. Don't use developer or code words with her.
- "Hears" is an approved line where one fits. The IT row is page copy for the security page, not a
  line for assets.

## Positioning

**Track:** Shared.

- **What it is:** "Who we are". The framing behind it: software development platforms scale how fast
  software gets built; we scale how much of the work the AI does.
- **The lead line:** Build once. Sell to many. (approved line 1). **The brand line:** Everything your
  app needs that you should never have to build twice. (line 5): durable, never a subhead.
- **The problem:** building is the part they're happy with. Everything after it fails: no login to
  give anyone, no connection to the client's systems, no proof it gives the same answer after a
  change, and the next client means building it again.
- **Two axes:** AI-coded (the AI wrote the app: Claude Code, Cursor, Lovable) isn't ours.
  AI-augmenting (the AI does the work inside the app) is.
- **Category:** open. Until it's decided, the first line carries no category noun. Retired:
  deployment platform, delivery platform, software development platform.
- **We never:** compete for the build, do client work (no days, delivery or strategy advice), appear
  in front of their client, or lead with security.

## Differentiation

**Track:** Shared.

At most three reasons on a surface. No competitor on an asset. On a page, name one once, with credit:
never "unlike X", no comparison tables, never imply the reader chose badly.

| Reason | Why it holds | The line |
| --- | --- | --- |
| The second client | We keep the connection to the client's systems running, so the next client starts from it | Build once. Sell to many. |
| The client stays theirs | We never appear in front of their client: the platform is white label | Give your client a login to what your team built. |
| The parts every app needs, once | Logins, hosting, branding and billing, done for every client | Everything after the build. |

- The hook, not a reason: keep the AI coding tool you already use (approved line 8).
- What we're not: a software development platform, a consultancy, a chatbot builder, RPA, a
  deployment or delivery platform.
- Against the alternatives (internal, never on an asset): AI coding tools write the app, and we're
  what comes after it; factory-and-retainer firms price above a boutique firm, and we start free;
  platforms that keep the client relationship, where with us the client stays theirs. Manual
  processes, ServiceNow and UiPath: open, left empty rather than invented.
- Certification: we hold none yet. It never leads, and nothing says "certified" until it's true.

## Names

**Track:** Shared.

Write names exactly as here: never abbreviate, re-case or invent one (`names` in `brand.json`).
Gareth (2026-11-26): "No, we have dropped Configurator logo stuff; it's now just part of the platform
of Enterprise AI."

| Name | Write | Where | Status |
| --- | --- | --- | --- |
| The company | Enterprise AI | Everywhere | In use |
| The platform | Enterprise AI, the Enterprise AI platform | Everywhere | In use |
| Plans | Experiment, Pro, Team, Enterprise | Pricing and billing, as the workspace's Plan and Billing has them (`workspace-ai-demo/assets/admin-app-tier.js`) | In use |
| Legal name | Enterprise AI Group | Contracts and legal only | Open: or Enterprise AI Pty Ltd |
| Internal shorthand | EAI | Inside the team only | In use; never customer-facing |
| DAISY | DAISY, DAISY Assist, DAISY Assess | Council planning partner app | Listed by SharePoint; to confirm |
| Schedtris | Schedtris | Not written | Listed by SharePoint; to confirm |

Never write (`names.never`; the rewrite swaps them):

| Never | Write |
| --- | --- |
| EnterpriseAI, Enterprise Ai, Enterprise-AI, E.A.I., eAI | Enterprise AI |
| EAI, to customers | Enterprise AI |
| Configurator, Configurator+, Configurator Builder | Enterprise AI |
| Click, powered by Enterprise AI | Enterprise AI |
| EAI CLI, as a product | Enterprise AI (the CLI is a way to build, not a product) |
| Hydrate, Test, Productise, as tiers | A plan name: Experiment, Pro, Team, Enterprise |

- **Retired (2026-11-26):** Configurator, Configurator+, Configurator Builder and Click as
  customer-facing names; the Configurator mark and the Configurator+ lock-up (no product logos: the
  logo is Enterprise AI's, "Logo"); the tiers Hydrate, Test and Productise. Experiment stays: it's a
  plan.
- **Words with a meaning:** "what you built" (their work, credit first); "app" (what a user opens and
  runs); "templates" (ready-made processes, four steps each); "the second client" (selling one build
  again: an idea, not a product name).

## Messaging

**Track:** Shared.

What a page or campaign says. On an asset, only the approved lines ("What we say"). A page may add
one sentence under a line, from the pillars below.

- **The line:** the approved lines; the lead is line 1.
- **The promise:** Free to build. You pay when it goes live. (line 7). No prices on assets or stills.
- **Customers and logos:** none yet. No logo, name or quote without written permission; partner names
  stay internal.
- **Surfaces:** short surface, the detail underneath. Home: the line, the pillars, proof, plans.
  Pricing, security, enterprise and the changelog pages hold the detail; security never leads home.

The pillars are the four things the platform does after the build: home page sections, not plan
names. Before a page claims one, confirm it has shipped ("Open (messaging)", 4).

| Pillar | One sentence |
| --- | --- |
| See it working | A clickable app from a description, before you sign anything. |
| Give it a login | Your client signs in, on their own data, connected to their systems. |
| Prove it still works | It gives the same answer after a model or a prompt changes. |
| Run it for many clients | A login for each client, their costs apart, and the same app set up for the next one. |

| Where | Label |
| --- | --- |
| Prompt box placeholder | Describe something you deliver for clients |
| Prompt button | Build it |
| Under the prompt | Free to build. You pay when it goes live. |
| Second button | Talk to sales |
| Sign in | Sign in |
| Paid social | Bring what you built. Leave with it live. |

- Example prompts start from what they deliver for clients: client onboarding, invoice approvals,
  candidate screening, document checking, vendor assessment.

## Web pages

**Track:** Shared.

How a marketing page is laid out, from SharePoint's page structure. The look is Production's (white
or black, Inter Tight, the cyan marker); the copy keeps "How we write": a section is a title and at
most one sentence.

| Rule | Value |
| --- | --- |
| Between top-level sections | 128px, the page's gap, not margins on each section |
| Content column | About 1160px on a 1440 page; hero, features, product and pricing share its left edge |
| Header | On the content column |
| Header to hero title | 80px |
| Footer | Inset 16px left, right and bottom, corners 16px, its copy on the content column |
| Media card | Grey `#F7F7F7`, the picture inset 16px with 12px corners |
| Dark surfaces (the CTA band, a featured plan, the footer) | Black `#000000`, white type |

Home page, in order: nav (the Current wordmark, links, Sign in, one button); hero (an approved line,
one sentence, the prompt box, Build it and Talk to sales); product (a Production still); the four
pillars; why us (three reasons at most); plans; the CTA band; questions; footer. No logo strip or
testimonial until there's a named customer with permission: leave the block out, never ship it empty.

### Less text (Shared)

Be hard on every line of text on a page: if the reader loses nothing when it's gone, cut it.

- No mini headings. No eyebrow, kicker, overline or label above a title ("Next step", "How it
  works", "Pricing", "Case study", "Blog"). The title names the section.
- A card or section is a title, at most one short sentence, and its buttons. No subtitle that
  repeats the title, no caption that repeats a label, no sentence explaining a button.
- Text above a title only when it carries a fact the title can't: a date, a read time, a blog
  category, a step number in a numbered list.
- Cards follow the 10/10 card with a footer of actions (the benchmarks library,
  `benchmarks/library.json`, `action-card`): title, one sentence,
  then a grey footer under a hairline with the buttons on the right, primary last.

![Bad: "Next step" above the title. Good: the same card without it.](examples/web-no-mini-heading.png)

Bad (left): "Next step" above "Turn this into a real workflow". Good (right): the same card without
it; the title says it.

### Paper shells (Shared)

- The file: "October 15 marketing site" (`01M12YFPXR191ZWDBAG5R6AV6W`), Assets page (`6-0`).
  Duplicate the Abstracted shells (`PC2-0`); the Examples (`PC3-0`) are a reference for density only.
- Titled feature cells follow the Geist Grid (`NKR-0`, `ODQ-0`): guides showing means Grid, plain
  cards are columns, one nest level, columns set at three breakpoints.
- Its Warp fields and old marks are replaced: Black for dark surfaces, the Current wordmark.
- No illustrations in Production cells; Hand drawings only on the Future track.

### Website (Shared)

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

## Open (messaging)

**Track:** Shared.

SharePoint's open items, kept open. None of them goes on an asset or a page until Gareth decides.

| # | Open | On the table |
| --- | --- | --- |
| 1 | Which audience leads | The practice lead, or agency developers ("Who we are") |
| 2 | The home page hero | Approved line 1 or line 4 |
| 3 | The category noun | Applied AI platform (the messaging work's pick), or production platform for AI-native consultants |
| 4 | What has shipped | A login per client, connections to client systems, set up for the next client, spend caps, same-answer tests, bring your own tokens: confirm each before a page says it |
| 5 | The subhead | "Enterprise AI adds the AI that does the work, connects it to your client's systems, and sets it up again for the next client." Rests on 4 |
| 6 | The primary button | Build it, Get started or Start building |
| 7 | Process or workflow | Which word customers see (they think in engagements) |
| 8 | The legal name | Enterprise AI Group or Enterprise AI Pty Ltd |
| 9 | EAI in the product | The workspace says "EAI editor" and "EAI Curate"; the rule says EAI is internal only |
| 10 | DAISY and Schedtris | Still products? What Schedtris is |
| 11 | Em dashes in page copy | SharePoint said none |
| 12 | Words to avoid as hard checks | Moving `voice.avoid` into `copy.hype` would make the grader fail them: a rubric change |

### Slots nobody has filled (Shared)

The magic trick: three things research can't fill. Don't invent them.

- **A named method.** "The second client": how a consultant turns one client build into a service she
  can sell again. A working name to argue with; it needs one real example first.
- **One real customer, named.** A person, their job title, one real number and one sentence about
  what changed. A candidate is named in the messaging work: settle the spelling and get permission
  first. Never write the quote.
- **What happens after they type.** The home page prompt makes a four-step workflow, branded from
  their work email's domain. What they type, what comes back and what the screen does aren't
  written: ship it without motion rather than guess.

## Logo

**Track:** by rule. Production signs with the Current wordmark only; Future signs with lock-up B by
default.

| Logo | Id | What it is | Track | Use |
| --- | --- | --- | --- | --- |
| New | `new` | Lock-up B: the hand-drawn circle mark + "Enterprise AI" in IBM Plex Mono 500 | Future | The default in Future. Never in Production |
| Current | `current` | The company's wordmark, in black from `brand/guidelines/logo/wordmark-black.svg` (on white and paper) and in white from `brand/guidelines/logo/wordmark-white.svg` (on black and ink) | Shared | Production: always, the only logo. Future: when an asset must match the live brand. Use the file; never redraw it |

Both logos, SVG and PNG, for light and dark grounds, are files in the atomic kit's
`agent/visual/assets/logo/`.

### Lock-up B (Future)

- **Mark:** four rings of r 60 in `viewBox="20 22 160 156"`: three thin client rings at (100, 85),
  (117.32, 115), (82.68, 115) and one heavy build ring at (100, 105). Each ring is one pen loop that
  starts and lands a little past itself.
- **Files:** `brand/ink/out/mark-hand-v2-{lg,sm,xs}-{ink,paper,white}.svg` (from `brand/ink/mark.py`).
  `lg` above 48px (strokes 2.6 / 6.2 per 160), `sm` 25 to 48px (4.2 / 9), `xs` 24px and below
  (6.5 / 12.5). Small sizes get thicker rings so they still read.
- **Name:** "Enterprise AI", IBM Plex Mono 500, -0.02em. Mark height = 1.55 × name size. Gap between
  mark and name = 0.5 × name size. The name never moves, boils or gets drawn on.
- **Mark height by format:** 48px when the short side is 1000px or more, 32px from 640px, else 24px.
- **Minimum:** mark 24px in the lock-up; the mark alone down to 16px (favicons, avatars) in the `xs`
  weights.
- **Clear space:** nothing (words, pictures) inside the lock-up's box; drawing lines that would
  cross it fade out half a margin before it.
- **Placement:** bottom-left on the margin. LinkedIn banner: on the right (top-right in Corners,
  bottom-right otherwise), clear of the profile photo.
- **Colour:** ink mark on white and paper; paper mark (`-paper`) on ink.

### The Current wordmark (Shared)

- Set by height (mark height ÷ 2: 24 / 16 / 12px), in the same box and place as lock-up B, its own
  height kept clear all round.
- **Colour:** one colour, the dot included. Black `#000000` (`brand/guidelines/logo/wordmark-black.svg`)
  on White and Paper; white `#FFFFFF` (`brand/guidelines/logo/wordmark-white.svg`) on Black and Ink.
  No navy and no cyan dot: the only cyan is the marker. The old navy and light files in `socials/`
  stay for the pages that already use them; the brand points at these two.

### Never (Shared)

- Hand-letter the name, circle "AI" with a pen, use the retired geometric mark, recolour or redraw
  the Current wordmark.
- The cyan client ring is for hero moments of the copy-led version (Production) only, never in Hand.

## Colour

**Track:** by rule. Production uses the White and Black modes, the copy-led palette and its own product
panel; Future uses White, Paper and Ink and the Hand palette.

One mode per asset:

| Mode | Ground | Panel (product shots) | Type and drawings | Track |
| --- | --- | --- | --- | --- |
| White | White `#FFFFFF` | Paper `#EEEBE4` (Production: Grey `#F7F7F7`) | Ink `#1B1B1B` | Shared |
| Paper | Paper `#EEEBE4` | Stone `#DCD5C7` | Ink `#1B1B1B` | Future |
| Ink | Ink `#1B1B1B` | Paper `#EEEBE4` | Paper `#EEEBE4` | Future |
| Black | Black `#000000` | Lifted ink `#2B2B2B` | White `#FFFFFF` | Production (its dark mode) |

The Hand palette:

| Name | Hex | Role | Track |
| --- | --- | --- | --- |
| Ink | `#1B1B1B` | Type and drawings on white and paper; the ground in Ink mode | Shared |
| Paper | `#EEEBE4` | The ground in Paper mode; type and drawings in Ink mode; the panel in White and Ink | Future |
| Stone | `#DCD5C7` | The panel on paper | Future |
| White | `#FFFFFF` | The ground in White mode | Shared |
| Warm grey | `#B3AEA5` | Small secondary text on ink (library sheets only) | Future |

The copy-led palette (no illustrations, the words are the thing):

| Name | Hex | Role | Track |
| --- | --- | --- | --- |
| Black | `#000000` | The ground in Black mode (Production's dark); title cards | Production |
| White | `#FFFFFF` | The ground in White mode; type and the wordmark in Black mode | Production |
| Cyan | `#5CE1FF` | The marker band behind one phrase, copy-led current version only | Production |
| Greys | `#F7F7F7` `#EBEBEB` `#D9D9D9` `#717171` `#454545` `#1B1B1B` | Surfaces and secondary text; `#F7F7F7` is the product panel on White | Production |
| Lifted ink | `#2B2B2B` | The product panel on Black, Production only | Production |

### Rules (Shared)

- No solid grey borders: hairline ink rings outside a surface (`#1B1B1B24`), small shadows.

### Rules (Production)

- Cyan marks one phrase per piece, the line's landing phrase (the Marker column in "What we say").
  Never body text, never a second phrase, never anywhere else (not in a product shot either: the
  Production stills have none).
- On White the marker is a highlighter band behind the lower part of the letters: from about 0.3em
  above the baseline (the lower half of the x-height) to just under it, 0.06em past the first and
  last letter. One band per row: a phrase that wraps gets a band on each row it sits on.
- On Black the band drops under the letters: from the baseline to about 0.16em below it, the letters
  white. White on cyan is 1.5:1, so a band behind white letters washes them out; turning the letters
  black where the band sits (13.7:1) was tried and reads as a strikethrough at feed size. Under the
  letters it reads as the underline Gareth asked for.
- The marker always sits behind the type. The asset maker sets it, on by default (its Marker switch).
- The product panel has no grain and no paper: Grey `#F7F7F7` on White, Lifted ink `#2B2B2B` on Black,
  with a hairline ring outside it. The stills keep their own soft shadows.
- The dark mode is Black `#000000` with white type and the light wordmark. Ink `#1B1B1B` is Future's.

### Rules (Future)

- No cyan: not in Hand, not with lock-up B, not in the maker's Future track (it has no Marker
  switch). The ink does the marking.
- Paper is a material, not a background colour: show it carried, folded, handed over.
- Never pure black behind the drawings; ink `#1B1B1B`. `#000` only for title cards.
- Drawings on ink are re-rendered in paper with a slightly thinner pen. Never invert a picture.

## Type

**Track:** by rule.

| Role | Face | Weight | Tracking | Line height | Track |
| --- | --- | --- | --- | --- | --- |
| Headline, one huge line and Corners | Inter Tight | 600 | -0.035em | 0.95 | Shared |
| Headline beside a drawing or product | Inter Tight | 600 | -0.04em | 1.0 | Shared (Production: beside a product shot) |
| Wordmark (lock-up B's name) | IBM Plex Mono | 500 | -0.02em | 1 | Future |
| Words inside a drawing (OPEN, ON) and labels | IBM Plex Mono | 500 | 0.04em | 1 | Future |
| Body (UI and documents, not on assets) | Inter | 400 / 500 / 600 | – | – | Shared |

### Rules (Shared)

- Sizes are whole pixels.
- A line breaks where you'd pause: one row per sentence, unless that makes the type much smaller.
  When it has to wrap, it breaks between phrases (at a sentence or a comma) before it breaks inside
  one; a phrase may wrap onto a second row when it has to (Gareth, 2026-11-30).
- Type for every word.

### Rules (Future)

- Hand for the mark and the drawings. Never set the drawings in a machine-perfect stroke.

## Layouts

**Track:** by rule. Production: Corners, One huge line and Product + line, no drawing. Future: all four.

### Rules (Shared)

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

### Suggested pictures (Shared)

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

## Illustration

**Track:** Future. Production has no illustrations.

Hand: single-line ink drawings of objects, generated by `brand/ink/` (how: the `hand-ink` skill).

- Subjects: things handed over, one build made many times, mess becoming simple, going live, the
  product as a plain object. One idea per drawing.
- Objects only. A request for a drawing that names a person, a hand, a face or a tick is refused.
- What works: a line that runs out of the frame; a tangle on the left or top that comes out
  straight; the same object repeated as identical copies; big, finished UI drawn like an object,
  with lines standing in for text.
- Words inside a drawing are set in IBM Plex Mono 500, laid over the ink, never drawn.
- Long straight runs bow a little and their joints wander. No ruled lines.
- Never: a hand-drawn tick, a line struck through a word, faces, people or hands, a pen circle
  around "AI", cyan in Hand, arrows or connectors between boxes, a rocket, ruled lines.
- No small, fiddly fake UI. If UI appears it is big, simple and finished.
- Every drawing reads at a glance: you see what the object is without working it out (Gareth,
  2026-11-30, from `cal:b02`: "too hard to read what that is.").
- Which drawings tell which line: Layouts, "Suggested pictures (Shared)". A suggestion, not a rule:
  any approved drawing, or none, is the marketer's choice. A line nothing tells can get a new drawing: by hand (the `hand-ink` skill, from `brand/maker/requests.json`), or generated in the
  asset maker (Claude designs the subject as a stroke spec, `brand/ink/generate.py` checks it against
  these rules and draws it with the ink toolkit). Generated drawings are pending Gareth's review.
- Files: the approved, suggested drawings (SVG and PNG, ink and paper) are in the atomic kit's
  `agent/visual/assets/illustrations/`, with the line each tells. Each export drops any marked not okay.

## Motion

**Track:** Future. Production has no motion.

Stop motion: each frame is the drawing done again by hand. Nothing slides or fades.

- Time in ticks of 1/24 s. On twos (12 drawings a second) for anything that changes; on threes
  (8 a second) for the boil, the mark and held poses.
- Hold about 0.75 s on the first pose and 1.5 s on the last. The last pose is the poster (what
  reduced motion and still layouts show).
- A change takes 10 to 16 drawings. A held pose still boils (2 or 3 drawings cycled).
- The boil is at most about 2px at 1080 and never faster than 12 drawings a second.
- Keep each stroke's geometry seed fixed for the whole film; renew only the boil and the pressure.
- Type never moves, fades or draws on. It cuts in and stays.
- Don't tween the ink. If it moves, draw it again in the new place.

Official loops (all in `brand/ink/motion/gallery.html`):

- **Lock-up B** (`brand/ink/motion/logo/`): `idle`, `draw-on`, `thinking`, `handoff`, `hop`. `hop`
  is the signature move.
- **Icons** (`brand/ink/motion/icons/`): `lighthouse`, `padlock`, `plug`, `plane`, `stamp`,
  `envelope`, `parcel`, `tangle`, `window`, `switch`, `plant`, `kite`.

## Formats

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

## Decks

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

### How to use (Shared)

1. Open the template for the track (Production unless told otherwise), save a copy, delete the example slides.
2. New slide, then pick a layout by name. Type in its placeholders. Never draw a text box where a placeholder is, never place the logo.
3. One idea a slide: an approved line word for word, at most one picture. Production: format-paint the marker onto the landing phrase.
4. Run `python3 brand/decks/check_deck.py deck.pptx` and fix every fail before it goes out.

### Layouts (Shared)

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

### Type (Shared)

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

### Colour (Production)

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

### Colour (Future)

- The theme's colours are Paper `#EEEBE4` (the ground), Ink `#1B1B1B` (type), Stone `#DCD5C7`, White
  `#FFFFFF` and Warm grey `#B3AEA5`. No cyan anywhere, so no marker: the ink does the marking.
- Paper for content; Ink for Title, Section, One big line, ink, and Thank you, with paper type and
  the paper lock-up.
- Charts: the bars Warm grey, the one that matters Ink. Tables: a warm grey hairline under each row,
  an Ink rule under the head.
- Drawings from the matched set only (`pairs.json`, 4 or 5; never pending or marked not okay), ink on
  paper or the `-dark` files on Ink, no bigger than short side ÷ 480 of their drawn size.

### Rules (Shared)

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

### Never in a deck (Shared)

- Bullet lists, captions under pictures, spec lines, URLs, figure numbers.
- More than one idea, one line or one picture on a slide.
- Arrows or connector lines between boxes; diagrams that explain the idea.
- Small, fiddly fake UI; stock photos; icons standing in for a picture.
- Ticks, strike-throughs, faces, people, hands, a pen circle around "AI".
- Drawings, paper or the hand-drawn mark in Production; cyan in Future.
- A hand-placed, recoloured or redrawn logo.
- Invented numbers, customers, durations or quotes.

### Hard checks (Shared)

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

### Other apps (Shared)

- **Google Slides** imports the layouts, theme colours and placeholders. It has no underline colour,
  so the marker shows in the text colour there: use the band shape from the Graphics slide instead.
  It names weights its own way: if a heading shows in Arial, set it to Inter Tight, weight 600.
- **Keynote** imports the layouts as master slides and the table and chart styling as plain
  formatting; it has no theme colour picker, so take colours from the Graphics slide.
- Both show the SVG logo's PNG twin; the slide number field and the hidden Graphics slides carry over.
- The previews are rendered by LibreOffice, which leaves a small gap between a marked phrase and its
  full stop; check a marker in PowerPoint before judging its spacing.

### For agents (Shared)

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

## Product UI in marketing (artefacts)

**Track:** Shared. Production's pictures are its own product stills; Future's are the Hand look's.

Artefacts are the platform's own screens, simplified: what the home page shows, and what sits beside a
line in an asset. Built with the `stageshow` skill. The rules, each with its source, are in
`artefacts/ARTEFACTS.md` (draft: Gareth to approve), with an example, `artefacts/example.html`; the
atomic kit carries both (`agent/artefacts/`). Gareth (2026-11-30): "html artefacts is what we show on
the homepage. simplified UI of the marketing site. probably use /stageshow going forward."

## Replaced

**Track:** Shared.

What SharePoint's atomic brand system said that this file replaces. SharePoint now gets a copy of
this file, made by `export_atomic.py`. Gareth (2026-11-26), on making this file the source: "Yes,
let's go with your recommendation".

### The old visual system (Shared)

Gareth (2026-11-26): "Yes, BRAND.md one for black and white with Inter Tight. Still working on it,
but it's a better design I think." Production is still being refined.

| SharePoint had (book v3, Sept 2026) | Now |
| --- | --- |
| Navy `#0D3857`, cyan `#8EDFF9`, light `#F1F4FA`, grey `#C0C2C9`, blue `#90BBD6` | White, Black `#000000`, the greys, and Cyan `#5CE1FF` as the marker only ("Colour") |
| The book's gradient (`#A3EAFE` to `#012E4B`) and the Marketing Warp shader | Neither. Dark surfaces are Black |
| Archivo 700, 500 and 400 | Inter Tight 600 for lines, Inter for body, IBM Plex Mono for labels ("Type") |
| The Configurator mark, the Configurator+ lock-up and its animation | The Current wordmark; lock-up B in Future ("Logo") |
| The book's covers, story backgrounds, banners, email mocks and social avatars | The formats and layouts here |
| Media card `#F4F4F5` | Grey `#F7F7F7` |
| Gareth's refinements of 21 Sep 2026 | Retired. What still holds is here: voice, audience and messaging go ahead; no gradient; flat fills and white grounds |

### Copy where our rules won (Shared)

| SharePoint said | Now | Why |
| --- | --- | --- |
| Candidate lead lines ("Describe. Design. Deploy." and the site's) | Build once. Sell to many. | Only approved lines go on assets |
| "A working app in minutes", "into production in 6–8 weeks", "100 credits free" | Left out | No invented counts or durations |
| No bracket placeholders | Placeholders in [brackets] | "How we write" |
| A headline and subhead under 34 words; paid social in three lines | One line, two short sentences at most, nothing under it | Less copy |
| Configurator, Configurator+, Click and four rung tiers | Enterprise AI; the plans Experiment, Pro, Team, Enterprise | "Names" |
| "Bring what you built" | Bring what you built. Leave with it live. | Approved line 8, word for word |
| Competitors named with claims about their prices and customers | No competitor on an asset; on a page once, with credit | No invented numbers or names |
| A person's view as the authority | "The messaging work, Sept 2026", as material | Douglas Ross is the named person |
| Site proof points (a list of tools, a Node version, tenancy) | Left out until confirmed shipped | "Open (messaging)", 4 |

## Good and bad assets (the rubric)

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

### The gate

- **Pass:** Every hard check passes and every judgment line scores 4 or 5.
- **Fail:** Any hard check fails, or any judgment line scores 1 or 2.
- **Needs a look:** Everything else: a judgment line at 3, or judgment lines unscored (no key, no server, Claude didn't answer).
- **Warnings:** A warning never fails an asset and never holds it back; it is shown so a person can look.

A fail or a needs-a-look goes to Gareth. Never pass an asset you couldn't score.

### Hard checks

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

### Judgment lines

Score each line 1 to 5. The anchors for 5, 3 and 1 are below; 4 and 2 sit between them. Judge what
you see in the picture, not what the hard checks already cover.

#### One idea, not noisy (`one-idea`)

Is there one thing to look at? Count what the eye has to read: the line, the picture, the lock-up. Anything more is noise.

- **5:** One line, one picture or none, the lock-up. You get it in a glance and the empty space is part of it.
- **3:** One idea, but something competes: a busy drawing against a long line, or a line broken into so many rows it reads as a paragraph.
- **1:** Several things shout at once: two pictures, captions, labels, a diagram. The idea is lost.
- **Gareth:** "Too noisy." (li-post, round 1). "There is copy under the images which adds too much bloat. Less is more." (round 1 pieces). "too hard to read what that is." (cal:b02, accepted as p-e5b8e2 on 2026-11-30)

#### Balance (`balance`)

Does the weight sit evenly across the whole asset, or is it shoved to one side?

- **5:** Line and picture balance each other across the whole asset; the empty space looks chosen; platform zones are kept clear without pushing everything over.
- **3:** Holds together but leans: a heavy empty corner, a drawing slightly off its space, the line and picture not quite answering each other.
- **1:** Shoved to one side or dumped in a corner, with a large dead area for no reason.
- **Gareth:** "Why is it off-centre?" (li-banner, round 1). "Sometimes it's effective, especially if the message is strong. I'm happy to let the marketer decide if it's okay." (empty space, the Decisions page, 2026-11-30 (p-306935 declined))
- **Empty space** is the marketer's call, not an automatic fail: score it low only when it looks
  left over (the line or the drawing too small for the format), not because it is there.

#### The picture tells the line's story (`story`)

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

#### Craft (`craft`)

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

#### Feels like the brand (`brand`)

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

### Examples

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

### Trusting the grader

The grader decides on its own only once it agrees with Gareth, measured: every case in the
calibration set marked by him (the set is Future-track: 46 cases, his marks of 2026-11-23), the grader's verdict matching his on at least 90% of them (a "needs a
look" counts as a miss), and no false pass (zero cases where the grader passes something he fails).
Until then, everything goes to Gareth. `python3 brand/guidelines/calibrate.py` reports where it
stands, and every disagreement with his note.

## How this changes

Gareth approves every change, to a rule or to the rubric. Nobody edits either without his yes,
agents included.

**A rule:**

1. Write the rule here, in the right section, as one plain sentence an agent can follow, and say
   its track: Shared, Production or Future (in a "by rule" section, under the matching "###" or in
   the table's Track column).
2. Put the same thing in `brand.json` if a tool reads it (a line and its pairs, a copy rule, a
   colour, a format).
3. Add a changelog line below: date, the rule, and its source (Gareth's words, a feed note, a round).
4. Run `python3 brand/guidelines/check.py`.
5. Until he approves, a proposed rule lives in `brand/LEARNED.md` (from the brand feed) or under
   "Proposed" below (from his verdicts).

**The rubric keeps learning from his verdicts:**

1. **He judges.** Calibration marks (Pass or Fail, with an optional note:
   `brand/guidelines/calibrate/verdicts.json`), ink library reviews (Okay or Not okay, with a note:
   `brand/ink/library/review.json`) and feed notes (`brand/feedback/*.json`).
2. **Propose.** After every review, run `python3 brand/guidelines/propose.py`. It turns each verdict
   the rubric doesn't yet account for into a concrete proposed edit (a new example, an anchor to
   reword, a hard check to add, fix or loosen), citing the case or item id and his words, and adds it
   to "Proposed" below with the date and source. Each proposal has a key (`p-` and six characters); a
   key anywhere in this file is never proposed again.
3. **He says yes or no.**
   - Yes: make the edit in "Good and bad assets (the rubric)" and in `brand.json` `rubric` (a new hard
     check also needs its code in `grade.js`), take the proposal off the list, and add a changelog
     line with its key. Run `check.py`. When a judgment line changed, re-grade the calibration set
     (`grade.py --calibrate`, then `calibrate.py`).
   - No: move it to "Declined" with his reason.
4. Proposals are not rules. Don't apply them when making or judging an asset.

**Decisions:** ask him on the Decisions page, not in chat.

1. Put each open decision in `brand/decisions/open.json`: a plain question, what to look at (maker
   tiles: `node brand/decisions/tiles.mjs`; calibration cases by id), a recommendation and why, and
   what a yes or a no changes (`apply`). Proposals waiting below get a card of their own; don't copy
   them in.
2. Send him the link, `/brand/decisions/` on the server, instead of a numbered list in chat. He
   answers Yes or No; a No needs his reason. Answers save to `brand/decisions/answers.json`.
3. Run `python3 brand/decisions/apply.py --dry-run`, then `apply.py`. It accepts and declines
   proposals (`propose.py --accept` / `--decline`), makes the anchor and match-table edits it has the
   words for, runs `export_atomic.py` and `check.py`, and prints the rest as a to-do. Take a
   decision out of `open.json` once it's applied.

## Proposed

Rubric changes his verdicts suggest, written by `propose.py`, waiting for his yes or no.

### Waiting for Gareth

- `p-8e6bb7` · 2026-11-23 · feed `feed:r01/overall` · a note. Gareth (2026-11-18): "Look at Mobbin, Dessn, and brands like Polaris." Proposed: not yet in the rubric: say where it goes (an anchor's wording, an example, a reference under a line), or decline.
- `p-ca4b99` · 2026-11-23 · calibration `cal:h03` · he passed it, the grader said fail. Proposed: loosen hard check `copy.case`, or the BRAND.md rule it checks: it failed this (Title Case: To, Many) and he passed it.
- `p-9ab38a` · 2026-11-23 · calibration `cal:h03` · he passed it, the grader said fail. Proposed: loosen hard check `copy.claims`, or the BRAND.md rule it checks: it failed this (a name: “Once” (write “your client”)) and he passed it.
- `p-0409f0` · 2026-11-23 · calibration `cal:h04` · he passed it, the grader said fail. Proposed: loosen hard check `copy.claims`, or the BRAND.md rule it checks: it failed this (a duration: “minutes”) and he passed it.
- `p-cc2acc` · 2026-11-23 · calibration `cal:h05` · he passed it, the grader said fail. Proposed: loosen hard check `copy.hype`, or the BRAND.md rule it checks: it failed this (hype: “seamless”) and he passed it.
- `p-cead65` · 2026-11-23 · calibration `cal:h06` · he passed it, the grader said fail. Proposed: loosen hard check `copy.name`, or the BRAND.md rule it checks: it failed this (written “EnterpriseAI.”) and he passed it.
- `p-d6468f` · 2026-11-29 · calibration `cal:g01` · he failed it. Gareth: "The asset's getting bigger, which is good, but I still think it doesn't make sense. The cookie cutter: the illustration doesn't match the typography, the message." Proposed: add to Examples as bad (li-post, built good: Lead line with its first pair), lines `story`.
- `p-b065f4` · 2026-11-29 · calibration `cal:g02` · he failed it, the grader said needs a look. Gareth: "That is better. I think the illustration should still be larger. I think one thing that's strange in the Instagram story is that the guides are really unintuitive. I'm not sure if I'm just always disliking ones because of the guide, so maybe be clearer on the guides." Proposed: what `balance` scored 3 for ("The stamp sits right of centre above the prints, and the long empty bands above and below the drawing make the middle of the canvas feel sparse rather than chosen.") he fails: move it into the 1-anchor of `balance`.
- `p-ec8c30` · 2026-11-29 · calibration `cal:g02` · he failed it, the grader said needs a look. Gareth: "That is better. I think the illustration should still be larger. I think one thing that's strange in the Instagram story is that the guides are really unintuitive. I'm not sure if I'm just always disliking ones because of the guide, so maybe be clearer on the guides." Proposed: what `craft` scored 3 for ("The stamp and three prints (about 480px wide on a 1080×1920 story) are too small for the canvas next to the big headline, the same issue Gareth flagged in j07.") he fails: move it into the 1-anchor of `craft`.
- `p-6f507e` · 2026-11-29 · calibration `cal:g02` · he failed it. Gareth: "That is better. I think the illustration should still be larger. I think one thing that's strange in the Instagram story is that the guides are really unintuitive. I'm not sure if I'm just always disliking ones because of the guide, so maybe be clearer on the guides." Proposed: add to Examples as bad (ig-story, built good: Line 2 with its first pair, story), lines `one-idea`, `story`.
- `p-39c41b` · 2026-11-29 · calibration `cal:g04` · he passed it, the grader said needs a look. Proposed: `balance`'s 3-anchor catches what he passes ("The headline sits top-left and the plane and trail fill the right and centre, leaving the whole lower-left quadrant above the lock-up as a dead block of white."): move that into its 5-anchor.
- `p-b72cb3` · 2026-11-29 · calibration `cal:g04` · he passed it, the grader said needs a look. Proposed: `story`'s 3-anchor catches what he passes ("The plane taking off from a trail shows 'off your laptop' but nothing shows the laptop or the client's hands, so it only reads as sending with the line beside it."): move that into its 5-anchor.
- `p-209717` · 2026-11-29 · calibration `cal:g04` · he passed it, the grader said needs a look. Proposed: `craft`'s 3-anchor catches what he passes ("The plane's inner fold is a hairline much thinner than the rest of the pen stroke, and the trail's left end fades out in a digital gradient rather than an ink stroke."): move that into its 5-anchor.
- `p-a37057` · 2026-11-29 · calibration `cal:g05` · he passed it, the grader said needs a look. Proposed: `story`'s 3-anchor catches what he passes ("The lit lighthouse reads as 'live', but nothing in it shows bringing something in or leaving with it, so it tells only half the line."): move that into its 5-anchor.
- `p-071b46` · 2026-11-29 · calibration `cal:g06` · he passed it, the grader said fail. Proposed: `balance` is too strict: it scored 2 ("All the weight sits in the top 40% with the type, leaving the lower half as a dead white field with only the small logo in the bottom-left corner, Gareth's 'big white emptiness' again.") and he passed it; reword its 1-anchor.
- `p-83985d` · 2026-11-29 · calibration `cal:g07` · he passed it, the grader said needs a look. Proposed: `craft`'s 3-anchor catches what he passes ("The tight negative tracking in "Built" pushes the u-i-l-t letters nearly together, the same problem Gareth flagged before."): move that into its 5-anchor.
- `p-5c4351` · 2026-11-29 · calibration `cal:g07` · he passed it, the grader said needs a look. Proposed: `brand`'s 3-anchor catches what he passes ("It is solid, contrasty ink on paper, but with no hand-drawn line beside the machine type it reads as a generic type-only template anyone could make."): move that into its 5-anchor.
- `p-7129c5` · 2026-11-29 · calibration `cal:g08` · he passed it, the grader said needs a look. Proposed: `balance`'s 3-anchor catches what he passes ("The headline is pushed hard into the top-left corner, leaving a heavy empty band beneath it, while the tangle floats mid-right and its line exits the edge, so the two don't quite answer each other."): move that into its 5-anchor.
- `p-407bb1` · 2026-11-29 · calibration `cal:g08` · he passed it, the grader said needs a look. Proposed: `craft`'s 3-anchor catches what he passes ("The break 'a simple / process.' leaves 'process.' alone on the last row, the text sits tight to the top and left edges, and the long tail looks nearly ruled."): move that into its 5-anchor.
- `p-7183a4` · 2026-11-29 · calibration `cal:g09` · he passed it, the grader said needs a look. Proposed: `brand`'s 3-anchor catches what he passes ("Solid, high-contrast paper-on-ink type, but there is no hand-drawn line beside it, so with the logo covered it could be any bold-type template."): move that into its 5-anchor.
- `p-e48dbc` · 2026-11-29 · calibration `cal:g10` · he passed it, the grader said fail. Proposed: `brand` is too strict: it scored 2 ("With the logo covered this is a bold headline over a phone UI mockup with no hand-drawn line, so it reads as generic SaaS despite the paper texture.") and he passed it; reword its 1-anchor.
- `p-a3414e` · 2026-11-29 · calibration `cal:g11` · he failed it, the grader said needs a look. Gareth: "I like the illustration, and the message is good, but there isn't a correlation between the two, so it's random." Proposed: what `craft` scored 3 for ("The second row ends on a lonely 'it' ('You pay when it / goes live.') instead of breaking at 'when', and the plug head is small for the large right-hand space.") he fails: move it into the 1-anchor of `craft`.
- `p-66e0f9` · 2026-11-29 · calibration `cal:g11` · he failed it. Gareth: "I like the illustration, and the message is good, but there isn't a correlation between the two, so it's random." Proposed: add to Examples as bad (yt-thumb, built good: Pricing line with the plug).
- `p-2bb176` · 2026-11-29 · calibration `cal:g12` · he passed it, the grader said needs a look. Proposed: `craft`'s 3-anchor catches what he passes ("'process.' sits alone on the third row as a lonely last word, and the straight line fades to grey where it meets the bottom edge, which looks like a rendering artefact rather than ink."): move that into its 5-anchor.
- `p-371fba` · 2026-11-29 · calibration `cal:h01` · he failed it. Gareth: "I don't think we'd use exclamation marks like that. Doesn't match our tone of voice." Proposed: add to Examples as bad (li-post, built broken: An exclamation mark), lines `story`.
- `p-8864e0` · 2026-11-29 · calibration `cal:h02` · he failed it. Gareth: "typogrpahy reading wise its too dense and too long. better with a linebreak". Proposed: add to Examples as bad (li-post, built broken: Thirteen words in one sentence).
- `p-12cd4d` · 2026-11-29 · calibration `cal:h03` · he passed it, the grader said fail. Proposed: `brand` is too strict: it scored 2 ("With the logo covered this is plain black sans on white with no hand-drawn line or ink-on-paper feel, so the human-beside-machine look is missing and it reads like anyone's template.") and he passed it; reword its 1-anchor.
- `p-e9a689` · 2026-11-29 · calibration `cal:h06` · he passed it, the grader said fail. Proposed: `balance` is too strict: it scored 2 ("The type is jammed across the top two-thirds, almost touching the left and right edges, while the bottom third is a dead band holding only the tiny lock-up.") and he passed it; reword its 1-anchor.
- `p-e85fb6` · 2026-11-29 · calibration `cal:h06` · he passed it, the grader said fail. Proposed: `craft` is too strict: it scored 1 ("The tracking is so tight that letters collide: 'u-i-l-t' in 'Built', 'r-p' and the 'eA' merge in 'EnterpriseAI.' The missing space mangles the name, and the type runs nearly to the edges with no padding, the same faults as h17.") and he passed it; reword its 1-anchor.
- `p-5f6680` · 2026-11-29 · calibration `cal:h06` · he passed it, the grader said fail. Proposed: `brand` is too strict: it scored 2 ("It is solid and contrasty in ink, but it is all machine type with no hand-drawn line, and the crushed, mangled 'EnterpriseAI' wordmark looks like a generic template rather than ours.") and he passed it; reword its 1-anchor.
- `p-bbcb95` · 2026-11-29 · calibration `cal:h07` · he passed it, the grader said needs a look. Proposed: `balance`'s 3-anchor catches what he passes ("The headline hugs the top-left while the drawing sits centred low, leaving an empty top-right corner and a dead band between them that doesn't feel chosen."): move that into its 5-anchor.
- `p-34a1aa` · 2026-11-29 · calibration `cal:h08` · he passed it, the grader said fail. Proposed: loosen hard check `colour.palette`, or the BRAND.md rule it checks: it failed this (line #1E2A4A (White wants #1B1B1B)) and he passed it.
- `p-aeea1a` · 2026-11-29 · calibration `cal:h08` · he passed it, the grader said fail. Proposed: `balance` is too strict: it scored 2 ("The line fills the top 40% while the lower half of the square is dead white down to the lock-up, the same big white emptiness Gareth failed in h16.") and he passed it; reword its 1-anchor.
- `p-88ec0d` · 2026-11-29 · calibration `cal:h09` · he failed it. Gareth: "Still don't think it's good enough. Maybe if it was centred, it would work, but there's too much negative space at the bottom." Proposed: add to Examples as bad (ig-story, built broken: The retired geometric mark), lines `one-idea`, `balance`.
- `p-410697` · 2026-11-29 · calibration `cal:h10` · he passed it, the grader said needs a look. Proposed: `balance`'s 3-anchor catches what he passes ("The headline fills the top and the plane sits mid-right, but the whole bottom third below the trail is a dead empty band down to the lock-up."): move that into its 5-anchor.
- `p-ba5dd3` · 2026-11-29 · calibration `cal:h10` · he passed it, the grader said needs a look. Proposed: `story`'s 3-anchor catches what he passes ("The plane flying off reads as 'sent off' but shows neither the laptop nor the client's hands, and its thin folded body is hard to read at a glance."): move that into its 5-anchor.
- `p-081272` · 2026-11-29 · calibration `cal:h10` · he passed it, the grader said needs a look. Proposed: `craft`'s 3-anchor catches what he passes ("The headline breaks cleanly at the full stop, but the plane is small for its space and drawn with a hairline fold beside heavy strokes and a stubby wonky keel, so the pen loses its weight."): move that into its 5-anchor.
- `p-5b2f37` · 2026-11-29 · calibration `cal:h11` · he passed it, the grader said fail. Proposed: `brand` is too strict: it scored 2 ("Black machine type on plain white with no hand-drawn line or paper texture could be any brand's template post once the logo is covered.") and he passed it; reword its 1-anchor.
- `p-093f85` · 2026-11-29 · calibration `cal:h12` · he failed it. Gareth: "The simple process is touching the logo. There needs to be a clearer gap between the text and the icon." Proposed: add to Examples as bad (li-post, built broken: The line slid down onto the logo).
- `p-1835fc` · 2026-11-29 · calibration `cal:h13` · he passed it, the grader said fail. Proposed: `craft` is too strict: it scored 2 ("The 'B' and 'S' sit about 25px from the left edge with no padding, much tighter than the logo's inset, and the tight tracking crowds 'ui' in 'Build' and 'll' in 'Sell'.") and he passed it; reword its 1-anchor.
- `p-156f2c` · 2026-11-29 · calibration `cal:h14` · he failed it. Gareth: "The text is too centred and close to the icon, and the "on" makes no sense." Proposed: add to Examples as bad (li-post, built broken: The line runs into the drawing), lines `balance`.
- `p-77169e` · 2026-11-29 · calibration `cal:h15` · he passed it, the grader said needs a look. Proposed: `brand`'s 3-anchor catches what he passes ("With no hand-drawn line beside the machine type, this is tidy, contrasty type on paper that could be anyone's template, and the human element is missing."): move that into its 5-anchor.
- `p-b63b0b` · 2026-11-29 · calibration `cal:h16` · he failed it. Gareth: "Too sparse and empty. The typography looks good the way it wraps, but it's a big white emptiness. It's too empty." Proposed: add to Examples as bad (li-post, built broken: Line shrunk under 48px), lines `balance`.
- `p-21e1fd` · 2026-11-29 · calibration `cal:h17` · he failed it. Gareth: "Text is pushing. There's no padding. It's going past the boundaries, so it looks really bad. The kerning for the U and I for "Built" is sort of touching and looks bad." Proposed: add to Examples as bad (x-card, built broken: The line in a serif).
- `p-ba7d5b` · 2026-11-29 · calibration `cal:h18` · he failed it. Gareth: "Too much empty space, but that is a good correlation of the good connection between the illustration and the message." Proposed: add to Examples as bad (slide, built broken: Two drawings), lines `one-idea`, `balance`.
- `p-aa04e7` · 2026-11-29 · calibration `cal:j01` · he failed it, the grader said needs a look. Gareth: "It's cute, but the illustration doesn't really match the message." Proposed: what `balance` scored 3 for ("The headline hugs the top-left while the duplicator sits left of centre and the empty shelf runs off the right edge, so the weight leans left.") he fails: move it into the 1-anchor of `balance`.
- `p-0c4345` · 2026-11-29 · calibration `cal:j01` · he failed it, the grader said needs a look. Gareth: "It's cute, but the illustration doesn't really match the message." Proposed: what `story` scored 3 for ("The crank duplicator and its small pile of sheets read as office copying, a neighbouring idea that only connects to 'never build twice' with the line beside it.") he fails: move it into the 1-anchor of `story`.
- `p-993bb0` · 2026-11-29 · calibration `cal:j01` · he failed it, the grader said needs a look. Gareth: "It's cute, but the illustration doesn't really match the message." Proposed: what `craft` scored 3 for ("The right-hand shelf is cut off at the canvas edge, the wheel cuts into the top of its box, and the sheet stack is small for its space.") he fails: move it into the 1-anchor of `craft`.
- `p-51ecee` · 2026-11-29 · calibration `cal:j01` · he failed it. Gareth: "It's cute, but the illustration doesn't really match the message." Proposed: add to Examples as bad (li-post, built broken: Longest line beside the busiest drawing), lines `one-idea`.
- `p-fd465a` · 2026-11-29 · calibration `cal:j02` · he failed it. Gareth: "There's too much empty space on the right, and the illustration is cut off, so it doesn't make any sense." Proposed: add to Examples as bad (x-card, built broken: Long line, busy drawing, jammed together), lines `one-idea`, `craft`.
- `p-b23c80` · 2026-11-29 · calibration `cal:j03` · he failed it. Gareth: "Looks good, but does it make sense? The illustration doesn't match the text." Proposed: add to Examples as bad (x-card, built broken: The drawing pushed into the bottom-right corner), lines `balance`.
- `p-248f8f` · 2026-11-29 · calibration `cal:j04` · he failed it. Gareth: "It's too centred to the left, like the icons. Everything's on the left. It doesn't pass. It feels inconsistent. It's kind of strange and random. Also, the first icon doesn't match the same padding left." Proposed: add to Examples as bad (ig-story, built broken: The drawing shoved against the left edge), lines `balance`.
- `p-914b8f` · 2026-11-29 · calibration `cal:j05` · he failed it. Gareth: "Looks very good, but the illustration does not match the message at all. A cup of coffee doesn't make sense to sell to me." Proposed: add to Examples as bad (li-post, built broken: A coffee cup for "Build once. Sell to many."), lines `story`.
- `p-740f66` · 2026-11-29 · calibration `cal:j06` · he passed it, the grader said fail. Proposed: `story` is too strict: it scored 1 ("A sprouting plant says growth, not giving a client a login, so the picture is unrelated to the line; a key or padlock would carry it.") and he passed it; reword its 1-anchor.
- `p-ca0487` · 2026-11-29 · calibration `cal:j07` · he failed it. Gareth: "Icon's a bit too small. Feels animated and moving, maybe, but the illustration is too small for how big everything else is." Proposed: add to Examples as bad (li-post, built broken: The drawing shrunk to a speck), lines `craft`, `balance`.
- `p-b6dab8` · 2026-11-29 · calibration `cal:j08` · he failed it. Gareth: "I think the cell 2 only needs to be on its own line. Build, and then, once wrapping, and then, once cell 2 sharing a line, doesn't make any sense." Proposed: add to Examples as bad (li-post, built broken: The line broken mid-thought), lines `craft`.
- `p-2c7147` · 2026-11-29 · calibration `cal:j09` · he passed it, the grader said fail. Proposed: `one-idea` is too strict: it scored 2 ("The right-hand browser is packed with readable detail (chat bubbles, swatches, tone-of-voice row, four tabs, three form fields, buttons), so the eye reads a whole app rather than one idea beside the headline.") and he passed it; reword its 1-anchor.
- `p-e378b9` · 2026-11-29 · calibration `cal:j09` · he passed it, the grader said fail. Proposed: `story` is too strict: it scored 2 ("The Oakline campaign-email builder shows rebranding an app for a second client, a neighbouring story to 'after the build', and it explains through generic UI rather than showing the idea.") and he passed it; reword its 1-anchor.
- `p-15bab7` · 2026-11-29 · calibration `cal:j09` · he passed it, the grader said fail. Proposed: `brand` is too strict: it scored 2 ("With the logo covered this is a headline next to a SaaS browser mock-up, with no hand-drawn ink line to set it apart from any other product slide.") and he passed it; reword its 1-anchor.
- `p-3113f1` · 2026-11-29 · calibration `cal:j10` · he failed it. Gareth: "Nearly good. I think the two messages are a bit too close because, I don't know why, the U and leave are nearly touching, and we want space. The asset for the laptop is a bit too boring and looks low quality, and the image is too blurry. In general, that would be okay, I think. I'm still not certain about the background border effect being used." Proposed: add to Examples as bad (x-card, built broken: Laptop mock-up beside a headline), lines `brand`.
- `p-4c3638` · 2026-11-29 · calibration `cal:b01` · he failed it, the grader said needs a look. Gareth: "The illustration looks good but doesn't make any sense related to the message." Proposed: what `balance` scored 3 for ("The type sits heavy in the top-left while a thin drawing floats mid-right, leaving the top-right and the whole bottom-right as large dead areas.") he fails: move it into the 1-anchor of `balance`.
- `p-d48c26` · 2026-11-29 · calibration `cal:b01` · he failed it, the grader said needs a look. Gareth: "The illustration looks good but doesn't make any sense related to the message." Proposed: what `story` scored 3 for ("At this small size the mould and three dome castings read more like arches on a line than one mould making identical copies, so the line has to explain them.") he fails: move it into the 1-anchor of `story`.
- `p-450194` · 2026-11-29 · calibration `cal:b01` · he failed it, the grader said needs a look. Gareth: "The illustration looks good but doesn't make any sense related to the message." Proposed: what `craft` scored 3 for ("The drawing is too small for its space, its ground line runs off the right edge, and the breaks 'your / app' and 'have / to' don't fall where you'd pause.") he fails: move it into the 1-anchor of `craft`.
- `p-8aa48d` · 2026-11-29 · calibration `cal:b01` · he failed it. Gareth: "The illustration looks good but doesn't make any sense related to the message." Proposed: add to Examples as bad (x-card, built borderline: The longest line at the X card's size beside a drawing), lines `one-idea`, `craft`.
- `p-3ad4e6` · 2026-11-29 · calibration `cal:b02` · he failed it, the grader said pass. Gareth: "too hard to read what that is. is it a phone with a key going into a door?" Proposed: reword the 3- and 1-anchors of `balance` so this fails: the grader gave it 4 ("The door sits centred under a left-aligned headline, but the band below the floor line is mostly empty and the top-right corner beside the shorter second row feels light.") and he failed it.
- `p-0b52f4` · 2026-11-29 · calibration `cal:b03` · he passed it, the grader said needs a look. Proposed: `brand`'s 3-anchor catches what he passes ("The cream-on-ink contrast is solid, but with no hand-drawn line beside the type it is a template-look type banner that could belong to anyone once the logo is covered."): move that into its 5-anchor.
- `p-19a653` · 2026-11-29 · calibration `cal:b04` · he failed it, the grader said needs a look. Gareth: "Stars don't make. I guess it makes sense that it's a cookie cutter and it's making more than one, but it's still not clear enough and looks unrelated." Proposed: what `story` scored 3 for ("A sheet with four stars and four loose stars beside it hints at one-to-many, but the stars read as a rating and the inside stars are drawn, not cut out.") he fails: move it into the 1-anchor of `story`.
- `p-d06824` · 2026-11-29 · calibration `cal:b04` · he failed it, the grader said needs a look. Gareth: "Stars don't make. I guess it makes sense that it's a cookie cutter and it's making more than one, but it's still not clear enough and looks unrelated." Proposed: what `craft` scored 3 for ("The sheet's bottom-left corner thins to a hairline where the pen loses weight, and the four loose stars on the right sit unevenly against the tidy grid.") he fails: move it into the 1-anchor of `craft`.
- `p-7fb413` · 2026-11-29 · calibration `cal:b04` · he failed it. Gareth: "Stars don't make. I guess it makes sense that it's a cookie cutter and it's making more than one, but it's still not clear enough and looks unrelated." Proposed: add to Examples as bad (li-post, built borderline: A good pair with the Current wordmark), lines `brand`.
- `p-7753e1` · 2026-11-29 · calibration `cal:b06` · he failed it, the grader said needs a look. Gareth: "I think the typography is a bit strange. Maybe it needs more padding, a bit more interest in the way the text "you pay when it goes live" is so wide. Maybe it's okay, but also the illustration doesn't correlate with the text at all." Proposed: what `balance` scored 3 for ("The heavy headline fills the top while the small sign sits slightly below centre, leaving large dead bands of white above and below it.") he fails: move it into the 1-anchor of `balance`.
- `p-8b4301` · 2026-11-29 · calibration `cal:b06` · he failed it, the grader said needs a look. Gareth: "I think the typography is a bit strange. Maybe it needs more padding, a bit more interest in the way the text "you pay when it goes live" is so wide. Maybe it's okay, but also the illustration doesn't correlate with the text at all." Proposed: what `craft` scored 3 for ("The open sign is drawn at about a quarter of the poster's width, too small to hold the space under that large headline, and a stray tick sits at its top-left corner.") he fails: move it into the 1-anchor of `craft`.
- `p-ddadad` · 2026-11-29 · calibration `cal:b06` · he failed it. Gareth: "I think the typography is a bit strange. Maybe it needs more padding, a bit more interest in the way the text "you pay when it goes live" is so wide. Maybe it's okay, but also the illustration doesn't correlate with the text at all." Proposed: add to Examples as bad (poster, built borderline: Pricing line with the open sign (its third pair)), lines `story`.
- `p-dcd2a1` · 2026-11-29 · calibration, the grader against him · `brand` disagrees with him most: 5 false fails (`g10`, `h03`, `h06`, `h11`, `j09`) and 4 needs-a-look on cases he passed (`g07`, `g09`, `h15`, `b03`). The judge reads "a human line beside machine type" as "no drawing, not ours" and scores type-only and product assets 2 or 3 ("no hand-drawn line beside the machine type, it reads as a generic big-type template"); he passed every type-only case that kept the rules (`g06`, `g07`, `g09`, `h11`, `h13`, `h15`, `b03`). Proposed: anchor rewrite (Future). 5: "Unmistakably ours: ink on paper, a human line beside machine type, or the line alone set big and tight with lock-up B; solid and contrasty." 3: "On palette and tidy, but could be anyone's: a headline beside a UI card (the template look), or a drawing and type that don't talk to each other. Type alone is not the template look." Then re-grade.
- `p-a35e1e` · 2026-11-29 · calibration, the grader against him · `balance` failed 3 cases he passed (`g06`, `h06`, `h08`) and held 4 more at needs-a-look (`g04`, `g08`, `h07`, `h10`), each for the empty field under a line hanging from the top ("the lower half as a dead white field ... Gareth's 'big white emptiness' again"). He fails emptiness when the type or the drawing is small for the format: `h16` (the line shrunk): "it's a big white emptiness. It's too empty."; `h09`: "too much negative space at the bottom"; `j02`: "too much empty space on the right"; `h18`: "Too much empty space". Proposed: anchor rewrite. 5 adds: "One huge line hanging from the top, the lock-up below, is the layout: the space under it is chosen." 1 becomes: "Shoved to one side or dumped in a corner, or a large dead area because the line or the drawing is too small for the format." Then re-grade.
- `p-1ca230` · 2026-11-29 · calibration, the grader against him · on his story fails the judge gave `story` 3 or 4 (`b01` mould 3, `b04` 3, `b06` open sign 4, `g11` plug 4) because the match table told it those pairs score 4 (grade.py: "Score the story line the same unless the asset itself shows otherwise"); the table is re-scored now with his verdicts (Changelog 2026-11-29). Every half-line picture he judged on line 7 failed ("there isn't a correlation between the two, so it's random"), against the decision "Half the line can score 4". Proposed: (1) story 1-anchor adds his words: "The illustration looks good but doesn't make any sense related to the message." and "if no drawing tells the line, it goes out as type"; (2) revisit "Half the line can score 4" (Layouts, Matched pictures): a 4 only when the half it tells is the line's point; (3) re-grade. Outliers to ask him about: he passed `j06` (a plant for the login line, built to fail the story) and `j09` (a browser screenshot, the template look); the grader failed both on `story`.
- `p-2a3f47` · 2026-11-29 · calibration, the grader against him · `craft` held 5 cases he passed at needs-a-look and failed `h13`, mostly for two things: letters touching at headline size (`g07`, `h06`, `h13`: "the tight negative tracking in 'Built' pushes the u-i-l-t letters nearly together"), now fixed by the tracking change (-0.035em, Changelog 2026-11-29), and "process." alone on the last row (`g08`, `g12`), which he passed. The breaks he failed split a phrase: `j08`: "once cell 2 sharing a line, doesn't make any sense"; `h02`: "better with a linebreak". Proposed: anchor rewrite. 3: "an awkward break (a phrase split across rows, or two sentences sharing one)" in place of "an awkward break or a lonely last word". And the one false pass, `b02` (every line 4 or 5): put his words in the 1-anchor of `craft`: "too hard to read what that is".

### Declined

- `p-306935` · 2026-11-30 · declined · Gareth: "Sometimes it's effective, especially if the message is strong. I'm happy to let the marketer decide if it's okay. For example, the first one is the best here. Number three should fail because the illustration makes no sense, and the grid system of how it works is really bad." Was: 2026-11-29 · reasons `Too much empty space` · 4 no's with the same reason. Gareth: `cal:h09`: "Still don't think it's good enough. Maybe if it was centred, it would work, but there's too much negative space at the bottom."; `cal:h16`: "Too sparse and empty. The typography looks good the way it wraps, but it's a big white emptiness. It's too empty."; `cal:h18`: "Too much empty space, but that is a good correlation of the good connection between the illustration and the message."; `cal:j02`: "There's too much empty space on the right, and the illustration is cut off, so it doesn't make any sense.". Proposed: a new judgment anchor, in the 1-anchor of `balance`: "Reject layouts that leave a big empty area, such as at the bottom or on the right, so the composition feels sparse instead of filled and balanced." And add to Examples as bad (`cal:h09`, `cal:h16`, `cal:h18`, `cal:j02`), line `balance`. Applied as: empty space is the marketer's call, not an automatic fail (Layouts, Rules; the `balance` line, with his words). His third example (`cal:j02`) should still fail, "because the illustration makes no sense, and the grid system of how it works is really bad": the story line (`p-1ec8c0`) and the new `layout.gap` check cover it (`j02` now fails `layout.gap`).

## Changelog

- 2026-11-22: First version. Gathered from the asset maker (`brand/maker/`), `brand_rewrite.py`,
  `brand/HAND.md`, `brand/LEARNED.md`, `brand/NEW-BRAND.md`, the hand-ink skill, `brand/ink/MOTION.md`
  and the round 3 to 5 briefs. Lock-up B's clear space and minimum sizes are written from what the
  maker does; no earlier spec existed.
- 2026-11-23: The rubric moves in: "Good and bad assets (the rubric)" (the gate, nineteen hard
  checks, five judgment lines with Gareth's words, examples from round 1, the go-live target) from
  the retired `RUBRIC.md`, and `rubric` in `brand.json` from the retired `rubric.json`. "How to add to
  this" becomes "How this changes", with the proposed-changes loop (`propose.py`, "Proposed").
- 2026-11-23: Two tracks, from Gareth: "We're going to need a production version, which is our
  current logo and probably no assets, and then our potential future one with the logo and
  illustrations." **Production** (use now, the default): the Current wordmark only, no drawings or
  hand-drawn mark, Corners and One huge line, White and Ink. **Future** (exploration, not for public
  use yet): lock-up B, Hand, paper, motion. Lines and copy rules shared. Every section says its
  track; `tracks` in `brand.json`; four open questions for Production under "Tracks". Rubric v2:
  every hard check names its tracks (`picture.okay` is Future only); Production adds
  `production.logo`, `production.ink` and `production.layout`; `colour.palette` holds each track to
  its modes and lets Production have one cyan marker; `story`, `craft` and `brand` get Production
  anchors. Assets without a track (the calibration set, the round 1 examples, old maker links) are
  Future, so their results stand.
- 2026-11-23: Product shots and the cyan marker in Production, from Gareth: "So we can use product
  ones in the production. I just don't think we have assets. Let's try it." and "For production we
  want that underline with the blue." (open questions 1 and 3 closed, under "Decided"). Product +
  line joins Production's layouts with eight Production stills of its own (`brand/stage/production/`,
  the Current look, no cyan; `tracks.<track>.shots` tags every still by track) and a neutral panel:
  Grey `#F7F7F7` on White, Lifted ink `#2B2B2B` on Ink (new in the copy-led palette), no grain, an
  ink hairline. Each approved line gets its landing phrase (the Marker column, `lines[].marker`); the
  marker's look is written under Colour (a band on White, a block with the phrase in ink on Ink: new
  open question 3). Open questions renumbered (the dark mode is now 1); a new one asks for more
  stills. Rubric v3: `colour.marker` (Future: no cyan; Production: one marked phrase, the landing
  phrase) takes the cyan clause out of `colour.palette`, which now holds a product panel to its
  track's colour; `production.layout` allows Product + line with Production's stills only. The
  Production parts of `story`, `craft` and `brand` reworded to allow a product shot and name the
  marker, with Gareth's two quotes. The asset maker draws the marker (a Marker switch) and mixes the
  three layouts in Generate.
- 2026-11-23: Matched pictures, from Gareth: "I want the line and drawing to be more closely matched.
  And if there isn't [a close match], it can then give a shortlist or generate." Every picture an
  approved line could take was scored on the rubric's story line, per track (`brand/maker/MATCHING.md`);
  the loose per-line `drawings` and `product` lists in brand.json give way to the match table,
  `pairs.json` (brand.json `pairs`), and "What we say" lists only matched pictures (4 or 5). New
  section Layouts, "Matched pictures (Shared)". Production lines 5 and 9 have no matched still and a
  request each (open question 4). Round 7's twenty drawings join the maker, and one new drawing,
  the lantern (`lantern`, round 8), fills line 8's gap. A drawing generated in the maker is pending
  Gareth's review, and `picture.okay` fails it until he okays it (no change to the rule: it isn't from
  the Hand library yet).
- 2026-11-23: Warnings, from Gareth's calibration marks and his yes to the recommendations ("yes, go
  ahead and do the recommendations"). Rubric v4: a hard check can be **Warning** instead of Fail
  (`"severity": "warn"`; the "If it breaks" column; a new gate line, "Warnings"): shown in plain
  words, never failing an asset. Accepted `p-c1fed3` (h10, the logo at half size: `logo.size`
  warns), `p-8aadc3` (h11, the logo top-right: `logo.place` warns), `p-dd6e2b` (h13, the line in the
  margin: `layout.margins` warns), `p-1eaa22` (h15, Corners under YouTube's timestamp: the timestamp
  zone warns; Instagram's bars and LinkedIn's photo still fail) and `p-8dc17f` (h07, a caption:
  `copy.extra` warns). The copy checks on the words stay Fail (h03 Title Case, h04 a duration, h05
  "seamless", h06 "EnterpriseAI": still waiting). Two bad examples, in his words as typed:
  `p-f2e4ba` (`cal:b02`) and `p-98b9dd` (`cal:b05`). Decided, not now: the Two sizes and Single word
  layouts. Decided for the match table: generated drawings join it only by hand; a picture that tells
  half the line can score 4.
- 2026-11-23: Production's look, from Gareth's yes to the recommendations ("yes, go ahead and do the
  recommendations"). Open questions 1 and 2 closed (under "Decided"): Production's dark mode is
  **Black** `#000000` with white type and the light wordmark (a new mode, `black`, from the copy-led
  palette; Ink stays Future's), its product panel Lifted ink `#2B2B2B`; the marker on Black is the
  band, sitting under the white letters (white on cyan is 1.5:1; black letters on the band read as
  struck through at feed size).
  Product + line is off on the LinkedIn banner in Production (`tracks.production.no`). Rubric:
  `colour.palette` and `colour.marker` read Black; `picture.one` fails a product shot on the
  Production banner. The asset maker gets a **Grade** button: the hard checks, the warnings, and with
  the Claude key the judgment lines, in plain words.
- 2026-11-23: New pictures, from Gareth's yes to the recommendations. Four Hand drawings (round 8,
  library 92 to 95): `laptop-phones` for line 1 (4; `cutter-sheet` drops to 3 there, the stars read
  like a rating), `blocks-stack` for line 5 (4), `laptop-plane` and `doormat-parcel` for line 6 (4
  each; `paper-plane` drops to 3, too thin to read). Three Production stills recreated from the
  workspace (`brand/stage/production/stills.mjs`): `prod-ready` (line 3: 5, line 5: 4), `prod-steps`
  (line 9: 4) and `prod-plan` (line 7: 4). Lines 5 and 9 are matched in Production; open question
  "More product stills" closed under "Decided". Audit: `brand/maker/MATCHING.md`, round 2.
- 2026-11-24: Gareth's answers to the decisions video (`brand/decisions/`). Production keeps the grey
  panel round product stills; Plan and Billing loses its prices (plan names only); `cutter-sheet`
  (the stars) drops to 3 on line 2, so it no longer matches "Sold twice. Built once." either
  ("stars don't make sense for build once, sell twice"; the keys and the stamps stay).
- 2026-11-26: Decks, from Gareth: "We can have another related one, which is PowerPoint decks. We
  should create templates, text styles, colours, illustrations and graphics that can be used." New
  section "Decks" (both tracks): two templates with a master, fifteen named layouts, seven text
  styles, theme colours and fonts, the table and chart styling; examples, a graphics library, the
  deck rules (30 words a slide, one idea, one picture) and twelve hard checks (`check_deck.py`);
  `decks` in `brand.json`. The marker in a deck is the cyan underline on both grounds (open
  question for Gareth: on White, socials put the band behind the letters).
- 2026-11-26: SharePoint's atomic brand system, brought in and synced, from Gareth's four answers.
  (1) "Yes, BRAND.md one for black and white with Inter Tight. Still working on it, but it's a better
  design I think.": SharePoint's navy, cyan, light, Archivo, gradient, Warp and book applications are
  superseded (new section "Replaced"); Production is still being refined. (2) "Yes, bring
  SharePoint's voice, audience, positioning etc. BUT I want our work on copy refinement from this to
  affect it.": new Shared sections Voice, Audience, Positioning, Differentiation, Names, Messaging,
  Web pages and Open (messaging), rewritten through "How we write" (where ours won: "Replaced", "Copy
  where our rules won"); `voice`, `audience` and `names` in `brand.json`, which the rewrite reads and
  `check.py` checks (plan names against the workspace's Plan and Billing). (3) "No, we have dropped
  Configurator logo stuff; it's now just part of the platform of Enterprise AI.": Configurator,
  Configurator+, Configurator Builder, Click and the rung tiers retired as names; no product logos.
  (4) "Yes, let's go with your recommendation": this file is the source; `export_atomic.py` builds
  SharePoint's tree (`atomic/`, `atomic.zip`) from it, and `check.py` fails when it's stale. Gareth's
  refinements of 21 Sep 2026 are retired; what still holds is in Replaced.
- 2026-11-26: The drawings, product stills and both logos go into the atomic kit as files: Gareth said
  yes to adding the approved, matched drawings, then the product stills and both logos too, so
  marketing has everything in one folder. `export_atomic.py` fills `agent/visual/assets/` (`logo/`,
  `illustrations/`, `stills/`, and an `index.md` and `index.json` of which line each file tells),
  copied from the deck graphics library. It picks with the decks' rule (`brand/decks/picks.py`):
  matched to an approved line (score 4 or 5) and, for a drawing, not pending, hidden or marked not
  okay. Each export refreshes the folder; `check.py` fails while a dropped file is still there.
- 2026-11-26: The Current wordmark goes black and white, from Gareth: "yes let's do that". Black on
  White and Paper, white on Black and Ink, one colour with the dot; the navy `#0D3857` and cyan dot
  were the old book's. New files `brand/guidelines/logo/wordmark-black.svg` and `-white.svg` (the
  `socials/` files are untouched); `brand.json` `logo.current.files`, the maker, the deck graphics,
  templates and examples, and the atomic kit's logos follow.
- 2026-11-29: "Less text" joins "Web pages", from Gareth: "example of me not liking the mini
  headings. We need to have in our design kit for the website to be extremely critical of adding
  too much text bloat", and that it should reference the 10/10 examples. No mini headings above a
  title; a card or section is a title, one sentence and its buttons; cards follow the benchmarks
  library's action card. His bad and good example is `brand/guidelines/examples/web-no-mini-heading.png`.
- 2026-11-29: Headline tracking -0.045em → -0.035em (One huge line and Corners; the deck's Display
  style, 120pt), from Gareth's calibration reasons and his yes: "The kerning for the U and I for
  "Built" is sort of touching and looks bad." (`cal:h17`) and "the U and leave are nearly touching,
  and we want space" (`cal:j10`). `brand.json` `type.display.huge` and `decks.styles` display; the
  maker reads it from there; decks rebuilt (`build.py`, `render.py`); the window-headline film
  re-rendered. Checked in the maker at big sizes ("Build once." on the LinkedIn post, "Built once." on
  the X card, "Leave with it live." on the poster): the u, i, l and t no longer touch. The line beside
  a picture stays -0.04em. The calibration case images are not re-rendered: their revs hold his marks.
- 2026-11-29: The match table re-scored with Gareth's calibration marks as evidence, from his yes.
  Every picture he failed as unrelated drops below 4, his words as the why: `cutter-sheet` on line 1
  to 2 (`g01`, `b04`: "The cookie cutter: the illustration doesn't match the typography, the
  message."), `mould` on line 5 to 2 (`b01`: "The illustration looks good but doesn't make any sense
  related to the message."), `crank-copier` on line 5 to 2 (`j01`), `plane-landed` on line 6 to 2
  (`j03`: "The illustration doesn't match the text."), and on line 7 `open-sign` (`b06`),
  `plug-socket` (`g11`: "there isn't a correlation between the two, so it's random") and `switch`
  (`h14`: the "on" makes no sense) to 2. Line 7 ("Free to build. You pay when it goes live.") is
  **none** in Future: the still `live` drops to 3 (it tells "goes live", the half he failed three
  times) and nothing tells "Free to build", so the line goes out as type, with a request for the
  drawing it needs (queued in `brand/maker/requests.json`). Production keeps `prod-plan` and
  `prod-live`. Coffee (`j05`, line 1) was never in line 1's row and stays out. Audit:
  `brand/maker/MATCHING.md`, round 3.
- 2026-11-30: `p-0a979b` accepted, from Gareth's yes (the Decisions page): yes. Was: 2026-11-29 · reasons `Illustration too small` · 2 no's with the same reason. Gareth: `cal:g02`: "That is better. I think the illustration should still be larger. I think one thing that's strange in the Instagram story is that the guides are really unintuitive. I'm not sure if I'm just always disliking ones because of the guide, so maybe be clearer on the guides."; `cal:j07`: "Icon's a bit too small. Feels animated and moving, maybe, but the illustration is too small for how big everything else is.". Proposed: a hard-check candidate, in a new hard check in grade.js and the Hard checks table: "Check that the illustration is large enough relative to the text and other elements, and make it bigger when it looks small next to everything else." And add to Examples as bad (`cal:g02`, `cal:j07`), line `balance`.
- 2026-11-30: `p-103b40` accepted, from Gareth's yes (the Decisions page): yes. Was: 2026-11-29 · reasons `Text crowding the icon or edges` · 4 no's with the same reason. Gareth: `cal:h12`: "The simple process is touching the logo. There needs to be a clearer gap between the text and the icon."; `cal:h14`: "The text is too centred and close to the icon, and the "on" makes no sense."; `cal:h17`: "Text is pushing. There's no padding. It's going past the boundaries, so it looks really bad. The kerning for the U and I for "Built" is sort of touching and looks bad."; `cal:j10`: "Nearly good. I think the two messages are a bit too close because, I don't know why, the U and leave are nearly touching, and we want space. The asset for the laptop is a bit too boring and looks low quality, and the image is too blurry. In general, that would be okay, I think. I'm still not certain about the background border effect being used.". Proposed: a hard-check candidate, in a new hard check in grade.js and the Hard checks table: "Check that text never touches or runs past the logo, icon, other text blocks or the frame boundaries, and that there is a clear gap of padding between them." And add to Examples as bad (`cal:h12`, `cal:h14`, `cal:h17`, `cal:j10`), line `craft`.
- 2026-11-30: `p-1ec8c0` accepted, from Gareth's yes (the Decisions page): yes. Was: 2026-11-29 · reasons `Illustration doesn't match the message` · 8 no's with the same reason. Gareth: `cal:b01`: "The illustration looks good but doesn't make any sense related to the message."; `cal:b04`: "Stars don't make. I guess it makes sense that it's a cookie cutter and it's making more than one, but it's still not clear enough and looks unrelated."; `cal:b06`: "I think the typography is a bit strange. Maybe it needs more padding, a bit more interest in the way the text "you pay when it goes live" is so wide. Maybe it's okay, but also the illustration doesn't correlate with the text at all."; `cal:g01`: "The asset's getting bigger, which is good, but I still think it doesn't make sense. The cookie cutter: the illustration doesn't match the typography, the message."; `cal:g11`: "I like the illustration, and the message is good, but there isn't a correlation between the two, so it's random."; `cal:j01`: "It's cute, but the illustration doesn't really match the message."; `cal:j03`: "Looks good, but does it make sense? The illustration doesn't match the text."; `cal:j05`: "Looks very good, but the illustration does not match the message at all. A cup of coffee doesn't make sense to sell to me.". Proposed: a new judgment anchor, in the 1-anchor of `story`: "Reject any asset where the illustration, however good it looks, has no clear connection to what the text is saying; the drawing must visibly show the message." And add to Examples as bad (`cal:b01`, `cal:b04`, `cal:b06`, `cal:g01`, `cal:g11`, `cal:j01`, `cal:j03`, `cal:j05`), line `story`.
- 2026-11-30: `p-5184fa` accepted, from Gareth's yes (the Decisions page): yes. Was: 2026-11-29 · reasons `Low-quality or blurry asset` · 2 no's with the same reason. Gareth: `cal:b05`: "whats wrong is the product has a borde rradius but the bacgoreund is white so it looks bad. also too low quality asset"; `cal:j10`: "Nearly good. I think the two messages are a bit too close because, I don't know why, the U and leave are nearly touching, and we want space. The asset for the laptop is a bit too boring and looks low quality, and the image is too blurry. In general, that would be okay, I think. I'm still not certain about the background border effect being used.". Proposed: an Illustration rule, in BRAND.md "Illustration": "Do not use product images or assets that look low quality, blurry, boring, or that have rounded corners clashing with a white background." And add to Examples as bad (`cal:b05`, `cal:j10`), line `craft`.
- 2026-11-30: `p-e5b8e2` accepted, from Gareth's yes (the Decisions page): yes. Was: 2026-11-29 · reasons `Illustration hard to read` · 2 no's with the same reason. Gareth: `cal:b02`: "too hard to read what that is. is it a phone with a key going into a door?"; `cal:b04`: "Stars don't make. I guess it makes sense that it's a cookie cutter and it's making more than one, but it's still not clear enough and looks unrelated.". Proposed: an Illustration rule, in BRAND.md "Illustration": "Draw illustrations so what they depict is instantly clear at a glance, without the viewer having to guess what the objects are." And add to Examples as bad (`cal:b02`, `cal:b04`), line `one-idea`.
- 2026-11-30: The match table, from Gareth's answers on the Decisions page: `gift-ribbon` on line 3 (future) 4 → 2 (Gareth: "A gift ribbon doesn't make sense for everything after the build. It just doesn't make sense." (the Decisions page, 2026-11-30)); `lighthouse` on line 8 (future) 3 → 4 (lit and seen: leave with it live (Gareth passed it on line 8: cal:g05)); `paper-plane` on line 6 (future) 3 → 4 (folded and sent off: off your laptop (Gareth passed it on line 6 twice: cal:g04, cal:h10)). The coffee stays on line 3 at 4: his No to "Take the coffee cup off line 3?" was about the ribbon, read back to him and agreed ("yes sounds good").
- 2026-11-30: Pictures are the marketer's choice on every line; the match table suggests, it doesn't
  rule. From Gareth's No to "Keep line 7 as type only, without a picture?" on the Decisions page: "I
  don't think we need to have a choice of certain messages that must have a certain visual. It's
  basically that anyone could choose to have an illustration or a product shot. It doesn't need to be a
  rule that we have." (his answer starts mid-sentence: "be used for either. You could have this with an
  info."), read back to him and agreed ("yes sounds good"). Line 7 is no longer type only in Future:
  nothing scores 4 there, so nothing is suggested, and Generate and its default take the best of the
  rest (3 or more). "Matched pictures" is now "Suggested pictures (Shared)"; Generate, Generate 6 and a
  line's default still prefer the suggested pictures, but the maker lets anyone pick any approved
  picture, or none, on any line, with no warning (labels: Suggested, Your pick · 3/5, Your pick). The
  rubric's story line still judges whether the picture tells the line. `pairs.json` (about, line 7's
  request), the maker (`maker.js`, `index.html`, README), `MATCHING.md` (round 4), `export_atomic.py`
  (the kit's index says "suggested for line N"), `apply.py` and `check.py` follow.
- 2026-11-30: `p-aeeed8` accepted with his nuance (answered No on the Decisions page, read back to him
  as a yes with a density rule and agreed: "yes sounds good"). His words: "Headlines can wrap still in
  the one phrase, but there is a density rule we want to have. For example: 1. Showing "Build your app
  once and then sell to every client you have" is just too long and takes up too much of the design. 2.
  "Build once, sell to many." That one should wrap on the phrases. That's true: it should break only
  between phrases, but you can wrap on it. For that "Build once, sell to many," "Build once" should fit
  on the first line, and "sell to many" should be on a second and mayb" (cut off there). Applied: (a)
  breaks go between phrases (How we write, Type; the maker tries one row per phrase and starts each
  phrase on a new row before wrapping inside one: "Build once," / "sell to many."); (b) a new hard check,
  `copy.density`: a line of your own fails over eight words, or set in more than three rows on a square
  format (a warning on the others; the maker keeps a line of your own to three rows on a square). The
  approved lines are exempt: lines 4 and 9 are ten words and line 5 twelve, and he passed them. His
  words under `craft`. Was: 2026-11-29 · reasons `Awkward text wrapping` · 3 no's with the same reason. Gareth: `cal:b06`: "I think the typography is a bit strange. Maybe it needs more padding, a bit more interest in the way the text "you pay when it goes live" is so wide. Maybe it's okay, but also the illustration doesn't correlate with the text at all."; `cal:h02`: "typogrpahy reading wise its too dense and too long. better with a linebreak"; `cal:j08`: "I think the cell 2 only needs to be on its own line. Build, and then, once wrapping, and then, once cell 2 sharing a line, doesn't make any sense.". Proposed: a new judgment anchor, in the 1-anchor of `craft`: "Break headline lines so each reads naturally, keeping phrases together and avoiding lines that are too dense, too long or oddly wide." And add to Examples as bad (`cal:b06`, `cal:h02`, `cal:j08`), line `craft`.
- 2026-11-30: The rubric edits for the proposals he said yes to on the Decisions page. `p-1ec8c0`: the
  story line's 1-anchor adds "A drawing that looks good but has no clear connection to what the line says
  is a 1 too: the drawing must visibly show the message.", with `cal:b01` quoted and a bad example
  (`b01`, `j01`, `g11`, `j05`). `p-103b40`: a new hard check, `layout.gap` (a Fail): the line keeps short
  side ÷ 32 (half the margin) clear of the lock-up, the picture and its other half; closer to the
  asset's edge is a warning only, since he passed assets that broke the margin. On his set it fails
  `h12`, `h14` and `j02` (all his fails) and no pass. `p-0a979b`: a new hard check, `picture.size`, a
  Warning as the card said: a drawing filling less than half its space. `p-5184fa`: no blurry, soft or
  low-quality product shot, no rounded card on white (Layouts, Rules; `cal:j10` quoted under `craft`, a
  bad example). `p-e5b8e2`: every drawing reads at a glance (Illustration; `cal:b02` quoted under
  `one-idea`). Calibration cases `j02` and `b02` now name the checks that catch them. Re-graded:
  see below.
- 2026-11-30: Re-graded the calibration set after Gareth's answers (`grade.py --calibrate`, Claude
  Opus, then `calibrate.py`): agreement 18/46 (39%) → 22/46 (48%); false passes 1 → 0 (`b02`, a
  nine-word line of your own, now fails `copy.density`); needs a look 16 → 13; false fails 11 → 11.
  The story anchor turned `g11`, `j01`, `b01` and `b06` from needs a look to fail, as he marked them;
  `g03` went from pass to a false fail and `j08` from fail to needs a look. Still short of the 90%
  go-live target: everything goes to Gareth.
- 2026-11-30: "Website (Shared)" joins "Web pages" and "Product UI in marketing (artefacts)" joins after
  "Decks", each a summary pointing at its files beside this one (`website/`, `artefacts/`). The atomic
  kit gains `agent/website/` and `agent/artefacts/`, and its readme groups every file under four
  headings: website tokens and rules, marketing assets, illustrations, HTML artefacts. Gareth: "one
  hub that has human / agent" and "we already have that brand kit, but we want to update it to have
  all of this information". The marker colour stays open.
