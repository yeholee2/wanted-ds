// HomeScreen — Wanted job feed: app bar, search, category chips, matched jobs.
const { Chip, Icon, IconButton, Avatar } = window.WantedDesignSystem_301682;

function LogoMark() {
  const [svg, setSvg] = React.useState(window.__wantedLogo || '');
  React.useEffect(() => {
    if (window.__wantedLogo) return;
    var logoUrl = (window.__resources && window.__resources.wantedLogo) || '../../assets/logo/wanted-symbol.svg';
    fetch(logoUrl).then(r => r.text()).then(t => {
      window.__wantedLogo = t; setSvg(t);
    });
  }, []);
  if (!svg) return <span style={{ width: 70, height: 20 }} />;
  return <span style={{ color: 'var(--primary-normal)', display: 'inline-flex', height: 20 }}
    dangerouslySetInnerHTML={{ __html: svg.replace('<svg', '<svg style="height:20px;width:auto;display:block"') }} />;
}

function HomeScreen({ jobs, onOpen, onToggleSave }) {
  const [cat, setCat] = React.useState('all');
  const cats = window.WANTED_CATEGORIES;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--background-normal-alternative)' }}>
      {/* App bar */}
      <div style={{ background: 'var(--background-normal-normal)', padding: '12px 16px 8px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 36 }}>
          <span style={{ display: 'inline-flex' }}><LogoMark /></span>
          <div style={{ display: 'flex', gap: 2 }}>
            <IconButton icon="bell" aria-label="알림" />
            <IconButton icon="bubble" aria-label="메시지" />
          </div>
        </div>
        {/* Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: 44, padding: '0 14px', marginTop: 8,
          background: 'var(--fill-normal)', borderRadius: 'var(--radius-full)' }}>
          <Icon name="search" size={20} style={{ color: 'var(--label-alternative)' }} />
          <span style={{ font: 'var(--weight-medium) var(--body-2-size)/1 var(--font-base)', color: 'var(--label-alternative)' }}>직무, 회사, 스킬 검색</span>
        </div>
        {/* Category chips */}
        <div style={{ display: 'flex', gap: 8, marginTop: 12, overflowX: 'auto', paddingBottom: 2 }}>
          {cats.map((c) => (
            <div key={c.value} style={{ flexShrink: 0 }}>
              <Chip active={cat === c.value} leadingIcon={c.icon || undefined} onClick={() => setCat(c.value)}>{c.label}</Chip>
            </div>
          ))}
        </div>
      </div>
      {/* Feed */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
          <Icon name="sparkle-fill" size={18} style={{ color: 'var(--violet-50)' }} />
          <span style={{ font: 'var(--weight-bold) var(--heading-2-size)/1.3 var(--font-base)', color: 'var(--label-normal)', letterSpacing: '-0.012em' }}>회원님을 위한 추천</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {jobs.map((j) => <window.JobCard key={j.id} job={j} onOpen={onOpen} onToggleSave={onToggleSave} />)}
        </div>
        <div style={{ height: 8 }} />
      </div>
    </div>
  );
}
window.HomeScreen = HomeScreen;
