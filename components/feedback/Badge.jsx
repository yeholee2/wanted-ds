import React from 'react';

// color -> { solid bg/fg, weak bg/fg, accent }
const COLORS = {
  primary:    { solidBg: 'var(--primary-normal)',   weakBg: 'var(--blue-95)',       weakFg: 'var(--blue-45)' },
  neutral:    { solidBg: 'var(--label-normal)',     weakBg: 'var(--fill-normal)',   weakFg: 'var(--label-neutral)' },
  positive:   { solidBg: 'var(--status-positive)',  weakBg: 'var(--green-95)',      weakFg: 'var(--green-40)' },
  negative:   { solidBg: 'var(--status-negative)',  weakBg: 'var(--red-95)',        weakFg: 'var(--red-40)' },
  cautionary: { solidBg: 'var(--status-cautionary)',weakBg: 'var(--orange-95)',     weakFg: 'var(--orange-40)' },
  violet:     { solidBg: 'var(--violet-50)',        weakBg: 'var(--violet-95)',     weakFg: 'var(--violet-45)' },
};

/**
 * Badge — a compact status / category pill. solid (filled) or weak (tinted)
 * styles across the semantic + violet color set. Use `dot` for a count/status dot.
 */
export function Badge({ children, color = 'primary', variant = 'weak', size = 'medium', style, ...rest }) {
  const c = COLORS[color] || COLORS.primary;
  const solid = variant === 'solid';
  const pad = size === 'small' ? '2px 6px' : '3px 8px';
  const font = size === 'small' ? 'var(--caption-2-size)' : 'var(--caption-1-size)';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: pad, borderRadius: 'var(--radius-sm)',
      background: solid ? c.solidBg : c.weakBg,
      color: solid ? 'var(--static-white)' : c.weakFg,
      font: `var(--weight-semibold) ${font}/1.3 var(--font-base)`,
      letterSpacing: '0.02em', whiteSpace: 'nowrap', ...style,
    }} {...rest}>
      {children}
    </span>
  );
}

export default Badge;
