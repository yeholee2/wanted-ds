**Button** — the primary tappable action. Use for form submits, primary CTAs ("지원하기" / "Apply"), and inline actions; reach for `text` variant in dense toolbars and `outlined` for secondary actions next to a solid primary.

```jsx
<Button variant="solid" color="primary" size="large">지원하기</Button>
<Button variant="outlined" color="assistive" leadingIcon="bookmark">저장</Button>
<Button variant="text" color="primary" trailingIcon="chevron-right">더보기</Button>
<Button iconOnly leadingIcon="search" aria-label="Search" />
```

- **variant**: `solid` (primary blue / dark assistive), `outlined` (hairline or colored border), `text` (no chrome).
- **color**: `primary` (Wanted blue), `assistive` (neutral ink), `negative` (red, destructive).
- **size**: `large` 48 · `medium` 40 · `small` 32px tall.
- `fullWidth` for mobile bottom-sheet CTAs; `disabled` greys to the interaction-disable surface.
