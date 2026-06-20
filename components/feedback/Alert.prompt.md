**Alert** — inline status banner for form feedback, system notices, and tips. Tone sets tint + leading icon.

```jsx
<Alert tone="positive" title="지원 완료">
  지원이 정상적으로 접수되었어요.
</Alert>
<Alert tone="cautionary" onClose={() => {}}>마감이 3일 남았어요.</Alert>
```

- **tone**: info · positive · cautionary · negative · neutral.
