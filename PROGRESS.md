# PROGRESS

Last updated 2026-11-28 UTC. v4 sketchbook is live on sambhavshrestha.com (PR #14 merged at `c209581`).

## Done
- v4 sketchbook built as `index.html`, no JavaScript; `DESIGN.md` and the smoke suite (22 tests) rewritten for it.
- Merged and deployed with the user's explicit OK; live site checked: new page served, résumé and logos load, `/prototypes/` is 404.
- Raft/Paxos language corrected to Rust. Skills section considered and declined by the user.

## In flight
- Nothing.

## Next
1. User confirms the copy listed in `DESIGN.md` → "Copy to confirm" (Meta "owned", Amazon "migration to AWS", Tarifica line, the pen notes Claude drafted).
2. Carried over: issues #10, #11, #12; Raft/Paxos link still points at the GitHub profile root.

## Known issues
- Phone page is about 6 screens long (eight notes stacked one per row).
- Courier body text is the least readable part, most of all inside the notes.
- Not done from `/simplify`: one wobble filter per drawing instead of per stroke (cheaper, but changes the approved look), and a shared axes symbol for the two chart doodles.
- Removing the two "Show all" tests and deleting the rejected prototypes were done on the strength of "ship it" after the plan that listed them; the user never answered those two questions separately.

## How to run
- `open index.html`; tests: `npm test`
- Side preview in the desktop app: `.claude/launch.json` has a `portfolio` server on port 4173.
