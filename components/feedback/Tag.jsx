import React from 'react';
import { Icon } from '../../assets/icons/Icon.jsx';

/** Tag — a small, optionally removable keyword label (skills, applied filters). */
export function Tag({ children, onRemove, color = 'neutral', style, ...rest }) {
  const tint = color === 'primary'
    ? { bg: 'var(--blue-95)', fg: 'var(--primary-strong)' }
    : { bg: 'var(--fill-normal)', fg: 'var(--label-neutral)' };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4, height: 28, padding: '0 10px',
      background: tint.bg, color: tint.fg, borderRadius: 'var(--radius-sm)',
      font: 'var(--weight-medium) var(--label-2-size)/1 var(--font-base)', whiteSpace: 'nowrap', ...style,
    }} {...rest}>
      {children}
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label="remove"
          style={{ display: 'inline-flex', padding: 0, border: 'none', background: 'transparent', color: 'inherit', cursor: 'pointer', opacity: 0.7 }}>
          <Icon name="close" size={14} />
        </button>
      )}
    </span>
  );
}

export default Tag;
