**Badge** — tiny pill for status & category on cards and list rows ("정규직", "신입", "마감임박", "응답률 높음"). Weak (tinted) is the default; solid for high-emphasis status.

```jsx
<Badge color="primary">정규직</Badge>
<Badge color="positive" variant="solid">채용중</Badge>
<Badge color="negative">마감임박</Badge>
<Badge color="violet">AI 추천</Badge>
```

- **color**: primary · neutral · positive · negative · cautionary · violet.
- **variant**: `weak` (tinted bg) · `solid` (filled). **size**: medium · small.
