# Plan — Character Development Records storage

**Status:** ✅ BUILT & VERIFIED 2026-06-01 (D1–D6) on `feat/character-dev-records` — pending merge to main + VPS deploy.
**Created:** 2026-06-01 · **Author:** Claude · **Read `AGENTS.md` first.** Verify on `localhost:3001`.

**Approved decisions (2026-06-01):** (1) copy Base Models into the repo
(`public/character-records/`, resized) on import — don't reference the Hermes path; (2) comic art
may use the fuller solarpunk palette while UI stays two-token; (3) `Claude.png` = zClaude
(confirmed) — but **never depict Anthropic/Claude branding** in public art (zClaude is an original
persona); (4) Ernest may be drawn as the **human** creator in brand/banner/publication art, never
as an in-fiction scene character.

## Goal

Give Ernest a place to store, **per scene-character**, the working record of how that character's
art is produced: **versions, prompts, reference images, and tests.** This is the primary lever
against panel/character **drift** — the on-model checklist in `docs/panel-generation-sop.md` only
works if the prompts, seeds, and reference images that produced an on-model panel are *kept*.

The public `/character/<slug>` page (currently a placeholder under "DEVELOPMENT RECORDS") renders
a **curated, read-only** view; the full record set is admin-only.

## What exists today (build on it, don't reinvent)

- `/character/[slug]/page.tsx` — static dossier for `ag`, `jules`; CANON section + a placeholder
  **DEVELOPMENT RECORDS** section. Currently `force-static` with a hardcoded `CHARACTERS` map.
- `src/lib/db.ts` — SQLite via `better-sqlite3`; schema created/migrated in `initSchema()` with
  **guarded** `ALTER TABLE`s (the established migration pattern — follow it exactly).
- `src/lib/auth.ts` — `requireAdmin()` (pages → redirect to /login), `requireAdminApi()`
  (API → 401 JSON), `redirectTarget()` (host-aware redirects). Reuse these; don't roll new auth.
- Admin board: `app/admin/page.tsx` (Kanban), `app/admin/new/page.tsx`, `app/admin/[id]/page.tsx`;
  content CRUD at `app/api/content/route.ts` + `app/api/content/[id]/route.ts`. **Mirror these
  patterns** for the new admin pages/routes.
