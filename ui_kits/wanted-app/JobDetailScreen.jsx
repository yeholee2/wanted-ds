// JobDetailScreen — job posting detail with sticky apply bar.
const { Avatar, Badge, Tag, Button, IconButton, Icon, Divider, AvatarGroup } = window.WantedDesignSystem_301682;

function DetailRow({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0' }}>
      <Icon name={icon} size={20} style={{ color: 'var(--label-alternative)' }} />
      <span style={{ flex: 1, font: 'var(--weight-medium) var(--body-2-size)/1.4 var(--font-base)', color: 'var(--label-alternative)' }}>{label}</span>
      <span style={{ font: 'var(--weight-semibold) var(--body-2-size)/1.4 var(--font-base)', color: 'var(--label-normal)' }}>{value}</span>
    </div>
  );
}

function JobDetailScreen({ job, onBack, onApply, applied, onToggleSave }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--background-normal-normal)' }}>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 52, padding: '0 6px 0 4px', flexShrink: 0, boxShadow: 'inset 0 -1px 0 0 var(--line-normal-alternative)' }}>
        <IconButton icon="arrow-left" aria-label="뒤로" onClick={onBack} />
        <div style={{ display: 'flex' }}>
          <IconButton icon={job.bookmarked ? 'bookmark-fill' : 'bookmark'} aria-label="저장" onClick={() => onToggleSave(job)} style={{ color: job.bookmarked ? 'var(--primary-normal)' : undefined }} />
          <IconButton icon="share" aria-label="공유" />
        </div>
      </div>
      {/* Scroll body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 16px 24px' }}>
        <Avatar type="company" name={job.logo} size="xxlarge" />
        <div style={{ font: 'var(--weight-bold) var(--title-3-size)/1.34 var(--font-base)', color: 'var(--label-normal)', letterSpacing: '-0.023em', margin: '14px 0 6px' }}>{job.role}</div>
        <div style={{ font: 'var(--weight-medium) var(--body-1-size)/1.4 var(--font-base)', color: 'var(--label-alternative)' }}>{job.company} · {job.location}</div>
        <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
          <Badge color="neutral">{job.type}</Badge>
          <Badge color={job.accent} variant="weak">{job.reward}</Badge>
          <Badge color="negative">{job.dday}</Badge>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16, padding: '12px 14px', background: 'var(--violet-95)', borderRadius: 'var(--radius-md)' }}>
          <Icon name="sparkle-fill" size={20} style={{ color: 'var(--violet-50)' }} />
          <span style={{ font: 'var(--weight-semibold) var(--body-2-size)/1.4 var(--font-base)', color: 'var(--violet-45)' }}>회원님과 {job.match}% 일치하는 포지션이에요</span>
        </div>

        <Divider style={{ margin: '20px 0' }} />
        <SectionTitle>모집 정보</SectionTitle>
        <DetailRow icon="business-bag" label="경력" value={job.career} />
        <DetailRow icon="location" label="근무지" value={job.location} />
        <DetailRow icon="coins" label="합격 보상금" value={job.reward.replace('합격축하금 ', '')} />
        <DetailRow icon="clock" label="마감" value={job.dday} />

        <Divider style={{ margin: '20px 0' }} />
        <SectionTitle>주요 업무</SectionTitle>
        <ul style={{ margin: '4px 0 0', paddingLeft: 18, font: 'var(--weight-medium) var(--body-1-reading-line, 16px)/1.625 var(--font-base)', color: 'var(--label-neutral)' }}>
          <li>핵심 사용자 경험을 설계하고 개선합니다.</li>
          <li>데이터와 사용자 리서치를 바탕으로 의사결정합니다.</li>
          <li>개발·기획 동료와 긴밀하게 협업합니다.</li>
        </ul>

        <Divider style={{ margin: '20px 0' }} />
        <SectionTitle>기술 스택</SectionTitle>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
          {job.tags.map((t) => <Tag key={t}>{t}</Tag>)}
        </div>

        <Divider style={{ margin: '20px 0' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <AvatarGroup size="small" max={4} avatars={[{name:'제'},{name:'유'},{name:'준'},{name:'민'},{name:'수'}]} />
          <span style={{ font: 'var(--weight-medium) var(--body-2-size)/1.4 var(--font-base)', color: 'var(--label-alternative)' }}>지인 {job.applicants}명이 함께 보고 있어요</span>
        </div>
      </div>
      {/* Sticky apply bar */}
      <div style={{ display: 'flex', gap: 10, padding: '12px 16px', flexShrink: 0, background: 'var(--background-normal-normal)', boxShadow: '0 -1px 0 0 var(--line-normal-alternative)', paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
        <IconButton icon="bubble" variant="outlined" size="large" aria-label="문의" />
        <Button color="primary" size="large" fullWidth disabled={applied} onClick={onApply}>
          {applied ? '지원 완료' : '지원하기'}
        </Button>
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return <div style={{ font: 'var(--weight-bold) var(--heading-2-size)/1.4 var(--font-base)', color: 'var(--label-normal)', letterSpacing: '-0.012em', marginBottom: 6 }}>{children}</div>;
}

window.JobDetailScreen = JobDetailScreen;
