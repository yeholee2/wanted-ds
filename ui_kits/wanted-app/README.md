# Wanted App — UI kit

A high-fidelity recreation of the **Wanted mobile app** (job-discovery), built entirely
from this design system's primitives. It is a clickable prototype, not production code.

## Screens & flow
- **Home** (`HomeScreen.jsx`) — brand app bar, search field, scrollable category chips,
  and an AI-matched job feed of `JobCard`s. Bottom navigation (홈 / 포지션 / 커리어 / 알림 / 마이).
- **Job detail** (`JobDetailScreen.jsx`) — company header, match banner, 모집 정보 rows,
  주요 업무, 기술 스택 tags, social proof, and a sticky 지원하기 apply bar.
- **Flow** (`index.html`): tap a job → detail → 지원하기 → "지원 완료" toast + disabled state.
  Bookmark toggles persist across home ⇄ detail; toasts confirm save/apply.

## Composition
- `JobCard.jsx` composes `Card · Avatar · Badge · IconButton · Icon`.
- Screens use `Chip · BottomNavigation · Button · Tag · AvatarGroup · Divider`.
- All color / type / spacing comes from `styles.css` tokens — no hard-coded hex.
- Content is fictional but written in Wanted's voice (Korean-first, sentence-case CTAs).

## Run
Open `index.html`. Loads the compiled `_ds_bundle.js` and mounts the React app in a phone frame.

> Note: these are cosmetic recreations of common Wanted surfaces for prototyping — not the
> real app's code. Extend by adding screens (search results, my-applications, profile) that
> reuse the same primitives.
