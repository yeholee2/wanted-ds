import React from 'react';
import { Icon } from '../../assets/icons/Icon.jsx';

const TONES = {
  info:       { bg: 'var(--blue-95)',   fg: 'var(--blue-45)',   icon: 'circle-info-fill' },
  positive:   { bg: 'var(--green-95)',  fg: 'var(--green-40)',  icon: 'circle-check-fill' },
  cautionary: { bg: 'var(--orange-95)', fg: 'var(--orange-40)', icon: 'triangle-exclamation-fill' },
  negative:   { bg: 'var(--red-95)',    fg: 'var(--red-40)',    icon: 'circle-exclamation-fill' },
  neutral:    { bg: 'var(--fill-normal)', fg: 'var(--label-neutral)', icon: 'circle-info-fill' },
};

/**
 * Alert — an inline banner conveying status with a tinted surface, leading
 * status icon, and optional action / dismiss.
 */
export function Alert({ children, tone = 'info', title, action, onClose, style, ...rest }) {
  const t = TONES[tone] || TONES.info;
  return (
    <div role="status" style={{
      display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 14px',
      background: t.bg, borderRadius: 'var(--radius-md)', ...style,
    }} {...rest}>
      <Icon name={t.icon} size={20} style={{ color: t.fg, flexShrink: 0, marginTop: 1 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ font: 'var(--weight-semibold) var(--body-2-size)/1.4 var(--font-base)', color: 'var(--label-normal)', marginBottom: 2 }}>{title}</div>}
        <div style={{ font: 'var(--weight-medium) var(--label-1-size)/1.45 var(--font-base)', color: 'var(--label-neutral)' }}>{children}</div>
      </div>
      {action}
      {onClose && (
        <button type="button" onClick={onClose} aria-label="dismiss"
          style={{ border: 'none', background: 'transparent', color: 'var(--label-alternative)', cursor: 'pointer', padding: 2, display: 'inline-flex' }}>
          <Icon name="close" size={18} />
        </button>
      )}
    </div>
  );
}

export default Alert;
