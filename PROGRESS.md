# PROGRESS

Last updated 2026-11-28 UTC. v4 sketchbook is live on sambhavshrestha.com.

## Done
- v4 sketchbook is `index.html` on `main`, no JavaScript. Merged in PR #14, live and checked.
- `DESIGN.md` is the v4 spec. All copy (typed claims and pen notes) was confirmed by the user on 2026-11-28.
- Smoke suite: 22 tests, passing locally and in CI.
- Chatbot backend removed (PR #15): `api/chat.js`, `vercel.json`, `.env.example`. Live `/api/chat` is 404, issue #10 closed.
  The user deleted the key from Vercel and the local `.env`.
- Issue #13 (the build) closed. Merged branches deleted locally and on GitHub.

## In flight
- Nothing. This file's own update sits on local branch `chore/wrap-2026-11-28` (not pushed) until it goes in with the next PR.

## Next
Nothing is required. Open issues, all optional:
- #16 Raft/Paxos note links to the GitHub profile root until the repo is public.
- #17 Wobble filter once per drawing (cheaper; changes the look slightly), plus a Safari/Firefox check.
- #11 Whether to restore the v2 links (Instagram, HuggingFace, RPubs).
- #12 Legacy `CNAME` file.

## Known issues
- Not verified by Claude: whether the old Anthropic key was revoked in the Anthropic console.
- Only Chromium was checked; Safari and Firefox rendering of the SVG wobble filter is unverified (#17).
- Phone page is about 6 screens long (eight notes stacked one per row).
- Courier body text is the least readable part, most of all inside the notes.
- Site wording is stronger than the résumé in two places (Meta "owned", Amazon "migration to AWS"); see `DESIGN.md` → "Copy".

## How to run
- `open index.html`; tests: `npm test`
- Side preview in the desktop app: `.claude/launch.json` has a `portfolio` server on port 4173 (currently stopped).
