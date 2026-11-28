# HISTORY

Area → paths: site `index.html` · spec `DESIGN.md` · tests `tests/smoke.spec.js`, `playwright.config.js` · CI `.github/workflows/test.yml` · retired chatbot `api/`, `vercel.json` · Claude settings `.claude/` (gitignored)

| Date (UTC) | What | Why | Paths / commit |
|---|---|---|---|
| 2026-11-28 | `/check-plugins`: enabled `playwright@claude-plugins-official` at local scope. `frontend-design` left on at project scope, `security-guidance` left on at user scope, nothing turned off. | Real-browser visual checks for copy edits and #11 link changes (smoke suite checks behaviour, not looks). | `.claude/settings.local.json` (gitignored); tree at `26262d9` |
| 2026-11-28 | v4 redesign exploration. User asked for a site that is simple but creative and "not vibecoded". Rejected in order: Raft leader-election hero (built without asking first; user: "what is distributed systems code doing here?"; deleted), B "one line" timeline (too simple), then prototypes of living artwork, honest résumé and stampable paper. **Chosen: sketchbook** (pen notes, logo stickers, 8 projects as pastel sticky notes with doodles). Small extras (page-turn, sound, draw-on-scroll, flip cards) declined as "too much". | User wants artistic/funny, something that evokes emotion; v3 felt too plain. Reverses v3 rules (closed tokens, no motion). | `prototypes/1-sketchbook.html` (approved), other `prototypes/*.html` (rejected, kept for now); issue #13; branch `feat/v4-sketchbook` |
| 2026-11-28 | Bug found while building doodles: an SVG stroke that is perfectly vertical or horizontal vanishes under the `#rough` displacement filter (zero-width bounding box). Fix: slant such strokes slightly. | Exclamation mark on the fraud doodle was invisible. | `prototypes/1-sketchbook.html` (`#d-fraud`) |
