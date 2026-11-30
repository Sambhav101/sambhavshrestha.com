# PROGRESS

Last updated 2026-11-30 UTC. v4 sketchbook is live on sambhavshrestha.com; the project swap below is in an open PR, not live yet.

## Done
- v4 sketchbook is `index.html` on `main`, no JavaScript. Merged in PR #14, live and checked.
- `DESIGN.md` is the v4 spec. All copy (typed claims and pen notes) was confirmed by the user on 2026-11-28;
  the Scenic Drone note was added and shipped at the user's go-ahead on 2026-11-30.
- Smoke suite: 25 tests, passing locally (2026-11-30) and in CI as of PR #15.
- Chatbot backend removed (PR #15): `api/chat.js`, `vercel.json`, `.env.example`. Live `/api/chat` is 404, issue #10 closed.
  The user deleted the key from Vercel and the local `.env`.
- Issue #13 (the build) closed. Merged branches deleted locally and on GitHub.

## In flight
- Projects wall: Credit Card Fraud Detection removed, Scenic Drone Simulator added as the 2nd note
  (new `#d-drone` doodle). Phones now show only the first four notes.
  On branch `feat/scenic-drone-note`, PR opened 2026-11-30; the live site still shows the fraud note
  until it merges. Smoke suite passes; checked in the browser.

## Next
- Merge the `feat/scenic-drone-note` PR once CI is green, then check the live site.
- Undecided: an "elsewhere" strip under Projects for kritive.com, Letterphile and Chungi once they
  ship, and a note for noise schedule recovery (`DESIGN.md` → "Other"). Not built, no issue filed yet.

Open issues, all optional:
- #16 Raft/Paxos note links to the GitHub profile root until the repo is public.
- #17 Wobble filter once per drawing (cheaper; changes the look slightly), plus a Safari/Firefox check.
- #11 Whether to restore the v2 links (Instagram, HuggingFace, RPubs).
- #12 Legacy `CNAME` file.

## Known issues
- Not verified by Claude: whether the old Anthropic key was revoked in the Anthropic console.
- Only Chromium was checked; Safari and Firefox rendering of the SVG wobble filter is unverified (#17).
- Phones (430px and below) show only the first four notes; the other four cannot be reached there.
  Phone page measured at 390x844: 4.4 screens, down from 5.8. One of the four is Raft/Paxos, whose link is still the profile root (#16).
- Courier body text is the least readable part, most of all inside the notes.
- Site wording is stronger than the résumé in two places (Meta "owned", Amazon "migration to AWS"); see `DESIGN.md` → "Copy".

## How to run
- `open index.html`; tests: `npm test`
- Side preview in the desktop app: `.claude/launch.json` has a `portfolio` server on port 4173 (currently stopped).
