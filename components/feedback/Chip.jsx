import React from 'react';
import { Icon } from '../../assets/icons/Icon.jsx';

const SIZES = {
  large:  { h: 40, px: 16, font: 'var(--body-2-size)' },
  medium: { h: 36, px: 14, font: 'var(--label-1-size)' },
  small:  { h: 30, px: 12, font: 'var(--label-2-size)' },
};

/**
 * Chip — a selectable, pill-shaped filter / category control. Toggles between a
 * neutral resting state and a primary-tinted active state. Optional leading icon
 * and trailing chevron (for expandable filter chips).
 */
export function Chip({
  children, active = false, size = 'medium', leadingIcon, expandable = false,
  disabled = false, onClick, style, ...rest
}) {
  const s = SIZES[size] || SIZES.medium;
  const [hover, setHover] = React.useState(false);
  let bg = 'var(--background-normal-normal)';
  let fg = 'var(--label-neutral)';
  let ring = 'inset 0 0 0 1px var(--line-normal-normal)';
  if (active) { bg = 'var(--blue-95)'; fg = 'var(--primary-strong)'; ring = 'inset 0 0 0 1px var(--primary-normal)'; }
  else if (hover && !disabled) { bg = 'var(--fill-alternative)'; }
  if (disabled) { fg = 'var(--label-disable)'; }

  return (
    <button type="button" disabled={disabled} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 4, height: s.h, padding: `0 ${s.px}px`,
        background: bg, color: fg, border: 'none', borderRadius: 'var(--radius-full)', boxShadow: ring,
        font: `var(--weight-${active ? 'semibold' : 'medium'}) ${s.font}/1 var(--font-base)`,
        cursor: disabled ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap',
        transition: 'background var(--duration-fast) var(--ease-standard)', boxSizing: 'border-box', ...style,
      }} {...rest}>
      {leadingIcon && <Icon name={leadingIcon} size={16} />}
      {children}
      {expandable && <Icon name="chevron-down" size={16} style={{ opacity: 0.7 }} />}
    </button>
  );
}

export default Chip;
