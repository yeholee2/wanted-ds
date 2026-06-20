**Select** — choose one option from a list (sort order, region, job category). Filled trigger matches `Input`; opens an elevated popover. Closes on outside click.

```jsx
const [v, setV] = React.useState('latest');
<Select value={v} onChange={setV} options={[
  { value: 'latest', label: '최신순' },
  { value: 'salary', label: '연봉순' },
  { value: 'match',  label: '매칭순' },
]} />
```
