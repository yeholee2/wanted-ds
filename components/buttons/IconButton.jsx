import React from 'react';
import { Icon } from '../../assets/icons/Icon.jsx';

const SIZES = {
  large:  { box: 48, icon: 24, radius: 'var(--radius-md)' },
  medium: { box: 40, icon: 22, radius: 'var(--radius-md)' },
  small:  { box: 32, icon: 20, radius: 'var(--radius-sm)' },
};

/**
 * Icon-only button. Normal (transparent), outlined, and background (filled-grey)
 * variants. Paints the glyph with currentColor; hover reveals a translucent fill.
 */
export function IconButton({
  icon,
  variant = 'normal',
  size = 'medium',
  disabled = false,
  'aria-label': ariaLabel,
  style,
  ...rest
}) {
  const s = SIZES[size] || SIZES.medium;
  const [hover, setHover] = React.useState(false);

  let bg = 'transparent';
  let fg = 'var(--label-neutral)';
  let boxShadow;
  if (variant === 'background') bg = hover ? 'var(--fill-strong)' : 'var(--fill-normal)';
  if (variant === 'outlined') boxShadow = `inset 0 0 0 1px var(--line-normal-normal)`;
  if (variant !== 'background' && hover) bg = 'var(--fill-alternative)';
  if (disabled) { fg = 'var(--label-disable)'; bg = variant === 'background' ? 'var(--interaction-disable)' : 'transparent'; }

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: s.box, height: s.box, padding: 0, border: 'none',
        borderRadius: s.radius, background: bg, color: fg, boxShadow,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background var(--duration-fast) var(--ease-standard)',
        boxSizing: 'border-box',
        ...style,
      }}
      {...rest}
    >
      <Icon name={icon} size={s.icon} />
    </button>
  );
}

export default IconButton;
