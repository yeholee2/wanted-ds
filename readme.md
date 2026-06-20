# Wanted Design System

A faithful recreation of the **Wanted Design System** — the multi-brand UI foundation
of **Wanted Lab (원티드랩)**, the Korean career & recruiting platform. Extracted from the
attached Figma community file *"Wanted Design System (Community)"* and rebuilt here as
real CSS tokens, React components, foundation specimens and product UI kits.

> **Sources**
> - Figma: *Wanted Design System (Community)* — mounted read-only during build. 770+
>   component sets, 494 design variables across 6 collections, ~219-glyph icon set.
> - Public reference (confirmation only, never substituted for the file): wanted.co.kr,
>   the open-source typefaces **Pretendard JP** (orioncactus/pretendard) and
>   **Wanted Sans** (wanteddev/wanted-sans).

The reader is not assumed to have access to the Figma file; everything needed is
recreated in this project.

---

## 1. Product context

**Wanted Lab** operates a family of career products. The design system serves all of
them from one token + component core, themed light/dark and sized for mobile + desktop.

| Brand | What it is |
|---|---|
| **Wanted** (원티드) | Flagship job-matching & recruiting platform — job discovery, applications, referral hiring, company profiles. |
| **Wanted Space** | Career-growth content: webinars, lectures, e-books, community. |
| **Wanted Gigs** | Freelance / project-based work marketplace. |
| **Wanted Agent** | AI-assisted job-search / recruiting agent. |
| **LaaS** (채용 솔루션) | "Lab as a Service" — B2B recruiting/ATS solution for employers. |
| **Wanted OneID / 통합 로그인** | Unified sign-in across the suite. |

The personality is **professional but warm, fast, and trustworthy** — a consumer-grade
product surface for a serious task (your career). Korean-first, with English and
Japanese supported by the base typeface.

---

## 2. Content fundamentals

How Wanted writes. The product is **Korean-first**; English UI mirrors the same tone.

- **Voice:** clear, encouraging, action-oriented. It speaks *to* the user ("당신", informal-polite
  해요체) and frames features around the user's goal — finding a job, growing a career,
  hiring well — not around the system.
- **Casing (EN):** Sentence case for everything — buttons, labels, headings, menu items.
  Not Title Case. ("Apply now", "Edit profile", "Recommended for you".)
- **Buttons / CTAs:** short verb phrases. KR: "지원하기", "북마크", "더보기", "시작하기".
  EN: "Apply", "Save", "See more", "Get started". Primary actions are confident and singular.
- **Microcopy:** concise and literal. Empty states and helper text are reassuring, never cute.
- **Numbers & data:** matched-job counts, salary ranges, application status, deadlines
  (D-day style: "D-7"), and referral rewards are surfaced plainly — they're the product's value.
- **Emoji:** essentially not used in core UI. Status and meaning are carried by icons + color,
  not emoji. (Occasional marketing copy may use them; product UI does not.)
- **Tone examples:**
  - Encouraging: "당신을 위한 포지션을 찾았어요" / "Positions picked for you".
  - Factual status: "지원 완료" / "Application submitted", "열람" / "Viewed".
  - Helpful empty state: "아직 북마크한 공고가 없어요" / "No saved jobs yet".

---

## 3. Visual foundations

The Wanted look is **clean, high-contrast, near-monochrome with a single confident blue**,
generous whitespace, soft rounded surfaces and restrained shadows. It reads as calm and
trustworthy rather than flashy.

### Color
- **Primary — Wanted Blue `#0066FF`** (`--primary-normal` → resolves to it). Used for
  primary buttons, links, active states, focus, selected chips, brand accents. Strong/heavy
  variants (`--primary-strong #005EEB`, `--primary-heavy #0054D1`) for hover/press.
- **Neutrals are cool-grey, near-black ink.** Labels run `--label-normal` (`#171717`),
  `--label-neutral` (88% `#2E2F33`), `--label-alternative` (61%), `--label-assistive` (28%),
  `--label-disable` (16%). Text is layered by opacity, not by picking arbitrary greys.
- **Surfaces:** `--background-normal-normal` (white) for pages, `--background-normal-alternative`
  (`#F7F7F8`) for sunken/grouped areas, `--background-elevated-normal` (white) for cards/sheets.
- **Fills (translucent grey):** `--fill-normal` `rgba(112,115,124,.08)`, `--fill-alternative` (.05),
  `--fill-strong` (.16) — used for assistive buttons, chip backgrounds, input fills, skeletons.
- **Lines:** translucent neutrals — `--line-normal-normal` `rgba(112,115,124,.22)` for borders,
  `--line-normal-neutral` (.16) and `--line-normal-alternative` (.08) for dividers.
- **Status:** positive `--status-positive #00BF40`, negative `--status-negative #FF4242`,
  cautionary `--status-cautionary #FF9200`.
- **Accent palette** (badges, illustrations, category tags): violet `#6541F2`, purple, pink,
  cyan `#00BDDE`, light-blue, lime, orange, red-orange, green — each with background (50)
  and foreground (40-ish) pairs (`--accent-background-violet`, `--accent-foreground-violet`).
  Violet is the notable secondary brand accent (used for premium / AI / special surfaces).
- **Full atomic ramps** 0→100 exist for every hue (blue, neutral, cool-neutral, red, green,
  orange, violet, purple, pink, cyan, light-blue, lime) — see `fig-tokens.css`.
- **Dark theme** is a full remap (`:root[data-theme="dark"]`, `.dark`): ink inverts to
  near-white, backgrounds to `#1B1C1E` / `#212225`, primary lifts to `#5B84FF`.

