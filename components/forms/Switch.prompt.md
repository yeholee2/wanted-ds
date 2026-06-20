**Switch** — instant on/off setting (notifications, dark mode). State applies immediately; no confirm.

```jsx
const [on, setOn] = React.useState(true);
<Switch checked={on} onChange={setOn} />
<Switch size="small" checked={false} onChange={()=>{}} />
```
