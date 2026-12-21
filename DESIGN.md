# Portfolio v4 (sketchbook) — DESIGN.md

Status: direction chosen by the user 2026-11-28 from five prototypes; built on branch
`feat/v4-sketchbook`. Living doc; update when a decision changes. The v3 spec this replaces
is in git history at `26262d9`.

## Problem & goals

v3 (calm editorial, Newsreader + forest green) was readable but the user found it too plain:
"way too simple, no creativity at all". The brief for v4: simple, but intriguing, "artistic or
funny or something that evokes emotions", and not something that looks generated.

Goal: the page reads as a page from the user's own notebook. The typed text is the résumé; the
blue pen is the user commenting on their own résumé.

Success looks like:
- A visitor can still find who Sambhav is, the résumé and a way to make contact within one screen.
- The whole page is about 2.5 screens on desktop.
- A visitor smiles at least once.
- Adding a job or a project is one HTML block, no new CSS.

## Non-goals / out of scope

- Photo, blog, "now" page, separate project pages.
- Dark theme or theme toggle.
- Any JavaScript. The page ships none, and a test enforces it.
- Scroll-triggered animation, flip cards, page-turn navigation, sound, visitor drawing. All were
  offered on 2026-11-28 and declined as "too much".
- A chatbot. The v2 widget went in v3 and its backend (`api/chat.js`, `vercel.json`) was deleted on
  2026-11-28; both are in git history at `9227deb`.
- Any framework or build step.

## Requirements & constraints

- Single `index.html`, no build, served statically by Vercel at sambhavshrestha.com.
- Content that must survive: 4 roles, 8 projects (the first 4 only at 430px and below, by the user's
  call on 2026-11-30 to shorten the phone page), 2 degrees, contact links, résumé link.
- Works at 390px with no horizontal scroll.
- External dependency: Google Fonts only (Courier Prime, Nanum Pen Script).
- Motion: one load animation (the underline under the name draws itself) and a hover response
  on the four link tags. Both are off under `prefers-reduced-motion`.

## Architecture

### Page structure (top to bottom)

| Section | Content | Component |
|---|---|---|
| Intro (`#top`) | Handwritten name with drawn underline, one-paragraph intro, four link tags (Résumé first, in yellow), waving stick figure. | `.intro`, `.links`, `.wave` |
| Work (`#work`) | Four rows: logo sticker, highlighted company + role, dates, one or two lines, pen note. | `.section` + `.job` + `.note` |
| Projects (`#projects`) | Eight sticky notes, 4 across: doodle, title (linked), tech, one line, pen note. Phones show the first four. | `.section` + `.wall` + `.card` |
| Education (`#education`) | Two rows, same component as Work. | `.section` + `.job` |
| Contact (`#contact`) | "say hi:", email, LinkedIn, GitHub. Shares the last row with Education. A labelled `<section>`, not a footer, so it stays a landmark inside `<main>`. | `.bye` |

### Components (reuse rule from `~/projects/CLAUDE.md`)

- **`.job`**: sticker | text block (`h3` with `<mark>`, `.meta`, description) and an optional
  `.note`. Used by all four Work rows and both Education rows.
- **`.note`**: pen annotation with a drawn arrow. Sits in the right margin on wide screens and
  tucks under the row at 1120px and below, and always in Education.
- **`.card`**: sticky note. Colour and tilt come from `:nth-child` rules, so a new project is one
  more `<article class="card">` with a `<use>` pointing at its doodle.
- **`.doodle`**: every drawn stroke. One SVG filter (`#rough`) gives all of them the same wobble.
  Icons and project doodles are `<symbol>`s at the top of `<body>`, referenced with `<use>`.
- **`.sticker`**: logo on a white rounded tile, tilted.
- **`.hand`**: anything written in pen. **`mark`** and **`.circled`**: highlighter and pen circle.

Invariant: a new job is one `.job` block; a new project is one `.card` block plus one `<symbol>`.
If a change needs a class for a single entry, the boundary is wrong.

Known trap: a stroke that is perfectly vertical or horizontal has a zero-area bounding box and
disappears under `#rough`. Slant it by a unit or draw it as part of a larger path.

### Behaviour

- No JavaScript.
- Breakpoints: 1120px (work notes tuck under their rows), 1060px (notes wall goes 2 across), 640px (lighter and sparser dot grid, stick figure
  hidden, smaller stickers, school and contact stack), 430px (notes wall 1 across, and notes 5 to 8 are hidden: with no script there is no way to reveal
  them on a phone, so order the wall with the four that matter most first).

### Data model

None. Content is inline HTML.

## Visual system

```
--paper:  #fcfbf6   page            --dot:    #cfd3da   dot grid, --grid: 24px apart
                                    (640px and below: --dot #e3e5e7, --grid 32px)
--card:   #ffffff   stickers, tags  --type:   #23262c   typed text
--soft:   #5a5f6b   dates, tech     --pen:    #1f3fbf   everything handwritten or drawn
--marker: #ffe45c   highlighter and the Résumé tag
sticky notes: #fff3a8 yellow, #ffd9e2 pink, #d3e9ff blue, #d9f2d2 green

--typed: "Courier Prime"     the résumé voice
--hand:  "Nanum Pen Script"  the commentary voice
```

