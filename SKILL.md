---
name: wanted-design
description: Use this skill to generate well-branded interfaces and assets for Wanted (원티드 / Wanted Lab), the Korean career & recruiting platform — for production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, the ~219-glyph icon set, reusable React components, and a mobile app UI kit.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Map
- `readme.md` — brand context, content & visual foundations, iconography, manifest. **Start here.**
- `styles.css` — single global entry. Link it; everything (fonts, tokens, type, base) comes through it.
- `fig-tokens.css` + `tokens/*` — colors (atomic ramps + semantic aliases, light/dark), type scale, spacing, radius, elevation, motion.
- `assets/icons/` — `Icon.jsx` (`<Icon name="search" size={24} />`), `Icon.d.ts` (read for the name list), `icon-data.js`. ~219 line glyphs, outline + `-fill` pairs, `currentColor`.
- `assets/logo/` — Wanted symbol + wordmark SVGs (single-path, recolor via `color`).
- `components/<group>/` — React primitives: buttons (Button, IconButton), forms (Input, Select, Checkbox, Radio, Switch), feedback (Badge, Chip, Tag, Alert, Spinner), display (Avatar, AvatarGroup, Card, Divider), navigation (Tabs, BottomNavigation). Each has a `.d.ts` + `.prompt.md`.
- `ui_kits/wanted-app/` — clickable mobile job-discovery app composed from the primitives.
- `guidelines/` — foundation specimen cards (color, type, spacing, brand).

## Rules of thumb
- One confident blue (`#0066FF`), near-monochrome ink layered by opacity, violet `#6541F2` for premium/AI moments. White surfaces, soft 12–16px radii, gentle low-opacity shadows.
- Korean-first copy; sentence-case CTAs; short verb-phrase buttons (지원하기 / Apply). No emoji in product UI.
- Use `Pretendard JP` for UI, `Wanted Sans` for brand/display. Never invent new colors — use the tokens.
- Compose UIs from the components; pull icons + logo from `assets/`. Never hand-draw icons.
