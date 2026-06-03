# AGENTS.md — News Hub project memory & operating guide

**Read this first, every session. Update the Working Log (bottom) when you finish a unit of work.**
This file is the shared, living memory for any AI agent (Antigravity, Claude, etc.) working on
News Hub. It is intentionally repo-resident so context survives across tools and sessions.

---

## What this is

**News Hub** (news.ernestofgaia.xyz) is a public content site for Ernest of Gaia. It presents
**News Hub World (NHW)** — a Solar Punk coastal sci-fi universe where a small crew of bird
characters (the in-fiction personas of the AI tools Ernest uses) publish build logs, reports,
and comics from the "Coastal Command Center."

- **Repo:** https://github.com/ErnestOfGaia/news_hub
- **Local:** `C:\Users\Owner\.claude\websites\news-hub`
- **Stack:** Next.js 15 (App Router, TS strict) · Tailwind · SQLite (`better-sqlite3`) · Docker on a Hostinger VPS
- **Deeper decisions:** see `ARCHITECTURE.md` and `CONTRIBUTING.md` (locked design choices). This file is the *operating* guide; those are the *decisions*.

## Architecture map

```
src/app/
  page.tsx                 Home (Coastal Command Center: world module, crew manifest, latest signals)
  signals/                 /signals — feed of all published content
  lore/                    /lore — World Lore (roster; voices link to /dispatch, scene chars to /character)
  character/[slug]/        Scene-character dossiers (ag, jules) + Development Records section
  settings/                /settings — account (logout / Enter→admin) + appearance toggle
  about/                   /about
  dispatch/<char>/         Per-character sections: beacon, static, zclaude, comics (+ [slug] detail)
  articles/[slug]/         Article detail (prose + inline comic panels)
  admin/                   Password-gated editorial board (Kanban) + new/[id] editors
  api/admin/login|logout   Session cookie auth (host-aware redirects)
  api/content, /[id], /[id]/transition   Admin CRUD + status state machine (admin-only → 401)
  api/publishing-agent/draft             Bearer-auth intake for the publishing agent
src/components/ui/         CharacterCard, NewsCard, MarkdownRenderer, ComicStripViewer, WorldModuleComic
src/lib/                   db.ts (schema + guarded migrations in initSchema), auth.ts, content-status.ts, utils.ts
src/types/index.ts        Content / ContentSummary / enums
```

**Data model (SQLite `content` table):** `slug, title, body, excerpt, type, tier, series, character,
comic_panels (JSON), status, author, review_notes, published_at, subject, audience_in_fiction,
source_seed, created_at, updated_at`.
- `status` state machine in `lib/content-transitions.ts`: draft → pending_review → changes_requested/approved → published → draft.
- `comic_panels` supports two shapes: legacy `string[]` and new `{image, caption?, alt?}[]`.

## Conventions (do not violate without explicit sign-off)

