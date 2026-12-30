# Technical walkthrough

Actual app captures and source excerpts with synthetic narration.

## 0s — Folio | product and stack

Folio is a shared document workspace built with Codex assistance. This technical walkthrough uses actual interface captures and source excerpts with synthetic narration. React and Vite power the frontend, Tiptap handles rich text, and custom CSS with Lucide icons provides the interface. The goal was a complete, focused document workflow.

## 21s — Workspace | find, create and switch users

The workspace lists accessible documents. Created by me filters by owner; Shared with me shows documents granted by another user. Search filters titles in React state. New document creates a server record. The bottom-left selector switches seeded accounts. This is deliberately mocked identity, not a production login system.

## 42s — Editor | rich text and save feedback

The editor supports title changes, headings, bold, italic, underline, lists, and quotes. Tiptap emits update events. The highlighted function marks the draft dirty and waits six hundred fifty milliseconds before saving. This debounce reduces requests while typing. Save feedback appears below the title, with an explicit Save button and a word count.

## 66s — Persistence | browser to database

Saving sends the title, HTML content, and expected version to the API. Locally, Express stores records in SQLite. The deployed Cloudflare Worker uses managed D1. This SQL checks both the version and current access. A stale update returns a conflict instead of silently overwriting newer work. Saved formatting is preserved on reopening.

## 88s — Sharing | owner-controlled access

The Share dialog identifies the owner and lets that owner grant or remove editing access. The backend checks document access first and rejects sharing changes from nonowners. Grants live in a separate shares table. These checks apply to API requests, so access does not depend only on hiding controls in the browser.

## 108s — Shared workspace | recipient experience

After sharing with Maya, switching accounts exposes the document in her shared view. The list query returns owned documents or explicit grants. Maya can reopen and edit; the owner sees those saved changes. Revocation removes further read and write access. This is shared editing with conflict detection, not simultaneous live coediting.

## 129s — File import | safe, explicit scope

Import accepts text and Markdown files up to five hundred kilobytes. The client reads the file, escapes text, converts heading markers and paragraphs, and creates a new editable document. Other Markdown syntax stays literal. Supported types are documented. The APIs also sanitize stored HTML, preserving allowed formatting while removing unsupported tags and attributes.

## 153s — Optional stretch | Markdown export

Markdown export is the completed stretch feature. Turndown converts the current editor HTML into Markdown, including unsaved draft content. Headings, emphasis, lists, quotes, and code are preserved; underline uses inline HTML. The browser downloads a Blob with a cleaned filename. Plain-text export remains available as a second choice.

## 177s — Verification | tests and deployed checks

Six automated tests cover sharing, revocation, owner restrictions, sanitization, conflicts, and Markdown conversion. A clean installation and production build passed. Sixteen deployed API checks also passed. Earlier browser checks exercised editing, import, account switching, and download. GitHub contains the source; Drive contains setup instructions, architecture, AI notes, and submission materials.

## 203s — AI workflow | decisions and remaining work

Codex generated much of the scaffold, UI, APIs, tests, and documentation. Implementation revisions added sanitization, owner-only sharing, and stale-write checks. Real login, DOCX, live coediting, comments, and history were deliberately omitted within the timebox. Known follow-ups are clearer conflict recovery, protection during pending saves, and correcting owned-card wording. Candidate review and personal technical judgment remain essential.