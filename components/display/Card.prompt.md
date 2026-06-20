**Card** — the base surface for job cards, panels and sheets. White, ~14px radius, hairline border by default; switch to `elevation="normal"` for a shadow surface. `interactive` adds a hover lift for clickable cards.

```jsx
<Card>
  <h3>프로덕트 디자이너</h3>
  <p>토스 · 서울</p>
</Card>
<Card elevation="normal" interactive>…</Card>
```

- **elevation**: border (hairline) · normal · strong · none.
