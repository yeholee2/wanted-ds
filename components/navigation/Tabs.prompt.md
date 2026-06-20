**Tabs** — section switcher within a page (홈 / 채용 / 커리어 / 마이). Underline indicator; `fullWidth` for mobile equal-width tabs.

```jsx
const [tab, setTab] = React.useState('home');
<Tabs value={tab} onChange={setTab} tabs={[
  { value: 'home', label: '홈' },
  { value: 'jobs', label: '포지션' },
  { value: 'career', label: '커리어' },
]} />
```