- `public/lore/<slug>.png` — the current locked reference portraits (the SOP §1 reference set).
- **Pre-existing locked model images — LOCATED.** The authoritative high-res base models live in
  `C:\Users\Owner\.hermes\Hermes-Media\Base Models\` (the production notes' `image_NN.png` labels
  were dead chat-session names). Seed each character's **v1 `character_record`** from these rather
  than starting empty. Mapping (filenames use **pre-rename** names — map old→new on import):
  `Gremlin.png`→`static`, `Pelican the Guardian.png`→`beacon`,
  `A.G. mechanical hummingbird antigravity.png`→`ag`, `Jules.png`→`jules`, `Claude.png`→`zclaude`
  (confirm), `Ernest Of Gaia.png`+`Triumph 2.png`→`ernest` (human — no dog). `Hermes-Media` also
  holds `News Art/` (strip test outputs) usable as `test_panel` / `drift_example` assets. **Resize
  on import** (these run 1–8 MB).
- Image storage convention (from `AGENTS.md`): committed brand art lives in `public/comics/`,
  `public/lore/`; **`public/media/*` is gitignored** (runtime-generated). Dev-record reference
  images are *curated brand reference*, so they belong in a **committed** path (see Ticket 4).

## Data model

Two new tables. Names mirror the existing `content` style (snake_case, `datetime('now')`
defaults, guarded creation in `initSchema()`).

### `character_record`
One row per **version** of a character's visual development (a "Development Record").

| Column | Type | Notes |
|---|---|---|
| `id` | INTEGER PK AUTOINCREMENT | |
| `character` | TEXT NOT NULL | slug: `ag` \| `jules` \| `beacon` \| `static` \| `zclaude` \| `ernest` (Ernest has a locked dog model — SOP §2) |
| `version` | INTEGER NOT NULL | monotonic per character (v1, v2, …); enforced in app layer |
| `title` | TEXT NOT NULL | short label, e.g. "A.G. v2 — sharper halo" |
| `summary` | TEXT | what changed / why this version exists |
| `status` | TEXT NOT NULL DEFAULT 'draft' | `draft` \| `current` \| `superseded` — exactly one `current` per character |
| `prompt_full` | TEXT | the full assembled prompt (SOP §3) that produced this version |
| `style_block` | TEXT | SOP §4 style block used (snapshot — style can evolve) |
| `negative_block` | TEXT | SOP §4 negative block used |
| `seed` | TEXT | base seed, or literal `'no seed exposed'` |
| `tool` | TEXT | e.g. `google-ai/imagen`, `chatgpt/gpt-image` |
| `reference_image` | TEXT | path to the locked reference portrait for this version (e.g. `/lore/ag.png` or a committed `/character-records/ag/v2/ref.png`) |
| `is_public` | INTEGER NOT NULL DEFAULT 0 | 1 = include in the curated public view |
| `created_at` / `updated_at` | TEXT | `datetime('now')` |

### `character_record_asset`
Many rows per record: the reference/test images attached to a version.

| Column | Type | Notes |
|---|---|---|
| `id` | INTEGER PK AUTOINCREMENT | |
| `record_id` | INTEGER NOT NULL | FK → `character_record.id` (`foreign_keys = ON` is already set) |
| `kind` | TEXT NOT NULL | `reference` \| `test_panel` \| `drift_example` \| `approved_panel` |
| `image_path` | TEXT NOT NULL | committed path under `public/character-records/<slug>/…` |
| `caption` | TEXT | what this shows |
| `checklist_result` | TEXT | JSON: SOP §10 on-model checklist pass/fail per anchor (for `test_panel`) |
| `is_public` | INTEGER NOT NULL DEFAULT 0 | 1 = show in curated public view |
| `sort_order` | INTEGER NOT NULL DEFAULT 0 | display order |
| `created_at` | TEXT | `datetime('now')` |

**Design choices (call out for review):**
- **Two tables, not JSON-in-one-column.** Tests/reference images are a 1-to-many set queried and
  curated independently (some public, some not) — a child table beats a JSON blob here. (Contrast
  `content.comic_panels`, which is panel JSON because it's always read as one unit.)
- **`status='current'` is the canon pointer.** The SOP's §1 reference table becomes
  *derived*: "current reference image for `<slug>`" = the `current` record's `reference_image`.
  This is what makes the store the anti-drift source of truth instead of the hand-maintained table.
- **`is_public` on both tables** gives Ernest a clean curated/public split without a separate
  publish pipeline — the public page filters `is_public = 1`.
- **No `tier`/paywall.** Out of scope (consistent with the comic plan's Phase-1 free-only stance).

## Admin entry path

Mirror the existing admin board. All gated by `requireAdmin()` / `requireAdminApi()`.

- **Pages**
  - `app/admin/characters/page.tsx` — list characters → record count + which version is `current`.
  - `app/admin/characters/[slug]/page.tsx` — records for one character; "New version" button;
    per-record edit; toggle `current`; toggle `is_public`.
  - `app/admin/characters/[slug]/[recordId]/page.tsx` — the record editor: prompt/style/negative/
    seed/tool fields + asset uploader (reference, test panels, drift examples) with captions and
    per-asset `is_public` + `checklist_result`.
- **API** (mirror `app/api/content`)
  - `app/api/character-records/route.ts` — `GET` (list, admin) / `POST` (create version).
  - `app/api/character-records/[id]/route.ts` — `GET` / `PATCH` / `DELETE`.
  - `app/api/character-records/[id]/assets/route.ts` — `POST` (attach asset) / `GET`.
  - `app/api/character-records/assets/[assetId]/route.ts` — `PATCH` / `DELETE`.
  - **Image upload:** write to `public/character-records/<slug>/<recordId>/<filename>` (committed
    brand reference, not `public/media`). Validate content-type + size; store the returned path.
- **Reuse**, don't reinvent: same session cookie, same 401-JSON-for-API / redirect-for-pages split,
  same conventional-commit + branch-then-main deploy flow.

## Public render (curated view)

`/character/[slug]/page.tsx` keeps its static **CANON** section (the locked anchors stay
hardcoded — they're canon, not user data). The **DEVELOPMENT RECORDS** section becomes
data-driven:

- Switch the page from pure `force-static` to reading the DB (or `generateStaticParams` +
  revalidate) — match whatever the rest of the app uses for DB-backed pages.
- Render **only** `character_record.is_public = 1`, newest/`current` first: version label,
  summary, the public reference image, and any `is_public` test/approved-panel assets in a small
  gallery. **Never render** `prompt_full` / `seed` / `tool` publicly unless an explicit
  `is_public` field on those is added later — treat prompts/seeds as backstage by default.
- Empty state: keep the current placeholder copy when a character has no public records yet.
- Extend coverage beyond `ag`/`jules`: `beacon`/`static`/`zclaude` are publishing characters with
  `/dispatch` pages, but they still have visual anchors and can have dev records. Decide whether
  their records surface on `/character/<slug>` (new) or a section of their dispatch — **open
  question for Ernest** (see below).

## Tickets

**D1 — Schema.** Add `character_record` + `character_record_asset` to `initSchema()` using the
guarded `CREATE TABLE IF NOT EXISTS` + guarded `ALTER` pattern. Add TS types to
`src/types/index.ts`. **AC:** tables created on boot; re-running boot is a no-op; types compile.

**D2 — Admin API.** Implement the `character-records` routes above with `requireAdminApi()`.
Enforce "exactly one `current` per character" (setting one `current` clears the others in a
transaction). **AC:** unauthorized → 401 JSON; CRUD works; `current` invariant holds.

**D3 — Image upload.** Endpoint writes validated images to
`public/character-records/<slug>/<recordId>/`; rejects oversized/non-image; returns the path.
**AC:** an uploaded reference appears at its committed path and is referenced by the asset row.

**D4 — Admin UI.** The three admin pages; mirror the existing board's styling/tokens
(`nhw-*`, dark-only). Version creation, edit, toggle `current`, toggle `is_public`, asset
management with captions + checklist result. **AC:** Ernest can create a v1 record for `ag`,
upload a reference + a test panel, mark it `current` + `is_public`, all from the admin UI.

**D5 — Public curated view.** Make `/character/[slug]` render `is_public` records; keep CANON
static; keep empty-state. Never leak prompts/seeds. **AC:** a public record set shows on
`/character/ag`; backstage fields are absent from page source.

**D6 — Close the SOP loop.** Update `docs/panel-generation-sop.md` §1 to note the reference set is
now derived from the `current` record per character (replace the hand-maintained table with "see
admin → characters"). **AC:** SOP and store agree on the source of truth.

## Acceptance criteria (whole feature)

- Ernest can, for any of the five characters, create a versioned Development Record holding the
  prompt, style/negative block, seed, tool, a reference image, and test panels with checklist
  results — entirely through the admin UI.
- Exactly one record per character is `current`; the SOP's reference image derives from it.
- The public `/character/<slug>` page shows a curated, read-only view of `is_public` records and
  leaks no prompts or seeds.
- Schema migrations are guarded and idempotent; auth reuses the existing helpers; styling uses the
  locked `nhw-*` dark theme. No character canon is modified.

## Guardrails / out of scope

- **Do NOT** modify character canon or the locked CANON anchors on the page (they stay hardcoded).
- **Do NOT** build a paywall/`tier` gate (free-only, per the comic plan).
- **Do NOT** put prompts/seeds in the public view by default (backstage data).
- **Do NOT** store reference images in `public/media/*` (gitignored) — use the committed
  `public/character-records/` path so brand reference survives deploys.
- Keep image weight sane (resize references/panels; current `/lore/*` art runs 2–8 MB — too heavy
  for a gallery).

## Open questions for Ernest

1. **Scope of characters:** dev records for all five, or scene-only (`ag`, `jules`) for now?
2. **Where do publishing characters' records live** — a new `/character/<slug>` for
   `beacon`/`static`/`zclaude`, or a section inside their existing `/dispatch/<char>` pages?
3. **Public exposure of prompts:** ever show the prompt/seed publicly (transparency angle), or
   keep them permanently backstage?
4. **Reference-image authority:** when a new `current` version changes the reference, should the
   committed `/lore/<slug>.png` be auto-updated too, or stay the marketing portrait while the
   record holds the generation reference separately?