### Type
- **Pretendard JP** is the base UI typeface (KR/EN/JP). **Wanted Sans** is the brand/display
  typeface for marketing & big numerals. Mono is SF Mono for code.
- Scale (size / line / tracking): Display 1 56, Display 2 40, Display 3 36, Title 1-3 32/28/24,
  Heading 1-2 22/20, Headline 1-2 18/17, Body 1-2 16/15, Label 1-2 14/13, Caption 1-2 12/11.
  Tracking goes **negative at large sizes, positive at small sizes** (see `tokens/typography.css`).
- Weights in real use: **Medium (500) and SemiBold (600) dominate** UI text; Bold (700) for
  titles/numbers; Regular (400) for long-form body.

### Spacing, radius, surfaces
- **4px spacing base** (4/8/12/16/20/24/32/40/48/64).
- **Rounded, friendly radii:** controls/chips ~12px (`--radius-md`), cards ~14-16px,
  modals/large surfaces ~20px (`--radius-2xl`), pills/avatars fully round.
- **Cards** = white surface, ~14-16px radius, a hairline `rgba(112,115,124,.22)` border
  *or* a soft shadow (`--shadow-normal`), generous internal padding (16-24px). Rarely both
  a heavy border and a heavy shadow — surfaces stay light.
- **Shadows are soft and low-opacity** (black at 8-12%), used for elevation (popovers, sheets,
  FABs), never for decoration.

### Motion & states
- **Transitions** are short and standard-eased (~120-200ms, `cubic-bezier(.4,0,.2,1)`). Fades
  and gentle slides; no bouncy/springy overshoot in product UI.
- **Hover:** subtle — fills darken one step, or a translucent `--fill` overlay appears.
- **Press/active:** background steps darker (primary → `--primary-strong`); some controls
  scale down slightly (~0.98). Selection is communicated with the primary blue.
- **Focus:** visible — primary-blue ring/border for keyboard focus.
- **Disabled:** `--interaction-disable` surface + `--label-disable` text; no shadow.

### Imagery
- Avatars (person/company/academy) are circular or squircle. Photography is clean and
  natural-warm. Decorative gradients exist for premium/brand moments (see `Decorate/*` and the
  accent palette) but the default product surface is white + ink + one blue.

---

## 4. Iconography

- **One bespoke line-icon family** (~219 glyphs recreated) — see `assets/icons/`. Single-color,
  drawn on a 24px grid, ~1.5px stroke as filled vector paths, friendly rounded terminals.
- **Outline + filled pairs:** most glyphs ship as outline (default) and a `-fill` solid variant
  (`bell` / `bell-fill`, `heart` / `heart-fill`, `bookmark` / `bookmark-fill`). Outline for
  default/inactive, fill for selected/active (e.g. a saved bookmark, an active nav tab).
- **Render:** `assets/icons/Icon.jsx` → `<Icon name="search" size={24} />`. Icons paint with
  `currentColor`, so color them via CSS `color` on the element/parent. Full name list in
  `assets/icons/Icon.d.ts` (read it, don't read the data file).
- **Brand/3rd-party logos** are included as glyphs too (logo-kakao, logo-google, logo-apple,
  logo-naver, logo-linkedin, etc. where present).
- **Wanted logo:** `assets/logo/wanted-symbol.svg` (the "W" mark) and
  `assets/logo/wanted-wordmark.svg` (the "Wanted" wordmark) — both single-path `currentColor`,
  so recolor by setting `color`. Light/Dark/White/Black + per-brand lockups exist in the Figma
  file; the two core marks are copied here.
- **No emoji** as iconography. No unicode-glyph icons. Meaning is carried by this icon set + color.

---

## 5. Index / manifest

Root files:
- `styles.css` — global entry (import this one file). → fonts, tokens, type, layout, base.
- `fig-tokens.css` — all 494 Figma variables (atomic + semantic colors, theme/size modes).
- `tokens/fonts.css` · `tokens/typography.css` · `tokens/layout.css` · `tokens/base.css`.
- `assets/icons/` — `icon-data.js`, `Icon.jsx`, `Icon.d.ts` (~219 glyphs).
- `assets/logo/` — Wanted symbol + wordmark SVGs.
- `SKILL.md` — Agent-Skill manifest for using this system.

Generated by the compiler (do not edit): `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`.

### Components (`components/<group>/`)
- **buttons** — `Button` (solid/outlined/text · 3 sizes · primary/assistive/negative), `IconButton`.
- **forms** — `Input`, `Select`, `Checkbox`, `Radio`, `Switch`.
- **feedback** — `Badge`, `Chip`, `Tag`, `Alert`, `Spinner`.
- **display** — `Avatar`, `AvatarGroup`, `Card`, `Divider`.
- **navigation** — `Tabs`, `BottomNavigation`.
- **icons** — `Icon` (`assets/icons/`).
Each component directory has a `.jsx`, a `.d.ts` (props), a `.prompt.md` (usage), and a `@dsCard` HTML.

### UI kits (`ui_kits/`)
- **wanted-app** — clickable mobile job-discovery app (home feed → job detail → apply flow),
  composed entirely from the primitives above.

### Foundation cards (`guidelines/`)
Color (primary/brand, ink & neutrals, status, accent, surfaces), Type (typefaces, display/title,
body/label/caption), Spacing (scale, radius, elevation), Brand (logo). Plus the icon grid in
`assets/icons/`. All appear in the Design System tab.

### Namespace
Components are exposed at `window.WantedDesignSystem_301682.<Name>` after loading `_ds_bundle.js`.

