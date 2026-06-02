# SOP — Comic Panel Generation (Anti-Drift)

**Status:** DRAFT for Ernest's review · **Created:** 2026-06-01 · **Author:** Claude
**Read first:** `AGENTS.md`, `Marketing Pipeline/02-Characters/`, and
`Marketing Pipeline/Comic-Panel-Production-Notes.md`. This SOP operationalizes the locked
character canon plus the existing production notes into a repeatable, per-character procedure.
It invents no lore — every visual anchor is quoted from canon.

> **The problem this solves.** AI image tools redraw a character a little differently every
> generation — body shape shifts, a halo moves, a coat changes color, a terminal goes sleek.
> Across a multi-panel comic that reads as a *different character*. The fix is not "prompt
> harder"; it's **the same reference image + the same locked anchor block + a fixed template +
> a controlled seed + carried panel-to-panel state, every panel**, then a checklist before
> anything publishes.

## Source precedence (read before using any anchor)

This SOP draws on two canon layers. When they disagree, the **newer locked layer wins**:

1. **LOCKED (2026-05-28, governs):** `Character-Traits.md`, `A.G. AntiGravity.md`,
   `Jules Young Seagull.md`. These set **current names** (Beacon, Static, zClaude — *never*
   Pelican / Seagull / Gremlin) and **current roles** (A.G. = scene-only antigravity cameo).
2. **REFERENCE (2026-05-13, `locked: false`):** `Comic-Panel-Production-Notes.md`. Predates the
   rename, so its names (Pelican/Seagull/Gremlin) and its A.G.-as-demonstrator framing are
   **superseded**. But its **production craft** — continuity, tracking, panel-memory injection,
   dialogue rules, texture/style direction — is sound and adopted here (§3, §6–§8).

> **Two items from the reference doc, now resolved by evidence:** (a) The reference doc claimed
> Ernest has an *"anthropomorphic dog model"* — **this is wrong.** The actual locked base model
> (`Hermes-Media/Base Models/Ernest Of Gaia.png`, the `Triumph 2.png` banner, and the repo's
> `/lore/ernest.png`) is a **human** (curly hair, plaid shirt, headphones), matching the locked
> `Ernest Human Creator.md`. Ernest is the backstage human creator — used only for brand/host/
> banner imagery, **never an in-fiction scene character**, never with dialogue. No dog. (b) **Kaelie**, a multi-arm "workflow
> demonstrator" (image_21.png), is **PARKED** (Ernest, 2026-06-01): she's slated to become the
> face of a future **Paperclip AICompany** reporting line (Summer 2026, undocumented), **not** an
> NHW bird-roster character. Keep Kaelie and multi-arm characters **out of NHW panels** until that
> work is documented. See `02-Characters/Kaelie (PARKED — Paperclip AICompany).md`.

---

## Pronoun Ledger (LOCKED — misgendering is a blocking error)

Pronouns are **canon-locked** for every character. They govern every caption, speech bubble,
narration line, `alt` text, and metadata string. Misgendering a character is a **publish-blocking
error** (§10), the same severity as a redesigned visual anchor.

| Character | Pronouns | Watch-out |
|---|---|---|
| **Beacon** | **she/her** | — |
| **Static** | **she/her** | — |
| **zClaude** | **they/them** | a terminal/object — still **they/them**, never "it" |
| **A.G.** | **they/them** | LOCKED; never "he/she" for the hummingbird |
| **Jules** | **he/him** | — |
| **Ernest** | **they/them** | ⚠️ the human base model presents feminine (curly hair) — **do NOT default to she/her from the image.** Ernest is **they/them**, always. |
| Kaelie | — | parked; no pronoun assigned until the character is designed |

**Rules:**
- Narration *about* a character uses that character's pronouns (e.g. Static narrating Jules → "he").
- Ernest is referenced in text, never given dialogue — but any reference to Ernest is **they/them**.
- Do not infer pronouns from the visual (species, coat, voice, or apparent gender). Use this ledger.

---

## 0. Scope & current canon state

- **MVP is Build Log only** (`Static's Report: [Subject]`). Static narrates; Beacon is the
  in-fiction audience; the **subject varies** (most often Ernest). Other series are deferred
  until 10 Build Logs ship with low drift (`Character-Traits.md`).
