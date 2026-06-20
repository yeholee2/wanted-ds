**Input** — single-line text field for forms (login, search, profile edit). Filled-grey resting surface, primary-blue ring on focus, red ring on `error`.

```jsx
<Input placeholder="이메일을 입력하세요" />
<Input size="medium" leading={<Icon name="search" size={18} />} placeholder="검색" />
<Input error defaultValue="invalid@" />
```

- **size**: `large` 48 (default, forms) · `medium` 40 (compact).
- `leading` / `trailing` accept any node — typically an `<Icon/>` or a small text/button.
- Pair with a label above and helper/error text below in your form layout.
