**IconButton** — a square, icon-only control for toolbars, card corners, app bars and list rows. Always pass `aria-label`.

```jsx
<IconButton icon="bell" aria-label="Notifications" />
<IconButton icon="bookmark" variant="background" aria-label="Save" />
<IconButton icon="more-vertical" variant="outlined" size="small" aria-label="More" />
```

- **variant**: `normal` (bare, hover fill), `outlined` (hairline border), `background` (resting grey `--fill-normal`).
- **size**: `large` 48 · `medium` 40 · `small` 32.
