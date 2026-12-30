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
- Video URL placeholder: WALKTHROUGH_URL.txt (recording pending)
- Review URL: LIVE_URL.txt (when tunnel creation succeeds)

## Working

Document creation, rename, rich-text editing, save/reopen, SQLite persistence, text/Markdown upload, owner/editor sharing, revocation, owned/shared distinction, search, plain-text export, validation, sanitization and stale-write rejection. Two automated tests cover multiple access and persistence invariants. Production build passes.

## Review accounts

Use the sidebar account selector. Atharv, Maya and Alex are seeded; no password is required. Start as Atharv, share a new document with Maya, switch to Maya and open Shared with me.

## Incomplete

Video recording and its actual public URL are pending. A Google Drive folder link must be added after upload. A temporary tunnel is only a live review preview; durable hosting requires deployment with the included persistent-volume configuration. Authentication is mocked; simultaneous editing uses conflict rejection, not real-time merging. Markdown import only interprets headings and paragraphs.

## Next 2–4 hours

Real sessions, explicit conflict recovery, more browser automation, and stable account-backed hosting with backups.
