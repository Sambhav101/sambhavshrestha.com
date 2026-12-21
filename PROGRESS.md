# PROGRESS

Last updated 2026-12-21 UTC. v4 sketchbook is live on sambhavshrestha.com.

## Done
- v4 sketchbook is `index.html` on `main`, no JavaScript. Merged in PR #14, live and checked.
- `DESIGN.md` is the v4 spec. All copy (typed claims and pen notes) was confirmed by the user on 2026-11-28;
  the Scenic Drone note was added and shipped at the user's go-ahead on 2026-11-30.
- Smoke suite: 27 tests (25 on `main`), passing locally and in CI on PR #18 (2026-11-30).
- Chatbot backend removed (PR #15): `api/chat.js`, `vercel.json`, `.env.example`. Live `/api/chat` is 404, issue #10 closed.
  The user deleted the key from Vercel and the local `.env`.
- Issue #13 (the build) closed. Merged branches deleted locally and on GitHub.
- PR #18 (merged 2026-11-30, `758c723`): Scenic Drone Simulator replaces Credit Card Fraud Detection as
  the 2nd note (new `#d-drone` doodle), and phones (430px and below) show only the first four notes.
  Live HTML checked after the merge: new note and phone rule present, fraud note gone.

## In flight
- Résumé projects updated on branch `feat/resume-projects`, PR opened 2026-12-21: added Diffusion Noise Schedule Recovery
  and Scenic Drone Simulator, removed Frequency Prior, Raft/Paxos and Argument Quality; Kritive added last; Microsoft entry now "Microsoft Research, Research Intern"
  (site still says "Data Science Fellow", DS3); Diffusers added to skills. PDF rebuilt, one page.
  The website's project notes are unchanged (still list Frequency Prior and Raft/Paxos).
- Noise Schedule Recovery note added 3rd on the wall, Police Complaints removed (`#d-schedule` doodle,
  `#d-police` deleted). Branch `feat/schedule-recovery-note`, PR opened 2026-12-21. 27 tests pass;
  checked in the browser. Pen line picked by the user; title and typed line are Claude's drafts (DESIGN.md → "Copy").
- Dot grid on small screens (640px and below): lighter (`--dot` #e3e5e7) and sparser (`--grid` 32px).
  On branch `feat/phone-dot-grid`, PR opened 2026-11-30 at the user's "ship it"; live once it merges.
  Tests pass; checked at 375px. Merged branch `feat/scenic-drone-note` and old local
  `chore/wrap-2026-11-28` are not deleted yet.

## Next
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