- **Panel cast:** Static, Beacon, zClaude, A.G., Jules — plus **Ernest** when drawn as a Build
  Log *subject* or in a banner (locked dog model; never narrates). Don't add cast the script
  doesn't call for (esp. A.G. with no antigravity beat, Jules outside Jules Experience, or Kaelie
  at all until confirmed).
- **A.G. and Jules are scene-only / silent** unless a scene explicitly authorizes a line. A.G.
  appears **only** when an antigravity / hovering / weightlessness metaphor lands. Jules appears
  **only** in the Jules Experience series (deferred) — so MVP Build Logs normally exclude Jules.
- **Canon is LOCKED through 2027** (Trewkat-approved). Never use old names `pelican` / `gremlin`
  / `seagull` in art, prompts, or filenames. Never redesign a locked anchor "for variety."

---

## 1. The reference set (the single most important anti-drift lever)

Every character has a **canonical reference portrait** committed in the repo. These are the
ground truth you feed the generator — not a text description, the **actual image**.

> **Authoritative source models live in `C:\Users\Owner\.hermes\Hermes-Media\Base Models\`** —
> the named, high-res locked models behind the repo portraits (the `image_NN.png` labels in the
> production notes were dead chat-session names). Mapping (note: filenames use **pre-rename**
> names): `Gremlin.png` → **Static**, `Pelican the Guardian.png` → **Beacon**,
> `A.G. mechanical hummingbird antigravity.png` → **A.G.**, `Jules.png` → **Jules**,
> `Claude.png` → **zClaude** (confirmed), `Ernest Of Gaia.png` + `Triumph 2.png` (banner) →
> **Ernest (human)**, `Newsies Command Center Art Base.png` / `Command Center Scene w_Pelican.png`
> → the setting. These should be imported as the v1 reference assets when the Development Records
> store ships (see `docs/plans/character-dev-records.md`).

> ⚠️ **Copyright/trademark guard (zClaude).** zClaude is an **original generic vintage-1984 beige
> terminal** persona — deliberately distinct from Anthropic's "Claude" product so NHW does not
> infringe. **Never** depict the Anthropic/Claude name, logo, wordmark, or branding in panels;
> never imply official affiliation. The `Claude.png` base model is an internal reference label
> only — the published character is **zClaude**, the terminal.

| Character | Slug | Reference image | In MVP Build Logs? |
|---|---|---|---|
| Static (Noise Correspondent) | `static` | `public/lore/static.png` | ✅ narrator — usually present |
| Beacon (Signal Keeper) | `beacon` | `public/lore/beacon.png` | ✅ audience — often present |
| zClaude (Terminal) | `zclaude` | `public/lore/zclaude.png` | ◐ scene char + on-screen text |
| A.G. (AntiGravity) | `ag` | `public/lore/ag.png` | ◐ antigravity-metaphor cameo only |
| Jules (Young Seagull) | `jules` | `public/lore/jules.png` | ✗ Jules Experience only (deferred) |
| Ernest (human creator) | `ernest` | `public/lore/ernest.png` | ◐ as Build Log *subject* / banner only |

**Rules for the reference set:**
1. **Feed the portrait as an image reference** to every generation that includes that character
   (image-to-image, "character reference," IP-Adapter, or the tool's "reference image" slot).
   Text anchors (§2) are the *backup*, not the primary.
2. **One portrait = one identity.** Do not swap in a fan-favorite panel as the new reference —
   drift compounds. The `/lore/*.png` portraits are the locked source until Ernest approves a
   replacement *and* updates this table.
3. **Multi-character panels:** provide **every** present character's reference image. If the tool
   accepts only one reference, generate the dominant character first, then composite/inpaint the
   others against their own reference (see §9 multi-character note).
4. **Source of truth = the Development Records store** (built 2026-06-01;
   `docs/plans/character-dev-records.md`). Each character's authoritative reference is the
   **`current` record's reference image**, managed at **`/admin/characters/<slug>`**. The table
   above is the convenience/fallback view; when it disagrees with the `current` record, the record
   wins.

---

## 2. Per-character locked anchor blocks

Paste the character's block **verbatim** into the prompt's character slot. Quoted from canon — do
not paraphrase or "improve." The **Consistency Rule** is the line that prevents mid-comic drift.

### Static — `static` · **she/her** (Build Log narrator)
```
Static, a coastal seagull (seagull silhouette). LOCKED traits:
- Windswept feathers (expressive, not neat — shows motion and energy)
- Mischievous or knowing expression (rarely neutral; often smiling, eyebrow raised)
- Dynamic posture (in motion, active gestures, not stationary)
- Energetic presence; open, expressive hand/wing positioning
CONSISTENCY RULE: windswept feathers + motion + energy in panel 1 → same throughout.
Never suddenly calm or static mid-comic.
```

### Beacon — `beacon` · **she/her** (Build Log in-fiction audience)
```
Beacon, a coastal pelican (pelican silhouette). LOCKED traits:
- Navy coat with brass buttons (ALWAYS — defining trait)
- Calm, composed facial expression (never panicked, rarely smiling widely)
- Grounded posture (often seated or standing with confidence, not in motion)
- Professional bearing (composed hand positioning, not gesticulating wildly)
CONSISTENCY RULE: navy coat + brass buttons in panel 1 → same in every panel. Do not redesign.
```

### zClaude — `zclaude` · **they/them** (terminal; scene char + on-screen text)
```
zClaude, a vintage 1984 beige computer terminal (an object, not a bird). LOCKED traits:
- Beige casing (ALWAYS — 1984 terminal beige, warm and worn)
- Monospace text visible on screen (readouts, status displays)
- Vintage aesthetic (knobs, buttons, tactile interface — NOT sleek/modern)
- Technically precise framing (displays show data, not decoration); grounded presence
CONSISTENCY RULE: beige casing + monospace readouts in page 1 → same throughout.
Never modernize or "update" the aesthetic mid-narrative.
```

### A.G. — `ag` · **they/them** (antigravity-metaphor cameo only; silent)
```
A.G. (AntiGravity), a MECHANICAL hummingbird (engineered, not soft/cute). LOCKED traits:
- Mechanical hummingbird silhouette with precise, visible mechanism
- Gravity-defying halo around/above the body (THE defining anchor — a hovering/floating cue)
- Internal CRT-blue glow (consistent with brand)
- Motion blur / hover quality when in flight; glint/glare on metallic parts
CONSISTENCY RULE: gravity-defying halo + mechanical-hummingbird silhouette = A.G.
Do not redesign body shape, halo placement, or glow color mid-comic.
APPEARS ONLY when an antigravity / hovering / weightlessness metaphor is in the script. Silent.
```

### Jules — `jules` · **he/him** (Jules Experience only; deferred; silent)
```
Jules, a YOUNG seagull (curious, energetic, still learning). LOCKED traits:
- Young bearing; expressive feathers (shows emotion through movement/ruffling)
- Active, hands-on (working, building, discovering)
CONSISTENCY RULE: young + expressive + engaged throughout.
APPEARS ONLY in the Jules Experience series. Never narrates. Silent unless scene-authorized.
```

### Ernest — `ernest` · **they/them** (human creator; brand/banner only; NOT an in-fiction character)
```
Ernest, the HUMAN creator (NOT a bird, NOT a dog). Locked base model: "Ernest Of Gaia.png" —
curly-haired person, plaid shirt, headphones; coastal radio-host setting. Triumphant banner =
same human with arms raised ("Triumph 2.png").
- MAY be drawn as the human creator/host in brand, banner, and publication imagery (e.g. Medium
  article art — Ernest has real drawn content there). NOT an in-fiction NHW scene character: no
  role in a narrative comic panel, no attributed dialogue (locked Ernest Human Creator.md).
CONSISTENCY RULE: same human model across every depiction; do not restyle, do not anthropomorphize.
```
*(The old production-notes "dog model" line is debunked — every actual asset shows a human.)*

---

## 3. House style, palette & texture

### Style block (verbatim, every panel)
```
News Hub World house style: Solar Punk coastal sci-fi comic panel — CLEAN DIGITAL ILLUSTRATION
with precise lines, high-detail solarpunk integration, flat cel shading, warm-but-moody coastal
lighting, "Coastal Command Center" setting (maritime-industrial: driftwood, rusted struts).
Dark near-black background. Single comic panel, consistent character model sheet, identical art
style across the series.
TEXTURE (required): natural film grain over the clean illustration.
GLOW (required): internal CRT-blue light sources; "glint and glare" shaders on metallic parts.
```

### Palette
- **Panel art** uses the fuller solarpunk palette: deep coastal **teals & blues**, **amber**, and
  **bioluminescent green / CRT-blue glows**, on a deep near-black background — anchored to the
  brand accents **cyan #6CF0C2** and **amber #EEC059**.
- **Note the distinction:** the site UI is a strict two-token system (`nhw-cyan #6CF0C2` +
  `nhw-amber #EEC059` on `nhw-bg #040608`). That two-token rule is **UI chrome**, *not* a
  constraint on illustration — comic art may use the richer solarpunk range above. Keep the
  background deep near-black so panels sit cleanly on the dark site.

### Negative block (verbatim, every panel)
```
no style drift, no redesign of established characters, no photorealism, no 3D render, no anime
moe style, no extra limbs, no text artifacts/garbled text, no modern sleek UI, no bright/pastel
backgrounds, no off-palette colors, no watermark, no signature.
```
*(zClaude's on-screen monospace text is the exception — when zClaude is present, allow legible
monospace readouts and remove "no text artifacts" for that generation only.)*

---

## 4. Fixed prompt template

Assemble every panel prompt from these blocks in this order. **Only the SCENE and STATE-RECAP
blocks change between panels of the same comic** — everything else stays byte-for-byte identical.

```
[1 · STYLE BLOCK]      → §3, verbatim, identical every panel
[2 · CHARACTER BLOCK]  → §2 anchor block(s) for each character present, verbatim
[3 · STATE RECAP]      → §7 panel-memory injection: carried state from the previous panel
[4 · SCENE BLOCK]      → what's happening in THIS panel (action/staging only)
[5 · FRAME BLOCK]      → composition: shot size, who is where, Build Log framing
[6 · NEGATIVE BLOCK]   → §3 negative prompt, identical every panel
```

**Scene block rules (the variable part):**
- Describe action and staging only — **never** re-describe a character's body, color, or species
  (that's the locked CHARACTER block's job; re-describing invites reinterpretation).
- Honor the frame: Build Log = **Static reporting TO Beacon**. If both are present, Static is in
  motion / gesturing, Beacon composed / receiving (raised eyebrow, single nod).
- Name the subject only if the subject is *drawn* in the scene (zClaude, A.G., or Ernest as the
  thing Static reports on). Ernest-as-subject is often referenced, not always drawn.

---

## 5. Seed strategy

Seeds matter because a fixed seed + fixed prompt makes the model reproduce the same composition
and character rendering, so panel-to-panel changes come only from your SCENE/STATE edits.

1. **One comic = one base seed.** Pick a seed and **record it** (it goes into the Development
   Record for that publication). Reuse it for every panel; vary only SCENE + STATE RECAP.
2. **If the tool exposes seeds** (Imagen / Gemini image, Stable-Diffusion-family): lock the seed,
   lock all sampler settings, change only the variable blocks per panel.
3. **If the tool hides seeds** (ChatGPT / GPT-image, some Gemini surfaces): the **reference image
   (§1) + state recap (§7) become the primary consistency control.** Generate panels in a single
   continuous session/thread so the model keeps the character in context; lean on image-to-image
   off the approved reference.
4. **A "character lock" pass beats re-rolling.** If a character drifts in one panel, inpaint /
   regenerate **just that character region** against its reference rather than re-rolling the
   whole panel (which re-randomizes every character).
5. **Record what you used:** tool + model + seed (or "no seed exposed") + reference version →
   into the Development Record. A panel you can't reproduce is a panel you can't fix.

> **Tooling note.** Ernest's tool families are Claude, Google AI, and ChatGPT — for image gen,
> primarily **Google AI (Gemini / Imagen)** and **ChatGPT (GPT-image)**. The reference doc notes
> dedicated **Gemini Pro** resources for comic generation ("consistency over speed"). Prefer
> whichever exposes (a) a reference-image slot and (b) a seed; when neither exposes a seed, §1 +
> §7 carry the consistency.

---

## 6. Panel-to-panel continuity (from the production notes)

Treat all panels as one continuous sequence in the same world and timeline.

- **Spatial:** preserve left/right placement, orientation, and relative positioning from the
  prior panel. *If Beacon is seated left-of-center in panel 3, she isn't suddenly standing
  right-of-center in panel 4 without a transition.*
- **Emotional:** expressions and body language evolve **naturally** from prior dialogue/action —
  no random mood shifts without narrative cause.
- **Scene:** same room → same background elements (console, workbench, windows); same time of day
  → consistent lighting; same outfit → same clothes. Changes must be intentional and explained.

---

## 7. Character tracking + panel memory injection (the high-leverage technique)

Before describing each panel, build a **state recap** and inject it into the prompt (template
block 3). The production notes call this the single most powerful drift reducer.

**Track, per panel:**
1. **Which characters are present?** (list canonical names)
2. **Where are they?** (left/center/right · foreground/background · sitting/standing)
3. **Who is speaking, and what's their emotional state?**
4. **What changed from the last panel?** (positions, expression, focus, environment)

**Reuse this mapping from the previous panel unless the script changes it.** Example recap to
paste as block 3:
```
Panel X context:
- Present: Static (right, in motion), Beacon (left, seated, composed)
- Static is speaking/gesturing; Beacon is receiving (single composed nod)
- Same Coastal Command Center as panel X-1; dusk lighting, teal + amber glow
- Static's windswept feathers show motion; Beacon's navy coat + brass buttons clearly visible
```

---

## 8. Dialogue & speech-bubble rules

- **Attribution must be unambiguous:** bubble near the speaker's mouth, tail pointing to the
  speaker, expression matching the words (angry words → angry face). **Never** assign a line to a
  character other than the script specifies.
- **Reading order:** left-to-right, top-to-bottom — top bubble first, left character before right
  in the same row.
- **Pronouns bind every word on the page.** Speech bubbles, narration, captions, and `alt` text
  must use each character's locked pronouns (see the Pronoun Ledger). Never infer from the visual —
  esp. **Ernest = they/them** despite a feminine-presenting human model, and **zClaude = they/them**
  despite being an object (never "it").
- **Voice/silence rules still bind the art:** A.G. and Jules are **silent** unless the scene is
  explicitly authorized; Ernest gets **no** attributed dialogue (he never narrates/speaks);
  in a Build Log, dialogue is Static→Beacon. zClaude "speaks" as on-screen monospace text, not a
  speech bubble, when used as a terminal.

---

## 9. Procedure (run this for every comic)

1. **Read the script / Story Seed.** List exactly which characters appear and why. Reject any the
   script doesn't call for (esp. A.G. with no antigravity beat, Jules outside Jules Experience,
   Kaelie until confirmed).
2. **Pull the reference set** (§1) for every present character.
3. **Pick & record the base seed** (§5).
4. **Build panel 1's prompt** from the template (§4): style + locked anchors + (empty) state +
   scene + frame + negative.
5. **Generate panel 1.** Run the §10 checklist. Fix via character-lock inpaint, not full re-roll,
   where possible.
6. **For each next panel:** build the **state recap** (§7) from the previous panel, change only
   SCENE + STATE RECAP, keep seed + references identical, generate.
7. **Run the §10 checklist on the full set** (cross-panel consistency, not just per-panel).
8. **Log it** into the character's Development Record(s): final prompts, seed, tool/model,
   reference version, panel images, checklist result (see the storage spec).
9. **Only then** attach panels to the publication (`comic_panels`) and move it to
   `pending_review`.

**Multi-character panels:** feed every present character's reference. If the tool takes one
reference, generate the dominant character to the locked anchor, then inpaint each additional
character against *its* reference. Verify the Build Log staging (Static→Beacon) survived.

---

## 10. Pre-publish on-model checklist

Run **per panel** and then **across the whole set**. Any ❌ blocks publishing.

**Per character present:**
- [ ] **Static:** windswept feathers + motion/energy + mischievous/knowing expression present?
- [ ] **Beacon:** navy coat **with brass buttons** + calm composed expression + grounded posture?
- [ ] **zClaude:** **beige** 1984 casing + visible **monospace** readout + vintage (not sleek)?
- [ ] **A.G.:** mechanical-hummingbird silhouette + **gravity-defying halo** + CRT-blue glow +
      hover/motion-blur? **And** is an antigravity/hovering metaphor actually in this scene?
- [ ] **Jules:** young + expressive feathers + hands-on? **And** is this Jules Experience content?
- [ ] **Ernest:** locked dog model + (banners) arms raised? **And** no dialogue attributed to him?

**Frame & canon:**
- [ ] Build Log staging correct: Static reporting **to** Beacon (if both present)?
- [ ] No scene-only character is narrating/speaking unless explicitly scene-authorized?
- [ ] No off-roster / uninvited character added (incl. Kaelie until confirmed)?
- [ ] No old names (`pelican`/`gremlin`/`seagull`) implied by the redesign?

**Continuity & dialogue (§6–§8):**
- [ ] Positions follow logically from the previous panel (no unexplained jumps)?
- [ ] Expressions evolve from prior action (no random mood shifts)?
- [ ] Same environment/lighting/outfit unless a change is narratively explained?
- [ ] Every speech bubble correctly attributed (tail → right speaker, emotion matches)?
- [ ] **Pronouns correct everywhere** (bubbles, narration, captions, `alt`) per the Pronoun
      Ledger? (Ernest = **they/them** — not she/her from the image; zClaude = **they/them** — not "it".)

**Style & cross-panel:**
- [ ] Palette holds (deep near-black bg; teal/blue + amber + bioluminescent/CRT-blue glow;
      brand cyan #6CF0C2 + amber #EEC059 anchored)?
- [ ] Film grain + CRT-blue glow + metallic glint present; house style consistent panel-to-panel?
- [ ] **Same character model across all panels** — body shape, colors, defining anchor unchanged?
- [ ] No garbled text artifacts (except intended zClaude monospace)?

**Reproducibility:**
- [ ] Seed (or "no seed exposed"), tool/model, reference version, and final prompts recorded in
      the Development Record?

> If a panel fails the cross-panel check, the cheapest fix is almost always a **character-lock
> inpaint against the reference**, not a full re-roll. Re-rolling re-randomizes everyone.

---

## 11. When drift still happens

1. **Diagnose which anchor moved** (use §10 to name it — "Beacon lost the brass buttons").
2. **Inpaint just that region** against the reference; keep the rest of the panel.
3. If a character drifts **repeatedly**, the reference portrait may be ambiguous → flag Ernest to
   approve a sharper reference, then update §1 **and** the Development Record (don't silently
   swap).
4. Log the drift + fix in the Development Record so the pattern is visible over time — recurring
   drift on one anchor is the signal that the reference or anchor wording needs strengthening.

---

## Open questions for Ernest

1. **Kaelie:** ✅ RESOLVED (2026-06-01) — PARKED. Kaelie (and multi-arm characters) are archived
   for a future **Paperclip AICompany** reporting line, not the NHW bird roster; kept out of
   panels. See `02-Characters/Kaelie (PARKED — Paperclip AICompany).md`. Revisit when that Summer
   2026 work is documented.
2. **Ernest's "dog model":** ✅ RESOLVED — debunked (Ernest is the **human** creator). Ernest
   **may be drawn** as the human creator/host in brand, banner, and **publication art (e.g.
   Medium)** — but never as an in-fiction NHW scene character with dialogue.
3. **Locked source images:** ✅ RESOLVED — in `Hermes-Media\Base Models\`; `Claude.png` =
   **zClaude** confirmed. **Copy** them into the repo (`public/character-records/`, resized) on
   import rather than referencing the Hermes path.
4. **Palette latitude:** ✅ RESOLVED — comic art uses the fuller solarpunk palette (teals/blues +
   bioluminescent green / CRT-blue glow) on near-black; the website UI stays strict two-token
   cyan+amber.
