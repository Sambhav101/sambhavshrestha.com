# PROGRESS

Last updated 2026-11-28 09:21 UTC. Branch `feat/v4-sketchbook`.

## Done
- Live site is still v3 (`index.html`, calm editorial). Untouched this session.
- v4 direction chosen by the user: **sketchbook**. Approved prototype: `prototypes/1-sketchbook.html`.
  The user said "it is already really good"; structure, sticky-note colours and card size are settled.
  - Dot-grid paper, Courier Prime body, Nanum Pen Script pen notes in blue, yellow highlighter.
  - Hero: handwritten name with drawn underline, stick figure "me (not to scale)".
  - Work: 4 rows with logo stickers (58px) and pen notes in the right margin.
  - Projects: all 8 as pastel sticky notes (4 across, about 281 x 315px), one pen doodle each. No "Show all" button.
  - School and "say hi" share the last row.

## In flight
- Nothing running.

## Next (tracked in GitHub issue #13)
1. User wants to **fix some texts first** (they did not say which). Ask before building.
2. Then the real build: replace `index.html` from the prototype (fix `../images` and `../resume.pdf` paths),
   rewrite `DESIGN.md` and the project `CLAUDE.md` (v4 overturns the closed token list, fonts and "nothing moves"),
   update `tests/smoke.spec.js`, run `/simplify` and `/code-review`, open a PR.
3. Removing the "Show all" smoke test needs the user's explicit OK (asked, not yet answered).
4. Delete rejected prototypes (`2-living-artwork`, `3-honest-resume`, `5-paper`, `b-line`) once the user confirms.

## Known issues
- Every pen note and joke is placeholder copy written by Claude, not the user's voice. The fraud note's "99%" is a figure of speech, not a real number.
- Phone layout of the sketchbook was only checked for errors and horizontal scroll (none), never looked at. It is about 6 screens long at 390px.
- Courier text is the least readable part, especially inside cards.
- Second card row is taller than the first (three-line fraud note).
- Prototype has had no `/simplify` or `/code-review`, and no tests cover it.
- Carried over: issues #10, #11, #12; v3 copy still DRAFT; Raft/Paxos link points at the GitHub profile root.

## How to run
- Prototype: `open prototypes/1-sketchbook.html`
- Live site: `open index.html`; tests: `npm test`
