// JobCard — a job posting card, composed from DS primitives.
const { Card, Avatar, Badge, IconButton, Icon } = window.WantedDesignSystem_301682;

function JobCard({ job, onOpen, onToggleSave }) {
  return (
    <Card elevation="border" padding={16} interactive onClick={() => onOpen && onOpen(job)} style={{ position: 'relative' }}>
      <div style={{ display: 'flex', gap: 12 }}>
        <Avatar type="company" name={job.logo} size="large" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
            <span style={{ font: 'var(--weight-medium) var(--label-1-size)/1.4 var(--font-base)', color: 'var(--label-alternative)' }}>{job.company}</span>
            <div onClick={(e) => { e.stopPropagation(); onToggleSave && onToggleSave(job); }}>
              <IconButton icon={job.bookmarked ? 'bookmark-fill' : 'bookmark'} size="small"
                aria-label="저장" style={{ color: job.bookmarked ? 'var(--primary-normal)' : 'var(--label-assistive)' }} />
            </div>
          </div>
          <div style={{ font: 'var(--weight-bold) var(--headline-1-size)/1.4 var(--font-base)', color: 'var(--label-normal)', margin: '1px 0 6px', letterSpacing: '-0.002em' }}>{job.role}</div>
          <div style={{ font: 'var(--weight-medium) var(--body-2-size)/1.4 var(--font-base)', color: 'var(--label-alternative)' }}>{job.location} · {job.career}</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
        {job.badges.map((b, i) => <Badge key={i} color={i === 0 ? 'neutral' : 'cautionary'}>{b}</Badge>)}
        <Badge color={job.accent}>{job.reward}</Badge>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12, paddingTop: 12, boxShadow: 'inset 0 1px 0 0 var(--line-normal-alternative)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, font: 'var(--weight-semibold) var(--caption-1-size)/1 var(--font-base)', color: 'var(--primary-normal)' }}>
          <Icon name="sparkle-fill" size={14} /> 매칭 {job.match}%
        </span>
        <span style={{ font: 'var(--weight-medium) var(--caption-1-size)/1 var(--font-base)', color: 'var(--label-assistive)' }}>지원 {job.applicants}</span>
        <span style={{ marginLeft: 'auto', font: 'var(--weight-bold) var(--caption-1-size)/1 var(--font-base)', color: job.dday === '상시' ? 'var(--label-alternative)' : 'var(--status-negative)' }}>{job.dday}</span>
      </div>
    </Card>
  );
}
window.JobCard = JobCard;
