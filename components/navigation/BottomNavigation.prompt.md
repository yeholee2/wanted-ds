**BottomNavigation** — primary mobile nav (홈 / 포지션 / 커리어 / 마이). Outline icon when inactive, filled + blue when active.

```jsx
const [tab, setTab] = React.useState('home');
<BottomNavigation value={tab} onChange={setTab} items={[
  { value: 'home', label: '홈', icon: 'home', activeIcon: 'home-fill' },
  { value: 'jobs', label: '포지션', icon: 'business-bag', activeIcon: 'business-bag-fill' },
  { value: 'social', label: '커리어', icon: 'persons', activeIcon: 'persons-fill' },
  { value: 'my', label: '마이', icon: 'person', activeIcon: 'person-fill' },
]} />
```
