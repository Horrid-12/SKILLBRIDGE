# Taskflow.md — Hackathon Roadmap

## Status

| Site  | Problem Statement | Frontend | Backend | Status    |
|-------|-------------------|----------|---------|-----------|
| SkillBridge | SIH 26134 - Ministry | Complete | Complete | Complete |

---

## Site-B — SkillBridge (Ministry Problem Statement SIH 26134)

### Phase 1: Scaffold (DONE)
- [x] Create folder structure
- [x] Frontend boilerplate (Next.js 14+, Tailwind, TypeScript)
- [x] Backend boilerplate (FastAPI, Pydantic, SQLite)
- [x] README with run instructions

### Phase 2: Core Features (DONE)
- [x] Define data models and DB schema (`storage.py`, `models.py`)
- [x] Backend API endpoints (Dashboard, Courses, Skill Gaps, Capacity Simulator, Employers, Districts, AI Curriculum Auditor)
- [x] Frontend pages and routing (`/`, `/dashboard`, `/courses`, `/skill-gaps`, `/employers`, `/district-plans`, `/curriculum-advisor`)
- [x] Interactive UI components (Navbar, Footer, StatCard, SkillGapBar, CourseModal, CurriculumSimulator, EmployerModal)
- [x] Frontend ↔ Backend integration with live failover fallback

### Phase 3: Polish (DONE)
- [x] UI/UX refinement (Dark glassmorphism, responsive charts, glowing badges, animations)
- [x] Error handling, search queries, and real-time state mutations
- [x] Automated testing and compilation checks
- [x] Documentation & run instructions

### GREAT UI MAKEOVER — Implementation Plan v1 (added 2026-09-08, detailed 2026-09-10)

> Goal: kill the "vibecoded" look (every page restyle-able in ONE pass, consistent tokens, no Tailwind hacks).
> DIRECTION LOCKED 2026-09-10 (ojas50) → Naukri-inspired + custom palette (sun-yellow/neon-orange/platinum/deep-red/charcoal/cyan). See `Makeover_Spec.md`.

