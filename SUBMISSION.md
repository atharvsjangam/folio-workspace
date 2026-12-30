# Folio — Ajaia assessment submission

## Included

- React/Tiptap frontend in src/ and index.html
- Express backend: server.js
- SQLite persistence and access logic: store.js
- Automated tests: store.test.js
- Locked dependency manifest: package.json and package-lock.json
- Build configuration: vite.config.js
- Local setup and scope: README.md
- Architecture and tradeoffs: ARCHITECTURE.md
- AI usage: AI_WORKFLOW.md
- Dockerfile, .dockerignore and render.yaml for deployment
- Sample import: sample-import.md
- Walkthrough outline: WALKTHROUGH_SCRIPT.md
- 3:52 technical walkthrough: WALKTHROUGH.mp4 and WALKTHROUGH_URL.txt (app captures, annotated code, captions and synthetic narration)
- Live product URL: LIVE_URL.txt
- Cloudflare Worker hosting adapter: worker.js and build-worker.mjs
- Hosted database migration: drizzle/0000_documents.sql
- Hosted API tests: worker.test.js
- Screenshots: screenshots/
- Google Drive folder link: DRIVE_FOLDER.txt

## Working

Document creation, rename, rich-text editing, save/reopen, SQLite persistence locally and D1 persistence on the hosted version, text/Markdown upload, owner/editor sharing, revocation, owned/shared distinction, search, Markdown and plain-text export, validation, sanitization and stale-write rejection. Six automated tests cover multiple access, persistence and sanitization invariants across both backends. Production builds pass.

## Review accounts

Use the sidebar account selector. Atharv, Maya and Alex are seeded; no password is required. Start as Atharv, share a new document with Maya, switch to Maya and open Shared with me.

## Incomplete

Authentication is mocked; simultaneous editing uses conflict rejection, not real-time merging. Markdown import only interprets headings and paragraphs. The walkthrough uses captured working-app screens with clearly disclosed synthetic narration; it is not a continuous recording of the candidate operating the app. Personal narration is recommended before submission.

## Next 2–4 hours

Real sessions, explicit conflict recovery, more browser automation, and database backups.

## Optional stretch completed

Markdown export from the current editor draft, with a format picker and plain-text fallback. Includes converter tests in export.test.js and implementation in src/export.js. The updated technical walkthrough includes this addition.

Latest video, script and subtitles: https://github.com/atharvsjangam/folio-workspace/releases/tag/technical-walkthrough-v2. The older Drive-hosted video remains available but has not been overwritten.
