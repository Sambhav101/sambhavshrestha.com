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
- Removing the retired chatbot backend (`api/`, `vercel.json`). Tracked in issue #10.
- Any framework or build step.

## Requirements & constraints

- Single `index.html`, no build, served statically by Vercel at sambhavshrestha.com.
- Content that must survive: 4 roles, 8 projects, 2 degrees, contact links, résumé link.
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
| Projects (`#projects`) | Eight sticky notes, 4 across: doodle, title (linked), tech, one line, pen note. | `.section` + `.wall` + `.card` |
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
- Breakpoints: 1120px (work notes tuck under their rows), 1060px (notes wall goes 2 across), 640px (stick figure
  hidden, smaller stickers, school and contact stack), 430px (notes wall 1 across).

### Data model

None. Content is inline HTML.

## Visual system

```
--paper:  #fcfbf6   page            --dot:    #cfd3da   dot grid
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
| Jokes land badly with a recruiter, or imply something untrue. | The user chose or wrote the Work notes. The project-note and GPA jokes were drafted by Claude and are listed below for the user to review. |
| A description overstates a role. | See "Copy to confirm" below. |
| Courier is harder to read than a text face, most of all in the narrow notes. | Body stays at 16px, notes at 14.5px; revisit if the user finds it tiring. |
| Google Fonts blocked or slow. | Fallbacks are Courier New and a system cursive; layout does not depend on font metrics. |
| Drift back to "a lot of things". | New decoration must replace something. The declined-features list above stands. |

## Rollout

Branch `feat/v4-sketchbook` → PR → Vercel preview → check on a real phone → the user merges →
Vercel deploys production.

## Testing

`npm test` runs `tests/smoke.spec.js` (Playwright, page opened from disk): title and no console
errors, the five section ids, 4 + 2 job rows, 8 project notes visible with JavaScript off, no
`<script>` on the page, every `<use>` resolves, no horizontal scroll at eleven widths including both sides of every breakpoint, no flat stroke that the wobble filter would erase, logos
resolve and are at most 160px, links are well formed, keyboard focus is visible, and the underline
is fully drawn under reduced motion. GitHub Actions runs it on every push and PR.

Not covered by tests: how the page looks. Check changes in a browser.

## Open questions

### Copy to confirm (user)
- Meta: "owned inference infrastructure supporting model compression (pruning, quantization,
  sparsification)". The résumé says "infrastructure support ... model optimization"; "owned" is
  the stronger claim.
- Tarifica: the typed line now says "Built 300+ web scrapers" (from the résumé); the older "refactored a legacy codebase
  with logging, observability, and tests" was dropped because the résumé has no line for it. Restore it if true.
- Amazon: "led a high-traffic service's migration to AWS". The user could not say for certain
  what the service ran on before; reword if it was an AWS-to-AWS move.
- Pen notes drafted by Claude and not yet edited by the user: all eight project notes, "the
  missing 0.07 still bothers me", "I reply faster than my processor adds", "me (not to scale)",
  and the Meta note. The fraud note's "99%" is a figure of speech, not a measured result.

### Other
- Raft/Paxos link still points at the GitHub profile root. Update when the repo exists.
- Carried over: issues #10 (exposed `api/chat.js`), #11 (links dropped from v2), #12 (legacy CNAME).
