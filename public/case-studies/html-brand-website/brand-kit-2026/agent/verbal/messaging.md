# Messaging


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