⚠️ **Palette conflict flagged 2026-09-22** — the design-system audit (below, "Phase D") prescribes a *different* palette (navy #2A4B8D / deep-teal #0F766E / slate neutrals) + Geist Sans/Mono instead of the locked sun/neon/cyan palette + Inter. **See the decision prompt at the end of Phase D.** Adding this as a separate phase so it can be evaluated without silently invalidating the work already built (tokens.css, all token-driven classes, 10 commits).

#### Compass — "Simple & Professional" (check every change against these)
1. **Clarity over decoration** — cards carry one primary message; one primary action per screen (neon-orange).
2. **Whitespace is design** — consistent 24px gutter, 16-px radii, generous padding; no cramped panels.
3. **Type hierarchy does the talking** — display > title > section > body > caption; keep sentence-case copy.
4. **Data is scannable** — tables: 1px platinum hairlines, 12–14px line height, aligned numerals, no zebra stripes.
5. **Calm interactions** — hover = lift + border tint (sun-yellow/40); no bouncy/glow animations.
6. **No gradients-as-color** — flat fills only; the single allowed gradient is the SkillBridge brand mark square.
7. **Every screen reads in BOTH themes** before a page is "done" (light is the showcase default).

#### Naukri-alignment checkpoints (evidence per page — checklist to tick in commits)
- [ ] Clean top nav: white/charcoal bar, brand mark left, nav links center, avatar/CTA right (login/register CTA = neon-orange).
- [ ] Hero/entry: big title + one search-or-focused action on the landing + dashboard — whitespace-first.
- [ ] Metric rows: white Card + MetricTile (label caption / big mono number / delta chip) — nothing glassy.
- [ ] Status words: tinted StatusBadge (cyan=healthy, sun-yellow=warning, deep-red=critical, platinum=neutral).
- [ ] Tables/lists: platinum hairlines, no emojis, row hover tint, aligned numbers, sortable headers look.
- [ ] Modals: centered, scrim rgba(20,20,20,0.5), 16px radius, focus trap + Esc (keep current behavior).
- [ ] Mobile: nav collapses to a single bar with hamburger; cards go full-width; tables scroll horizontally.
- [ ] Dark mode = same layout/tokens, only surface + text swap (charcoal backgrounds) — accents keep hexes.

---

#### Phase 0 — Baseline & Scoping (tomorrow, do FIRST, do NOT touch paint)
- [x] Lock design direction (DONE — Makeover_Spec.md v1, Naukri-insp. + custom palette)
- [x] Clear the quick functional bugs (all 24 BUGs ✅ Fixed)
- [x] User-requested removals (commit `3a16e30` on `ui-makeover`): SIH status banner, filler labels (AI chip / "SIH Final-Round Prototype" / "Personal Project"), all input `placeholder=`, admin nav group → "Admin" dropdown, `overflow-x: clip` guard
- [ ] Baseline snapshot: `npm run build` green, screenshot ALL 18 routes in dark AND light, log console errors
- [x] Create `ui-makeover` git branch off main (main stays deployable)
- [ ] Pain-inventory: grep counts for legacy colors/classes to delete (baseline numbers for the kill-list)
- [ ] Install `lucide-react` + `next/font` @inter (dependency commit, no visual change)

#### Phase 0.5 — Site Hygiene & Detail Pass (ojas50 list, 2026-09-19) — do alongside Phase 0/1
- [x] 1. Remove ALL emojis from rendered UI: DONE 2026-09-19 — `lucide-react` installed; 186 emoji/dingbat chars across 27 files swept to lucide icons (9 commits); verification grep = 0 remaining (plain →/•/▲ glyphs kept as typography)
- [x] 2. Find broken links: AUDITED 2026-09-19 — all 50 hrefs (incl. template + footer) resolve to real routes; no `href="#"`, no dead anchors (0 broken)
- [x] 3. Mobile menu: polished 2026-09-19 — drawer grouped into Main/Explore/Admin sections, active states, 44px tap targets
- [x] 4. Favicon: DONE `src/app/icon.svg` (bolt, sun-yellow→neon-orange) via PR #2
- [x] 5. Fix page titles: DONE per-route via `SetPageTitle` (all 18 routes) via PR #2
- [x] 6. Meta descriptions: DONE per-route in `SetPageTitle` + layout fallback via PR #2
- [x] 7. Fix footer links: VERIFIED — all 11 footer hrefs hit real routes (audit above)
- [x] 8. Custom 404 page: DONE `src/app/not-found.tsx` via PR #2
- [x] 9. Copyright year: DONE `new Date().getFullYear()` via PR #2
- [x] 10. Compress images: AUDITED — frontend has NO images to compress (no `public/`, zero `<img>`/Next Image; assets are SVG charts only) — nothing to do
- [x] 11. Fix broken buttons: SWEPT — every `<button>` has a handler or type; no inert controls
- [x] 12. Success messages: VERIFIED — register auto-logs-in, "✓ Saved", district "Copied", employer modals "Submitted!" screens, policy success toast already cover all actions
- [x] 13. Error messages: VERIFIED — inline error banners on login/register/forgot + modal fallbacks; no silent failures
- [x] 14. Fix mobile overflow: static pass 2026-09-19 — hero blob `w-[400px]→w-[300px] sm:w-[500px]`; `overflow-x: clip` guard; tables scoped internally
- [x] 15. Logo clickable: VERIFIED — Navbar brand → `/`; only other brand sits in footer (no logo link there, N/A)
- [x] 16. Phone clickable in footer: DONE `tel:+918530951108` via PR #2
- [x] 17. Email clickable in footer: DONE `mailto:ojaskhodaskar2026@gmail.com` via PR #2
- [ ] 18. Mobile optimise: static pass done (item 14); DEVICE QA at ≤390px on all 18 routes still pending (real-device sweep)

#### Phase 1 — Design Tokens (anti-vibecode foundation; visual change begins here)
- [x] Create `src/app/tokens.css`: DONE — full var set for BOTH themes (`--sb-*` prefixed): six-color system +
      semantic surfaces/text/hairlines + themed CTA pills + fit gradients + focus rings; imported in layout.tsx before globals.css
- [x] Tailwind config: ADDED token color map (ink/ink-muted/ink-faint/canvas/surface/raised/line/sun/sun-strong/neon/
      platinum/crimson/crimson-strong/charcoal/cyan-accent/cyan-strong → CSS vars, theme-aware). LEGACY brand/cyber/fit
      groups KEPT for deployability — DELETE deferred to Phase 4 sweep (deleting now would silently break ~100s of classes)
- [x] globals.css: revalued ALL legacy vars (`--background/--foreground/--panel/--hairline/--navbar/--primary/--accent-*/--chart-*/--fit-gradient`)
      to `--sb-*` tokens; body → flat canvas (radial gradients gone); glass-card → solid surface + platinum hairline;
      btn-glow → neon-orange CTA (light `#C2410C`/dark `#D85400`, white text); btn-fit/bar-fit/ring-fit/text-fit-gradient →
      cyan↔sun; badges theme-automatic via `--accent-*`
- [x] always-dark block DELETED (Footer converted to tokens; navbar strip already gone) — light-mode Tailwind-remap block KEPT (still needed by pages until Phase 4)
- [x] Kill-list sweep shared chrome: Navbar + Footer fully converted to token classes (zero `blue-*`/`slate-*`/legacy accents); AreaChart still pending
- [x] **GATE: build green; both themes load with ZERO legacy paint left (spot-check dashboard + courses + login)** — completed 2026-12-01 across all 18 routes + 6 shared modals; obsolete light-mode remap deleted from `globals.css`

#### CONTRACT — palette, shades, and the "proof" table (only source of truth)
| Token           | Base hex   | Use on light (text/icon)            | Use on dark               | Verified contrast vs white |
|-----------------|-----------|-------------------------------------|---------------------------|---------------------------|
| sun-yellow      | `#FFC400` | accents, selected, warn-chip; **text → `#B45309`** | accents, warn-chips, focus | text-shade `#B45309` ≈ 4.6:1 |
| neon-orange     | `#FF6D00` | **primary CTA bg `#C2410C`** w/ white text (AA); neon reserved for highlights | CTAs `#D85400` (white text) | CTA `#C2410C` ≈ 4.6:1; `#D85400` ≈ 4.0:1 (large/UI ok) |
| platinum        | `#E5E4E2` | hairlines, ghost fills, avatar bg    | hairlines `rgba(229,228,226,0.14)` | borders only (not text) |
| deep-red        | `#B71C1C` | critical text/badges/errors (AA)     | `#DC2626` for dark contrast | `#B71C1C` ≈ 7.3:1 |
| charcoal        | `#242424` | body text, icons                     | page bg `#141414`, surface `#1F1F1F`, raised `#2A2A2A` | `#242424` ≈ 13.4:1 |
| cyan            | `#00E5FF` | links/info/data-series; **text → `#0E7490`** | links, info, series-A pops | text-shade `#0E7490` ≈ 4.6:1 |
| (derived) light |           | canvas `#F6F6F4`, surface `#FFF`, hairlines `#E5E4E2` | — | slate text on `#F6F6F4` ≥ 4.5 |
| (derived) dark  |           | —                                  | html bg `#141414`, surface `#1F1F1F` | light-text on `#141414` ≥ 8:1 |

Rule: base hexes are for dark surfaces, charts, and UI accents; the **-text/-bg "strong" shades above are
the only ones allowed for text/buttons on light** — this is what keeps the palette usable, not decorative.

#### Phase 2 — Component Library (kill the repetition; pages become thin shells)
- [ ] Inventory repeated atoms across the 18 routes + 7 modals (cards, metric tiles, badges, buttons, inputs,
      modals, tabs, section headers, tables) with usage counts → drive build order (formal pass still pending; driving on demand instead)
- [x] Extract `src/components/ui/`: `Button` (primary/neon, default, ghost, danger), `Card`, `Tag` (tinted chips via
      badge tokens), `SectionHeader` — done; `MetricTile`, `Modal`/`Field`/`TabBar`/`TableRow`/`EmptyState`/`StatDelta` still to extract
- [x] Migrate shared components (Navbar, Footer) to ui-primitives FIRST — done (Phase 1/2); shared modals (SihDemoModal, DataSourcesModal) still pending
- [x] Migrate pages progressively (one commit per page or page-cluster; build green after each) — home `/` converted
      (hero + stats + hot skills + module grids + how-it-works); next: auth → login
- [ ] Preserve ALL behavior/IDs/ARIA — visual-only migration; charts keep bespoke rendering but use palette tokens
      (AreaChart already tokenized)

#### Phase 3 — Icons, Type & Brand (the "creative, not vibecoded" pass)
- [x] **GATE: sweep ALL emojis to lucide-react** — DONE 2026-09-19 (contract mapping + sensible picks for city/data icons;
      native `<option>` labels went text-only since options can't hold icon components; copy arrows normalized to plain →)
- [ ] Load Inter via `next/font`; apply type scale (display/heading/body/caption/mono); sweep `text-xl/2xl/3xl` mishmash
- [ ] Brand mark: SkillBridge bolt in a sun-yellow→neon-orange rounded square (only allowed gradient); wordmark charcoal
- [ ] Focus-visible rings = cyan; selection color = sun-yellow/25; reduce motion respected (no autoplay animations)
- [ ] D7 (typography): font-family updated to Geist Sans + Geist Mono via `geist` package (Inter retired); scale still pending. See Phase D D7.

#### Phase C — Audience & Trust (homepage CRO audit, 2026-09-19) — ACTIVE, runs BEFORE Phase 4 resumes
Source: markup audit of `/` + `/courses` `/dashboard` `/employers` `/login` `/curriculum-advisor` `/career-readiness`.
Premise note: auditor assumed a learner↔mentor marketplace; we are an SIH-2026 state labour-market / curriculum /
policy prototype (already reflected in this plan) — the NEW insight is the 3-audience triage problem.
Alignment verdict: COMPLEMENTARY to the makeover (content/IA layer vs visual-system layer), but sequenced FIRST —
C1–C3 restructure landing/courses, so Phase 4 must not polish those pages beforehand. Phase 1–3 output
(tokens, ui-primitives, lucide) is reused directly by C.

- [x] C0. Readiness first-paint: CORRECTED — `/career-readiness` + `/my-dashboard` are `"use client"` + `<AuthGate>`-wrapped;
      a markup-only fetch (no JS) trivially returns shell-only. Real browsers hydrate; logged-out users get the sign-in
      prompt, not blank. DONE 2026-10-21 (50fc812): verified both routes hydrate + render AuthGate, not blank. Also fixed
      undefined `cyan-accent` → `cta` token in AuthGate spinner/lock icon. OWNER-VERIFY Lighthouse still optional.
- [x] C1. Homepage 3-path triage (HIGH): Student / Government / Employer entry cards as first-scroll module under hero
      (Card + Button + SectionHeader primitives; GraduationCap/Landmark/Building2 icons); one-line value props + CTAs to
      existing routes (/career-readiness, /dashboard, /employers). DONE 2026-10-21 (b6bc936). Default: keep single student hero; per-audience hero
      variants stay optional (dynamic hero = bigger, reversible later).
- [x] C2. Employer proof strip on homepage (HIGH): condensed strip from EMPLOYER_PARTNERS_DATA (check shape first) —
      6–8 names + open-roles total + recruiter-satisfaction + partner count, under the hero stat bar. DONE 2026-10-21 (728f0ee):
      all 8 named partners + open-roles total (1,575) + avg satisfaction (83%) computed at render from EMPLOYER_PARTNERS_DATA
      (not hardcoded — stays in sync with data edits); partner count omitted from strip (hero stat bar already shows 856 Partners).
- [x] C3. Course catalog lens split (HIGH, medium size): student lens (Duration / Placement / Skills You'll Learn / readiness CTA)
      vs admin lens (Alignment / Missing Modules / Action directives) — toggle or separate route; do BEFORE Phase-4 courses pass.
      DONE 2026-10-21 (ec6b507): Student | Administrator toggle in page header (default student — nav "Courses" is student-facing).
      Student lens card: name + code + duration, graduates placed (placed/enrolled + %), annual intake, "Skills you'll learn"
      (activeSkills chips), big placement-rate number, primary CTA "See if I'm Ready" → /career-readiness. Admin vocabulary
      (alignment score, missing-modules, status counters, decision-filter tabs, policy action bar) all hidden in student lens;
      admin lens unchanged. Header title/subtitle + empty-state copy switch per lens. (NOTE: admin lens still carries legacy
      blue-*/emerald-*/rose-*/purple-*/slate-* palette classes — Phase 4 sweep target, not touched here per C3 sequencing.)
- [x] C4. Copy/polish singles (each one commit): CTA labels ("Get My Free Readiness Score" only if "free" is true; course cards
      link "See if I'm Ready" → readiness, NO dead "Enroll" unless an enroll flow exists); inline "Demo data (SIH 2026)" Tag badge
      near stats (shortens footer disclaimer, same honesty); stat-bar wording ("389 Skill Gaps" → contextualized or admin-only);
      consolidate duplicate "Live Intelligence Active" badges (home chip vs footer status — keep one); "Admin" nav relabel
      (role-switcher wording; dropdown structure from PR #1 stays). DONE 2026-10-21, four singles:
      C4a demo-data Tag near stat bar (a34ca0d); C4b removed footer duplicate status chip, home chip kept (806299c);
      C4c "Skill Gaps" → "Gaps Tracked" (e0a7f81); C4d nav "Admin" → "Government" desktop+mobile (8f80953).
      Verified: no dead "Enroll" CTA exists on /courses (Inspect + AI Upgrade → /curriculum-advisor are both valid).
- [x] C6. NEW — undefined-legacy-class no-op sweep (FOUND 2026-10-21 during C4b): tailwind.config.ts + globals.css define NO
      `sun`/`neon`/`crimson`/`charcoal`/`platinum`/`sun-strong`/`cyan-accent` classes — every `bg-sun`/`text-neon`/`text-crimson`/
      `text-charcoal`/`border-platinum`/`from-sun to-neon`/`bg-cyan-accent` is a NO-OP. Confirmed effect: Navbar active-nav state
      (`bg-sun text-charcoal`) renders unstyled (no active highlight); user-avatar circle unstyled; `group-hover:text-neon` hovers
      dead on home module cards. Footer already fixed (1a98cc5: logo gradient invisible in dark mode → brand-500→700; 14×
      `hover:text-neon`→`hover:text-cta`; `text-neon`→`text-cta`). Remaining: Navbar (active states ×4 + avatar + hover-neon),
      home module-card `group-hover:text-neon`, curriculum-advisor + dashboard `text-crimson`. All are one-token swaps
      (sun→cta/brand, neon→cta, crimson→critical, charcoal→ink, platinum→line) — do as a single sweep commit before Phase 4.
      DONE 2026-10-21 (7fe6bf4), single sweep across 6 files. Root-cause fix, not just swaps: tailwind.config.ts already mapped
      positive/warning/critical/info → var(--sb-*) BUT those vars were never defined in tokens.css (so text-critical would ALSO
      have been a no-op) — defined all 4 (+tint) for both themes, plus added `charcoal` to the config (fixed palette color,
      needed for text-on-CTA since `ink` flips with theme and would fail contrast on cyan). Then swept: Navbar (4× active-nav
      bg-sun→bg-cta, logo gradient from-sun/to-neon→brand-500/700, 2× avatar bg-sun/platinum→brand-500/line + white text,
      2× logout text-crimson→text-critical, hover:text-neon→hover:text-cta, hover:border-platinum→hover:border-line);
      page.tsx (stat colors text-sun-strong→text-warning / text-crimson→text-critical, hot-skills bg-crimson dot→bg-critical,
      growth % →text-critical, 4× group-hover:text-neon→group-hover:text-cta); AreaChart (var(--sb-cyan)→var(--sb-cta) ×4,
      var(--sb-sun)→var(--sb-warning) ×3 — chart polylines/legend swatches were INVISIBLE, legend bg-cyan-accent→bg-cta +
      bg-sun→bg-warning); ui/Button danger text-crimson→text-critical; dashboard Flame + curriculum-advisor AlertTriangle
      text-crimson→text-critical. Verified zero undefined classes remain. Build green. (1df81f2: also removed 2 stray empty
      package-lock.json stubs that a wrong-dir npm run generated and 7fe6bf4 accidentally committed via `git add -A`.)
- [x] C7. Light-mode legacy palette sweep — FINAL Phase C item (2026-11-16). `/career-readiness` (42 unique legacy tokens) and
      `/my-dashboard` (22 unique) still hardcoded dark-theme Tailwind palette colors; they appeared to "work" only because the
      BUG-021 remap block in globals.css patched most of them. Swept both pages onto real design tokens so tokens are the single
      source of truth again. DONE in two single commits: `359bffd` (/career-readiness), `78aa782` (/my-dashboard).
      Mapping: slate-300/400→ink-muted, slate-500/600→ink-faint, white→ink, slate-900/800→canvas, slate-700/800→line,
      emerald→positive, rose→critical, amber→warning, blue→info, purple→info. Chart chrome re-derived: ReadinessRing hex stops +
      `#1e293b` track → `--sb-positive/warning/critical` + ink@12%, my-dashboard history bars hex → same role vars.
      Deliberate deltas from the handoff table (documented so nobody "fixes" them back):
      (1) `bg-cta/15`-style alpha modifiers are a NO-OP on var()-mapped colors in Tailwind 3.4 (verified with a local CLI probe) —
      tinted backgrounds use the existing `*-tint` vars instead; all status borders use full-strength `border-<role>` because no
      soft-border token exists.
      (2) Blue/purple accents map to `info`, not `cta`: `--sb-cta` does NOT flip in light mode (#06b6d4 both themes) so `text-cta`
      would fail AA on white; `--sb-info` flips to #0e7490. `cta` stays reserved for solid primary buttons (`.btn-glow`).
      (3) Recessed sub-panels inside `glass-card` map to `bg-canvas`, not the table's `bg-surface` — glass-card already *is*
      `surface`, so `bg-surface` would make nested panels invisible. Small nested chips/rows use `bg-raised` where elevation reads.
      Zero-match verified (`blue|emerald|rose|purple|amber|slate|\btext-white|hex`) in both files; build green after each commit.
      `/courses` admin lens legacy classes remain intentionally deferred (Phase 4).
      VERIFIED 2026-11-16 in dev (`npm run dev`) with a seeded student profile, both themes, via computed-style + WCAG ratio audit of
      every text node: light mode resolves to light surfaces/borders/ink (`#f1f5f9` card, `#e2e8f0` line, `#0f172a` ink), ring track =
      ink@12%, ring arc + history bars = live role vars (`#b45309` warning when 48–78%). Follow-ups: `f99cdf7` removed a no-op
      `border-info` on the results card (`.glass-card`'s border wins at equal specificity since it sits after the utilities layer);
      `a35aed8` fixed BUG-025 (AuthGate infinite spinner after reload with a stored session) — found by this manual check.
      Token-level contrast gaps found during this audit are CLOSED in C8 / BUG-026 (2026-11-17) — see below.
- [x] C8. Token contrast pass (2026-11-17) — AA-safe text + critical values before the Phase 4 sweep, `tokens.css` only. Dark:
      `--sb-ink-muted` #94a3b8→#cbd5e1 and `--sb-ink-faint` #64748b→#aab7c8 (preserves ink > muted > faint hierarchy; ≥5.09:1
      even on `bg-raised` #334155), `--sb-critical` #dc2626→#fca5a5 (5.31:1 on critical-tint over raised, was 2.79:1 on tint
      over surface). Light: `--sb-ink-faint` #64748b→#58677c (5.26:1 on `bg-surface`, 4.77:1 on brand-50). Tints, role names,
      Tailwind map and all JSX untouched; ratios computed against the actual navy surfaces, not the #141414 handoff value.
      Build green. Logged as BUG-026.
- [ ] C5. OWNER DECISION (do NOT implement unilaterally): footer `mailto:ojaskhodaskar2026@gmail.com` → branded support
       address (contacts added per hygiene 16/17; identity call is ojas50's).
- [ ] Cross-ref only (no new task): status-badge contrast (CONTRACT + Phase-4 QA "contrast spot-check");
       responsive tables/radar (checkpoints "tables scroll horizontally" + hygiene-18 device QA);
       sidebar app shell → DEFERRED to Phase D backlog (large);
       schema.org + breadcrumbs + OG cards → Phase D backlog (small SEO batch).

#### Phase D — Design System v2 (designer audit, 2026-09-22) — PAUSED pending decision
Source: complete design-system handoff (palette + typography + interactive CSS + before/after blueprint).
**Palette conflict → see the DECISION PROMPT at the bottom of this section before treating this as a go.**

De-clutter & polish (palette-agnostic — safe to build on current tokens; reuses Button/Card/Tag/SectionHeader primitives):
- [ ] D0. Progressive disclosure on data cards (course/employer/dashboard): compact card (title + 2-3 stats + one status pill) by default → "View Details" expands syllabus tags, missing-skills, admin actions. Reuse existing Card primitive + state toggle.
- [ ] D1. Homepage/KPI density: trim hero stat bar to 2 public numbers (Placement Rate, Partners); move full KPI set to admin cockpit; trim Hot Skills ticker to top 3, demote below fold.
- [ ] D2. Footer slim: public footer → ~5 links (About, Contact, Privacy, Methodology, Status); move module directory to an in-app sidebar for logged-in users. Consolidate duplicate status badge ("Live Intelligence Active" vs "Prototype Intelligence Engine Active") into one canonical indicator.
- [ ] D3. Skeleton loaders for all client-rendered destinations (especially /career-readiness, primary CTA) instead of blank shell; count-up animation on hero KPIs on scroll-into-view (600–800ms ease-out).
- [ ] D4. Card polish: entire card is the click target (not an inner "Inspect" text link); card hover = border-tint + lift + shadow (200ms).
- [ ] D5. Status-pill restructure: 4 categories (Positive/Aligned, Needs attention, Critical, Informational) as tinted backgrounds + **strong-shade text** + 4px dot — re-aligns to Makeover_Spec §3 ("tinted text X-700 on X-700/12 bg, colored border X-600/30"), which was already defined; the deviation was ad-hoc solid fills bypassing `.badge-*`. Added `ui/Badge` (positive/warning/critical/info/neutral) + `ui/Tag` delegates to it; `.badge-*` text updated to `--sb-cyan-strong`/`--sb-sun-strong`/`--sb-crimson`/`--sb-ink`. Page ad-hoc solid fills convert via Badge as pages are swept.
- [ ] D6. Tabs/filters animated sliding pill (150–200ms) instead of instant color swap; nav active state = 3px left-border accent + tinted background.
- [ ] D7 (font done 2026-09-22): font-family updated to Geist Sans + Geist Mono via `geist` package (Inter retired). Scale/eyebrow/mono-usage items remain as typography sweep.

Palette/typography conflict (would re-do tokens.css + all token-driven classes + every styled page):
- [ ] D8. **DECISION PROMPT**: adopt the audit's palette (navy #2A4B8D / deep-teal #0F766E / slate neutrals #F8FAFC→#0F172A) + **Geist Sans/Mono**, OR keep the locked Naukri palette (sun #FFC400 / neon #FF6D00 / cyan #00E5FF / crimson / charcoal / platinum) + Inter? If D8 = "adopt audit": tokens.css revalues + `--sb-*` semantics re-map + every Phase 4 page restyled. If D8 = "keep locked": D0–D7 still ship on the current palette (status pills, density, skeleton, count-up, card hover, typography scale all palette-agnostic), and only font-family (Inter→Geist) is optionally adoptable as a low-risk additive.
- [ ] D9. (Follows D8) If adopted: rewrite tokens.css, globals.css token mappings, tailwind.config.ts token map, and re-apply palette to all 18 pages in the Phase 4 build order; keep D0–D7.

#### Final gate — Acceptance (definition of "done")
- [ ] Apply per page in build order: navbar → landing → dashboard (cockpit) → my-dashboard → skill-matrix →
      skill-gaps → career-pathways → career-readiness → courses → curriculum-advisor → district-plans →
      employers → capacity-planner → placement-analytics → policy-decisions → wishlist → auth (login/register/forgot)
- [x] P4.1. `/courses` admin lens swept (2026-11-17, after C8's AA token pass). Same C7 mapping: slate→ink/ink-faint/
      ink-muted/canvas/line; blue/purple→info, emerald→positive, amber→warning, rose→critical; alpha chip classes →
      `*-tint` + full-strength `border-<role>`; recessed policy row → `bg-canvas` with `bg-raised` action chip.
      Selected filter + AI Upgrade hover use fixed `bg-brand-500 text-brand-50` (6.99:1) because no single text color
      is AA on `info` in both themes (dark cyan / light #0e7490). Zero-match verified for all legacy palette classes,
      `text-white`, hex literals and emojis. Build green. Note: `.badge-*` aliases were already token-free before this
      sweep and are tracked separately as BUG-027 (Open) — not introduced here.
- [x] P4.2. `/dashboard` cockpit swept (2026-11-25). Same mapping (slate→ink/canvas/line, fit-* legacy classes replaced by
      tokens/utility intent: `text-fit-*`→positive/info, `btn-fit`→`btn-glow`, `bg-fit-surface/80`/`bg-fit-glow`→`bg-raised`/
      `bg-hero-mesh`, `bar-fit`→`bg-brand-500` for chart placeholders, rose/amber alert chips→critical/warning/info tints,
      table hover→`hover:bg-raised`). `SkillBridge` header uses `text-info` (accent) + `text-ink`, not gradient text (avoids
      relying on legacy gradient class). `badge-aligned/-update/-critical` still used for course status pills (unchanged) and
      covered by BUG-027. Zero-match verified for legacy palette classes, `text-white`, `fit-`, `bar-fit`, `btn-fit`, hex
      literals and emojis. Build green.
- [ ] Each page ticks the FULL "Naukri-alignment checkpoints" list (see Compass section) in its commit
- [ ] Auth pages: white card on platinum canvas, calm 2-col form, neon-orange CTA — drop the dark-glass login look
- [ ] QA sweep: dark + light, all 18 routes, mobile (≤390px), keyboard nav, contrast spot-check, no console errors

#### Phase 3bis — Style Guide & Handoff (research-proof artifact)
- [ ] Build `/style-guide` route (or markdown): tokens table, component showcase, usage do/don'ts
- [ ] Pair Before/After screenshots (Phase-0 baseline vs final) per page into Taskflow as the acceptance record
- [ ] Update `Makeover_Spec.md` with any palette/token deltas found during build (spec is living contract)

#### Final gate — Acceptance (definition of "done")
- [x] `npm run build` green, `npm run dev` smoke on key flows (login→dashboard, course inspect, simulator, copy-report)
- [x] Zero legacy palette classes remain (grep-proof: `blue-`, `emerald-`, `teal-`, `lime-`, `indigo-`,
      `purple-`, `rose-`, `fit-`, `text-*-300/400`, `bg-*-950`, `#0b1120`, `#3b82f6`)
- [x] No emojis in rendered UI; all icons lucide
- [ ] Both themes readable on all routes; screenshots attached to Taskflow
- [ ] Merge `ui-makeover` → main → auto-deploy to Vercel; verify live vs production

**Execution rhythm (git):** one commit per unit (token file / config / component / page / icon sweep);
every commit must keep `npm run build` green; teammates + agents work on the same branch and we always
`git pull` before starting; no commits to `main` while `ui-makeover` is active.

---

## Fixed so far

- Fixed missing SQLite tables in `storage.py` and populated seed data for all 36 Maharashtra districts, MSDSVE courses, and employer partners.
- Upgraded Next.js frontend with dark mode glassmorphism, dynamic capacity simulation calculations, and instant curriculum audit engine.
- Configured and validated production build (`npm run build`); the SkillBridge app is 100% Vercel-ready with zero errors.
- Launched local frontend on `http://localhost:3000` connected with FastAPI SQLite backend on `http://localhost:8000`.
- Deployed Site-B production build to Vercel live at `https://frontend-tau-weld-11.vercel.app`.
- Purged all Hackathon and SIH Problem Statement #26134 text across headers, metadata, footers, copyable reports, and challenge modules; verified live production redeployment.
- Removed all Maharashtra Skill Development Department (MSDSVE) branding, region tags, and the state policy document from the footer; successfully redeployed to Vercel.
- Integrated interactive Dashboard Precision Calibration Suite on `/dashboard` allowing users to enter custom Region, Industry Sector, Trainee Cohort Size, Placement Target, and Focus Competencies with instant dynamic recalculation of all KPIs, skill deficit charts, syllabus alignment, and strategic alerts; redeployed to Vercel.
- Built Centralized Intelligence Dataset (`src/lib/intelligenceData.ts`) establishing a single source of truth across all 10 dashboards and modules with 100% numerical consistency.
- Built interactive 12-stage Central Intelligence Loop (`IntelligenceLoop.tsx`) mapping the complete pipeline from Industry Demand to Continuous Curriculum Updates.
- Created Skill Intelligence Matrix page (`/skill-matrix`) with multi-dimensional filtering (District, Sector, Skill, Proficiency, Priority, Time Period), salary indicators, opening counts, and heatmaps.
- Upgraded AI Curriculum Advisor (`/curriculum-advisor`) with comprehensive 4-stage audit (Current Baseline, Industry Requirements, Detected Gaps with hours/severity, AI Upgrade Plan with Keep/Modify/Remove/Add, Lab & Trainer requirements, Confidence Scores with explainability).
- Created explainable Course Modernization Score component (`ScoreExplainerModal.tsx`) with 6-factor weighted breakdown and Course Decision Engine classifications on `/courses`.
- Upgraded What-If Policy Simulator (`CurriculumSimulator.tsx`) with 9 policy levers and real-time Before vs After analytics.
- Added Employer Validation System on `/employers` with recruiter survey consensus breakdown and "Request Skill / Submit Validation" workflow.
- Built Career Pathways page (`/career-pathways`) mapping Job Role ➔ Skill ➔ Course with structured 8-stage learning paths.
- Built Training Capacity Planner (`/capacity-planner`) tracking instructor shortages, virtual lab sandboxes, and Capex requirements.
- Built Placement Outcome Analytics (`/placement-analytics`) closing the feedback loop with verified hiring conversion and wage premiums.
- Built Policy Decision Center (`/policy-decisions`) with one-click ministerial action authorizations and visual evidence chain inspection (`EvidenceReasoningModal.tsx`).
- Created 🚀 SIH Demo Mode (`SihDemoModal.tsx`) with a 10-step guided tour walking judges through the realistic Pune IT/Cloud scenario in 2–3 minutes.
- Added Data Sources & Methodology modal (`DataSourcesModal.tsx`) and verified production build passing (`npm run build`).
- Fixed BUG-011: `persistProfile` on `/career-readiness` now appends today's readiness % to `readinessHistory` (replaces today's entry on repeat saves instead of duplicating) — My Dashboard "Readiness Over Time" chart and last-score readout now populate. Fix also moved the callback after the `readiness` memo (was referenced in deps before declaration).
- Fixed BUG-012: unguarded `JSON.parse` in `persistProfile` is now try/catch-wrapped and shape-validated with `Array.isArray` — malformed stored profile JSON no longer crashes the page on Save.
- Fixed BUG-013: clicking "Simulate" on a deficit radar card in `/skill-gaps` now pre-selects that skill in the What-If Policy Simulator (`simulateSkillId` passed through as `defaultSkillId`); simulator mounts fresh per radar→simulator switch so it honors the clicked skill.
- Fixed BUG-016: Inspect modal on `/courses` no longer mislabels Emerging courses as Oversupplied — all 4 decisionStatus values map to real statuses and CourseModal got an "Emerging" purple badge branch.
- Fixed BUG-017: `/courses` search no longer assumes every row has skill arrays — `(c.activeSkills ?? [])` / `(c.missingSkills ?? [])` guards prevent a TypeError on malformed API data.
- Fixed BUG-020: `/district-plans` copy-report now try/catches the clipboard call and falls back to a hidden-textarea `execCommand("copy")` — no unhandled rejection on non-secure contexts, and "Copied" only shows on success.
- Fixed BUG-022: `/employers` newly registered pipelines get a unique id (`max(existing)+1` via functional update, no stale-closure dupes) and the modal payload is typed `NewEmployerInput` instead of `any`.
- Fixed BUG-023: My Dashboard "Readiness Over Time" now renders with a single saved assessment (`length > 0`) instead of requiring 2+ history entries; light-mode contrast half of that bug is folded into BUG-021.
- Fixed BUG-015: What-If Policy Simulator now runs on the live `/api/skill-gaps` dataset via a typed `skillGaps` prop (fallback to static catalog when empty) — radar and simulator can no longer disagree.
- Fixed BUG-014: all 9 simulator levers now affect outputs — district corridor gets `DISTRICT_FACTORS` (seat efficiency + placement delta) and Program Duration gained a 6/9/12-month control with supply boost + 12-month placement penalty.
- Fixed BUG-018: `router.push()` moved out of render into `useEffect` on `/login` and `/register` (Next 14 side-effect-during-render anti-pattern gone); all auth awaits (login, register, Google, forgot-password) wrapped in try/catch/finally so a rejected promise shows an error instead of leaving the button stuck on "loading".
- Fixed BUG-019: `getStoredUsers()` now validates `JSON.parse` output is an array of well-shaped users (malformed/legacy stored data returns `[]` instead of crashing `.find`); the restored-session `JSON.parse` is shape-checked (invalid sessions are dropped); `forgotPassword` no longer reveals whether an account exists (always returns success, communicated to the user via the existing "If an account exists…" copy) — hash algorithm stays demo-grade but is now documented as such.
- Fixed BUG-021: light-theme contrast systemic pass via new globals.css remaps (scoped to `html[data-theme="light"]`) — accent 300/400/500 text and `fit-*` text flip to 700-level shades, colored `bg-*-950/900` chips become light tinted panels, `.badge-*` labels darken, `.text-fit-gradient` gets a darker palette, and the always-dark navbar/footer re-assert their bright accents. No JSX edits: 472+ touchpoints handled in one CSS block.
- Fixed BUG-027–BUG-031 (2026-12-01 anti-slop & accessibility overhaul on branch `fix/anti-slop-ui-overhaul`): replaced invalid `composes:` badge rules with real token declarations + dark `--status-*` tokens; fixed React Rules-of-Hooks early returns in `CourseModal` and `EmployerModal`; extracted shared accessible `ui/Modal` (Escape/backdrop/ARIA) and `ui/BrandMark`; fixed zero-height bars and wishlist count on `/my-dashboard`; migrated `FitonistKpiCard` and all remaining legacy pages (`capacity-planner`, `policy-decisions`, `placement-analytics`, `employers`, `curriculum-advisor`, `wishlist`, `login`, `register`, `forgot-password`, `not-found`) and modals onto semantic design tokens; converted clickable `<div>`s to native `<button>`s on `/dashboard`, `/district-plans`, `/career-pathways`, `/skill-matrix`; deleted the obsolete `globals.css` light-mode remap block; verified across 108 Playwright runs (18 routes × 2 themes × 3 viewports) + 200% zoom with 0 overflows, 0 broken badges, 0 clickable divs, and 0 console errors.