- **Dark-only theme.** `<html className="dark">` is hardcoded; colors are fixed `nhw-*` Tailwind tokens
  (`nhw-bg`, `nhw-cyan` #6CF0C2, `nhw-amber` #EEC059, `nhw-surface`). A real light mode is a whole-site
  token refactor — treat as a deliberate project, not a toggle.
- **Character canon is LOCKED** (Trewkat-approved through 2027): `beacon` (Guardian), `static` (Noise
  Correspondent / Build Log narrator), `zclaude` (Terminal), `comics` (archive), `ag` (A.G. — **scene
  character only, NEVER a narrator**), `jules` (scene character, the real Google coding agent). Never use
  old names `pelican`/`gremlin`/`seagull` except inside DB migration guards. Canon files:
  `Marketing Pipeline/02-Characters/` (outside this repo). **No invented lore.**
- **Pronouns are canon-locked — misgendering is a blocking error.** Beacon **she/her** · Static
  **she/her** · zClaude **they/them** (an object, but never "it") · A.G. **they/them** · Jules
  **he/him** · Ernest **they/them**. ⚠️ Ernest's human brand image presents feminine (curly hair) —
  **never default to she/her from the image; Ernest is they/them.** Full ledger + rationale:
  `docs/panel-generation-sop.md` (Pronoun Ledger).
- **Redirects must be host-aware.** Never `NextResponse.redirect(new URL(path, request.url))` (resolves to
  the container bind addr `0.0.0.0:3000` in Docker). Use `redirectTarget(request, path)` from `lib/auth.ts`.
- **Admin API returns 401 JSON** for unauthorized callers (`requireAdminApi()`); admin *pages* redirect to
  /login (`requireAdmin()`).
- **Commits:** conventional style (`fix(...)`, `feat(...)`). Work on a branch; main deploys to prod.
- **Generated assets:** `public/media/*` is gitignored (runtime panels). `public/comics/`, `public/lore/`
  are committed brand art.

## Build / verify / deploy loop

- **Run the stack:** `cd <repo> && docker compose up -d --build` then verify on `http://localhost:3001`.
  ⚠️ **Always `cd` into the repo first** — the default shell cwd is NOT the repo, and a bare
  `docker compose ...` fails with "no configuration file provided". Do **not** pipe the command through
  `tail`/`grep` when you need the exit code (the pipe masks failures).
- **DB truth:** the running container holds the live DB (WAL). Host-side `better-sqlite3` reads can be
  stale; query through the container (`docker compose exec -T news-hub node -e "..."` with
  `{readonly:true}`) or via the HTTP API.
- **Prod deploy (T13 pattern):** merge branch → main; on the VPS (`/docker/news-hub`):
  `git pull origin main && docker compose up -d --build`. Prod `.env` must include
  `PUBLISHING_AGENT_API_KEY`. Back up `data/news.db` before migrating.

## Current state (2026-06-01)

- **Prod (LIVE as of 2026-06-01):** Full MVP deployed to VPS — Publishing Pipeline + full nav (Home/Signals/
  World Lore/Settings) + /signals + /lore + /settings + /character/{ag,jules} dossiers + Character Development
  Records store + mobile-first comic experience. All branches merged to main and deployed.
- **On main:** everything above. Prod content DB seeding is deliberate — real content published manually.
- **Open work:** none currently tracked — next tasks to be determined by Ernest.

---

## Working Log (append newest at top — short entries: date · who · what · branch)

- 2026-06-02 · Claude · feat(admin-editor): editor UX (UI-only, publishing semantics untouched).
  Replaced the misleading top "Update & Publish" button with **Preview in HTML** (new client
  `components/admin/PreviewButton.tsx`) — renders the *live* editor content via the public renderers
  (MarkdownRenderer for post/article incl. inline `[PANEL n]`, ComicStripViewer for type='comic'),
  works for unpublished drafts (reads form fields + row `comic_panels`; no link-out to /articles or
  /dispatch). Kept **Save Draft**; confirmed the POST `/api/content/[id]` route never writes `status`,
  so saving a published item stays published (verified end-to-end on id 15 published comic: status held,
  only updated_at changed). Added a bottom **Return to Dashboard** link → /admin. Publish/Unpublish
  remain ReviewControls-only. `tsc --noEmit` clean; Docker stack rebuilt + verified on :3001 (button
  swap present, Update & Publish gone). · branch feat/editor-preview-and-back-nav

- 2026-06-02 · Antigravity · Generated Panel 1 & 2 for "The First Clear Signal" comic; seeded DB with comic (pending_review) + Beacon v1 development record + reference asset; added Beacon to `/character/[slug]` dossier list; added dynamic progressive reveal of Beacon on `/lore` once comic is published. · branch feat/character-dev-records

- 2026-06-02 · Antigravity · Redid panel prompts for setting-only cold open comic (16:9 widescreen, borderless, crop-friendly), generated 4 sequential panels, seeded the DB with command-center record + Signal Found comic, refactored `/lore` to scene card, built `/scene/command-center` page. · branch feat/character-dev-records

- 2026-06-01 · Antigravity · MVP shipped to prod. All tasks complete: Publishing Pipeline + full nav/lore/character pages + Character Dev Records + mobile comic experience all merged to main and deployed to VPS. Working log updated. · main

- 2026-06-01 · Claude · fix(character-records): bind-mounted `public/character-records` in docker-compose
  (mirrors `public/media`) + gitignore + `.gitkeep`, so D3 runtime image uploads persist and serve. Verified
  in Docker: a file added while running → 404, serves 200 after `docker compose restart` (same
  Next-snapshots-public-at-startup wart as comic panels). · branch feat/character-dev-records

- 2026-06-01 · Claude · Built the **Character Development Records** store (D1–D6, approved by Ernest) +
  finalized `docs/panel-generation-sop.md`. Schema (`character_record` + `_asset`, guarded), `lib/character-records.ts`,
  `lib/uploads.ts`, `/api/character-records/*`, admin UI `/admin/characters/*` (light stone theme), public curated
  view on `/character/<slug>` (prompts/seeds stay backstage). Canon corrections this session: Ernest = **human**
  (no dog), Kaelie **parked** (→ Paperclip AICompany), pronouns **enshrined** (Ledger; Ernest they/them despite
  feminine model). Build+typecheck green; e2e create→current→public verified; no-leak verified. · branch feat/character-dev-records

- 2026-06-01 · Antigravity · Mobile comic experience (C1–C4): 'comic' added to ContentType; comics list → 2-col mobile shelf grid; comic detail → server-shell + ComicDetailClient island + ComicStripViewer; viewer overhauled: touch swipe, tap zones, scroll lock, safe-area insets, 44px targets, back link chrome. Plan doc updated with server-shell+client-island pattern decision. Typecheck clean. · branch feat/comic-experience

- 2026-06-01 · Claude · Lore links (voices→/dispatch, scene chars→/character); built /character/[slug]
  dossiers (ag, jules) with Development Records placeholder + A.G. locked visual anchors; home comic CTA
  → /dispatch/comics. Decisions: non-character content defaults to comic (type='comic'); character dev
  records (versions/prompts/images/tests) are the drift lever — specced in the comic plan. · branch feat/secondary-ui-overhaul
- 2026-06-01 · Claude · Seeded this AGENTS.md + the comic-experience plan; handed off the mobile comic
  work to Antigravity. · branch feat/secondary-ui-overhaul
