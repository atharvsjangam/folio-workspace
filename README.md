# Folio

A small, thoughtful collaborative document workspace built for the Ajaia full stack assessment.

## Run locally

Requires Node.js 24 (uses built-in SQLite) and npm. No database account or paid dependency is required for local review.

```sh
npm ci
npm run build
npm start
```

Open http://localhost:3000. For development, run `npm start` in one terminal and `npm run dev` in another; open the Vite URL. Run `npm test` for the automated tests.

## Review in two minutes

1. The initial account is Atharv. Create a document, rename it, and type some content.
2. Select text and use bold, italic, underline, a heading, or lists. Autosave status appears under the title; explicit Save is also available.
3. Return to Workspace and reopen the document. Refresh to verify persistence.
4. Click Share and grant Maya Chen access. Switch to Maya with the account selector at the bottom left. The document appears under Shared with me and can be edited.
5. Switch back to the owner and revoke access. Maya can no longer reopen or save that document.
6. Import a `.txt` or `.md` file, up to 500 KB, from the workspace. Markdown imports paragraphs and #/##/### headings; other Markdown syntax remains literal. Export downloads plain text and intentionally omits formatting.

Demo accounts: Atharv Jangam (`atharv@folio.demo`), Maya Chen (`maya@folio.demo`), Alex Morgan (`alex@folio.demo`). No passwords. This is explicitly mocked authentication, not a production identity system. API access checks enforce ownership and grants for the selected demo identity, but anyone can choose any seeded identity.

## Persistence and deployment

SQLite lives at `data/folio.sqlite`, or `$DATA_DIR/folio.sqlite`. The first launch seeds three example documents. Never delete the data directory to redeploy. Mount a persistent disk at `/app/data` when using Docker. `PORT` defaults to 3000.

```sh
docker build -t folio .
docker run -p 3000:3000 -v folio-data:/app/data folio
```

`render.yaml` provides an optional Render deployment blueprint with a persistent disk. It uses a paid starter host; reviewers do not need to pay to access the app. Do not deploy SQLite to an ephemeral filesystem for a durable review. The temporary review tunnel, when listed in LIVE_URL.txt, depends on the author's computer and tunnel remaining online; it is not permanent hosting.

## Scope

Works: create/rename/edit/reopen; rich text; debounced saves; text/Markdown import; owner-managed grants and revocation; owned/shared filters; search; plain-text export; SQLite persistence; validation and HTML sanitization; stale-write protection; responsive layout.

Intentional cuts: real authentication, live coediting, DOCX parsing, comments, version history, and rich-text export. Simultaneous edits use optimistic version checking: a stale save is rejected rather than silently overwriting someone else's work. The draft remains visible and can be exported before reopening the current server version. This is not operational-transform or CRDT collaboration.

With another 2–4 hours: add authenticated sessions, an explicit conflict-resolution screen, more browser tests, and durable account-backed hosting. See ARCHITECTURE.md, AI_WORKFLOW.md and SUBMISSION.md.