The split is the rule: facts are typed, opinions are in pen. Do not put a fact only in pen.

## Stack choice + why

One hand-written HTML file with embedded CSS and inline SVG. The content is small, there is no
interaction to manage, and Vercel serves it as is.

## Alternatives considered (all prototyped 2026-11-28, all rejected by the user)

- **Live Raft leader-election demo in the hero.** Built before the concept was agreed; the user
  did not want technical subject matter as the creative element.
- **One line through the page** (timeline). "Way too simple."
- **Living artwork** (generative drawing per visit), **honest résumé** (red-pen corrections),
  **paper you can stamp and throw.** Shown side by side with the sketchbook; the user picked the
  sketchbook.
- The prototypes are in git history at `978e4a8` under `prototypes/`.

## Risks

| Risk | Guard |
|---|---|
| Jokes land badly with a recruiter, or imply something untrue. | The user chose or wrote the Work notes and confirmed every pen note on 2026-11-28. |
| A description overstates a role. | See "Copy to confirm" below. |
| Courier is harder to read than a text face, most of all in the narrow notes. | Body stays at 16px, notes at 14.5px; revisit if the user finds it tiring. |
| Google Fonts blocked or slow. | Fallbacks are Courier New and a system cursive; layout does not depend on font metrics. |
| Drift back to "a lot of things". | New decoration must replace something. The declined-features list above stands. |

## Rollout

Branch `feat/v4-sketchbook` → PR → Vercel preview → check on a real phone → the user merges →
Vercel deploys production.

## Testing

`npm test` runs `tests/smoke.spec.js` (Playwright, page opened from disk): title and no console
errors, the five section ids, 4 + 2 job rows, 8 project notes visible with JavaScript off (4 at 390px and 430px, 8 at 431px), no
`<script>` on the page, every `<use>` resolves, the lighter 32px dot grid at 640px and the normal 24px one at 641px, no horizontal scroll at eleven widths including both sides of every breakpoint, no flat stroke that the wobble filter would erase, logos
resolve and are at most 160px, links are well formed, keyboard focus is visible, and the underline
is fully drawn under reduced motion. GitHub Actions runs it on every push and PR.

Not covered by tests: how the page looks. Check changes in a browser.

## Open questions

### Copy (confirmed by the user 2026-11-28)
The user accepted the typed claims and every pen note as written. Worth knowing if they come up:
- Meta says "owned inference infrastructure"; the résumé says "infrastructure support".
- Amazon says "led a high-traffic service's migration to AWS"; the service was a legacy one moved when
  the org joined AWS, and the user was unsure what it ran on before.
- Tarifica no longer mentions the legacy-codebase refactor, which the résumé does not list.

The Scenic Drone Simulator note was added 2026-11-30 in place of Credit Card Fraud Detection (the
fraud note is in git history at `e33a672`). The title and typed line are Claude's drafts from the repo
README, shipped as drafted at the user's go-ahead; the user picked the pen line:
- Title "Scenic Drone Simulator" follows the repo name; the README's own title is "Falsification and
  Hybrid Reachability with Scenic".
- Typed line: "Sampling random city scenes to find where a drone following a moving target breaks its
  safety rules." "Moving target" is the user's wording (2026-11-30); the target is a walking person,
  which the pen line and doodle show. It leaves out the vacuum replication, STL scoring, and that it is a CSE 510 course project.
- Pen line: "relax. it only follows simulated people. so far." Picked by the user on 2026-11-30 from a
  list of darker options about being tracked by a drone (the pedestrian is Webots' simulated model).
- Solo project (the user, 2026-11-30). The repo README says "we" and "ours"; the user will reword it
  there. No team credit is needed on the note.

The Noise Schedule Recovery note was added 2026-12-21 in 3rd place, and Police Complaints Analysis
was removed (in git history before this change), both at the user's request. Title, typed line and pen
line are Claude's drafts from the repo README, not yet confirmed by the user:
- Title "Noise Schedule Recovery"; the README's title is "Recovering a Diffusion Model's Hidden Noise
  Schedule, Output Type, Time Scaling and Mixing by Probing". CSE 527 course project.
- Typed line leaves out output type, time scaling and mixing, which the method also recovers.
- Pen line: "the config file was optional all along" (the method recovers what a config file stores).
- With Police Complaints gone, the MSR work row is the only mention of that study.
- Raft/Paxos is now 5th, so phones no longer show its profile-root link.

### Other
- Raft/Paxos link still points at the GitHub profile root. Update when the repo exists.
- Carried over: issues #11 (links dropped from v2), #12 (legacy CNAME).
- Asked 2026-11-30, not decided: a small "elsewhere" strip under Projects for shipped products
  (kritive.com, Letterphile, Chungi). Nothing is built. Constraints it has to meet: the 2.5-screen goal, "new decoration must replace something",
  and the link test's allowlist (github.com, linkedin.com, mailto, résumé only).
