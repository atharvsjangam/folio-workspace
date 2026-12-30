# Architecture and tradeoffs

Folio is a React/Vite client with a Tiptap editor, served by an Express API and static server. Node 24's built-in SQLite avoids a separate database service and native npm builds. One process and one persistent volume make the app easy to inspect and run.

The live Sites deployment reuses the frontend with a Cloudflare Worker adapter (`worker.js`) and D1 database bound as DB. `build-worker.mjs` bundles the API and embeds the hashed frontend assets in a single Worker module. Schema-only SQL is deployed from drizzle/. Application seed data is idempotent and separate from migrations; a marker prevents revoked seed grants being reintroduced. Hosted writes use a single conditional SQL update including the expected version and current access grant. The local and hosted adapters are tested against the same access and conflict invariants; maintaining two adapters is a timebox tradeoff and should become a shared repository layer in a longer-lived product.

Documents store an owner, sanitized rich-text HTML, a timestamp and an integer version. A separate shares table has a unique document/user pair. Every read and write checks the selected demo user's access. Only owners can grant or revoke access. Shared users are editors. Queries return both owned and explicitly shared documents.

Saves debounce for 650 ms and run before navigating away or switching accounts. A beforeunload guard warns while a draft is unsaved. Version checks reject stale writes. SQLite updates are synchronous within a single server process, so checking and updating cannot interleave with another request in that process. Multiple server processes sharing this database are outside the intended deployment model.

Both servers apply a conservative HTML tag allowlist and strip attributes. The local API uses sanitize-html; the Worker reconstructs allowed markup using htmlparser2 and escapes text. Rich formatting survives because the allowed tags match the editor schema. Request size and document size limits bound uploads and saves; file import rejects unsupported extensions and files over 500 KB. Imports escape text before constructing HTML.

Priority was a complete vertical slice: a usable writing experience, working persistence, sharing demonstrated with seeded users, and clear save feedback. Text and lightweight Markdown import have a deliberate, documented boundary. A custom collaborative editing protocol and comprehensive office-file parsing would consume the timebox without strengthening the core flow enough.

Security boundary: mocked users demonstrate authorization logic, not identity verification. The demo contains no private documents or credentials. Production needs authenticated sessions, CSRF/session hardening, rate limiting, audit events, backups, and a migration strategy. Do not store sensitive information in the public demo.

Validation: automated tests cover private access, grants, revocation, owner-only access management, formatting round trips, sanitization, unauthorized writes and optimistic conflicts. Browser review covers create, rename, save, reopen under a granted user, and owned/shared distinction. The production bundle is built successfully. SQLite currently emits Node's experimental-module warning.

Markdown export is a client-only conversion from the editor’s current HTML using Turndown. It needs no backend route and includes unsaved draft content. The converter is tested against nested lists, ordered numbering, heading levels, inline formatting, code and literal Markdown punctuation. Underline remains inline HTML. No schema or access-model changes are required.
