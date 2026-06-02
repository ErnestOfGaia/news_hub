# Plan — Mobile-first Comic Experience

**Owner:** Antigravity IDE · **Handoff by:** Claude · **Created:** 2026-06-01
**Read `AGENTS.md` first.** Branch off `main` (after `feat/secondary-ui-overhaul` merges) as
`feat/comic-experience`. Verify everything on a **phone-sized viewport** at `localhost:3001`.

## Goal

A genuinely good **phone** reading experience for comics. Tapping the home "Comic Book" module opens a
**list of comic-only publications**; tapping one opens it in a full-screen, swipeable page-flip viewer.

## Content taxonomy (the decision)

Two publication kinds, distinguished by `type`:

| Kind | `type` | Body | Panels | Surfaced as | Rendered by |
|---|---|---|---|---|---|
| **Comic publication** | `comic` | minimal/none | the content itself | the comics list → viewer | `ComicStripViewer` (page-flip) |
| **Multimedia article** | `article` / `post` | prose-forward | inline beats | `/signals`, dispatch feeds | inline stacked panels (MarkdownRenderer) |

Inline-article panels (e.g. Static's Report) **stay inline** — do not route them into the viewer.
The viewer is only for `type='comic'` publications.

**Default rule (Ernest, 2026-06-01):** content **not assigned to a publishing character**
(beacon / static / zclaude) is a **comic** by default — `character='comics'`, `type='comic'`, lives
under `/dispatch/comics`. Publishing-character content is a dispatch; everything else is a comic.

## Current state (what exists)

- `src/components/ui/ComicStripViewer.tsx` — full-screen viewer: one page at a time, Prev/Next + page
  counter, keyboard (←/→/Esc), focus trap, caption support, `tier` prop (reserved for future paid gating),
  empty-state fallback. **Built and working, but desktop-oriented (button nav, no touch).**
- `src/components/ui/WorldModuleComic.tsx` — the home "MODULE: CLICK TO OPEN COMIC BOOK" button. Opens the
  viewer but with `NEWSY_PANELS = []` (placeholder) → opens empty. **Needs rewiring (see Ticket 3).**
- `src/app/dispatch/comics/page.tsx` — already lists `character='comics'` publications with cover images.
- `src/app/dispatch/comics/[slug]/page.tsx` — comic detail, currently renders panels stacked.
- Comic rows today: `character='comics'`, `type='comic'`, `comic_panels` = legacy `string[]` of
  `/comics/<slug>/N.png` (images committed in `public/comics/`).

## Tickets

**C1 — Formalize `type='comic'`.** Add `'comic'` to the `ContentType` union in `src/types/index.ts`
(currently `'post' | 'article'`). Add a "Comic" option to the admin Type `<select>` (new + edit forms).
No DB migration needed (column is free-text). AC: admin can create a comic; types compile.

**C2 — Comics list as the entry point.** Decide & implement how the list of comic publications is reached:
- The home "Comic Book" CTA should open the **list of comic-only publications**, not a single comic.
- Simplest: the CTA links to `/dispatch/comics` (already the list). Ensure that page is excellent on
  mobile (1-col, tappable cards, cover art legible). AC: from home on a phone, one tap reaches a clean,
  scrollable list of comics.

**C3 — Each comic opens the mobile viewer.** From the comics list (or comic detail), tapping a comic opens
`ComicStripViewer` with that comic's panels (parse `comic_panels`, pass through — viewer already handles
both shapes). Remove the empty `NEWSY_PANELS` placeholder.

**Implementation pattern (decided 2026-06-01):** keep `dispatch/comics/[slug]/page.tsx` as a **server
component** (it owns `generateMetadata` which needs async params and the DB query). Mount a thin
`ComicDetailClient.tsx` (`'use client'` island) as the sole return value. The client island receives
pre-parsed panels as props and renders `ComicStripViewer` immediately. This is the canonical pattern for
any route that needs both server-side data fetching and a full-screen interactive viewer — server component
fetches, client island renders.

AC: tapping a comic flips through its real panels.

**C4 — Make the viewer phone-first.** Enhance `ComicStripViewer`:
- **Swipe** left/right to change pages (touch); keep keyboard for desktop.
- **Tap zones:** left third = prev, right third = next (with a subtle hint on first open).
- **Responsive layout:** panel fills width on phone (`object-contain`, no overflow); nav controls reachable
  with a thumb (bottom, large tap targets ≥44px); page counter visible.
- **No body scroll / no rubber-banding** while open; lock background scroll. Esc/✕/back closes.
- Respect safe-area insets (notch). AC: smooth, swipeable, thumb-reachable on a phone viewport; no layout
  break at 360px wide.

**C5 — Cover & metadata.** Comics list cards show cover (panel 1 or a `cover` field), title, date. Optional:
a short synopsis/`excerpt`. AC: list reads like a shelf of comic books.

## Related work — Character Development Records (separate, can follow comics)

Scene-character dossiers now exist at `/character/<slug>` (ag, jules) with a **Development Records**
section that's currently a placeholder. Build the storage so Ernest can log, per character: **versions,
prompts, reference images, and tests** — the working record that keeps panel art on-model (this is the
primary lever against panel/character *drift*). Likely admin-gated CRUD or a structured file/DB store;
the `/character/<slug>` public page renders the current canon + (optionally) a curated view of records.
A.G.'s LOCKED visual anchors are already shown there as the reference. Spec this as its own ticket set
when comics land.

## Guardrails / out of scope

- **Do NOT** change how inline-article panels render (Static's Report stays stacked inline).
- **Do NOT** build the paid/premium gate now — the `tier` prop is reserved; free view only (Phase 1).
- **Do NOT** touch character canon, dark-only theme tokens, or the host-aware redirect pattern (see AGENTS.md).
- Keep image weight sane — the `public/lore/*` and any new covers should be reasonably sized (the current
  banner art is 2–8 MB each; resize comic covers for mobile).

## Verify

- Phone viewport (≤390px): home → Comic Book → list → tap comic → swipeable viewer → close.
- Desktop still works (keyboard + buttons).
- `docker compose up -d --build` from the repo dir; check `localhost:3001`.
- Update the AGENTS.md Working Log when done.
