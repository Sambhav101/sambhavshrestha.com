# PROGRESS

Last updated 2026-11-28 UTC. Branch `feat/v4-sketchbook`, PR open against `main` (not merged).

## Done
- v4 sketchbook is built as `index.html` (replaces v3 on this branch). No JavaScript.
- `DESIGN.md`, project `CLAUDE.md` / `AGENTS.md` (both gitignored) rewritten for v4.
- `tests/smoke.spec.js` rewritten: 22 tests, all passing locally.
- `/simplify` and `/code-review` run; findings fixed (see HISTORY).
- Prototypes folder removed from the tree; still in git at `978e4a8`.

## In flight
- PR waiting for the user to review the Vercel preview and merge. Production (sambhavshrestha.com) is still v3 until then.

## Next
1. User checks the preview on a real phone, then merges.
2. User confirms the copy listed in `DESIGN.md` → "Copy to confirm" (Meta "owned", Amazon "migration to AWS", Tarifica line, the pen notes Claude drafted).
3. Carried over: issues #10, #11, #12; Raft/Paxos link still points at the GitHub profile root.

## Known issues
- Phone page is about 6 screens long (eight notes stacked one per row).
- Courier body text is the least readable part, most of all inside the notes.
- Not done from `/simplify`: one wobble filter per drawing instead of per stroke (cheaper, but changes the approved look), and a shared axes symbol for the two chart doodles.
- Removing the two "Show all" tests and deleting the rejected prototypes were done on the strength of "ship it" after the plan that listed them; the user never answered those two questions separately.

## How to run
- `open index.html`; tests: `npm test`
- Side preview in the desktop app: `.claude/launch.json` has a `portfolio` server on port 4173.
