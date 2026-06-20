import React from 'react';
import { Icon } from '../../assets/icons/Icon.jsx';

const SIZES = {
  large:  { h: 48, px: 20, gap: 8, font: 'var(--headline-2-size)', line: 'var(--headline-2-line)', radius: 'var(--radius-md)', icon: 20 },
  medium: { h: 40, px: 16, gap: 6, font: 'var(--body-1-size)',     line: 'var(--body-1-line)',     radius: 'var(--radius-md)', icon: 18 },
  small:  { h: 32, px: 12, gap: 4, font: 'var(--label-1-size)',    line: 'var(--label-1-line)',    radius: 'var(--radius-sm)', icon: 16 },
};

// variant + color -> resting / hover background and text color
function palette(variant, color) {
  const map = {
    solid: {
      primary:   { bg: 'var(--primary-normal)', hover: 'var(--primary-strong)', fg: 'var(--static-white)' },
      assistive: { bg: 'var(--label-normal)',   hover: 'var(--cool-neutral-25)', fg: 'var(--static-white)' },
      negative:  { bg: 'var(--status-negative)', hover: 'var(--red-40)',         fg: 'var(--static-white)' },
    },
    outlined: {
      primary:   { bg: 'transparent', hover: 'var(--fill-alternative)', fg: 'var(--primary-normal)', border: 'var(--primary-normal)' },
      assistive: { bg: 'transparent', hover: 'var(--fill-alternative)', fg: 'var(--label-normal)',   border: 'var(--line-normal-normal)' },
      negative:  { bg: 'transparent', hover: 'var(--fill-alternative)', fg: 'var(--status-negative)', border: 'var(--status-negative)' },
    },
    text: {
      primary:   { bg: 'transparent', hover: 'var(--fill-alternative)', fg: 'var(--primary-normal)' },
      assistive: { bg: 'transparent', hover: 'var(--fill-alternative)', fg: 'var(--label-neutral)' },
      negative:  { bg: 'transparent', hover: 'var(--fill-alternative)', fg: 'var(--status-negative)' },
    },
  };
  return map[variant][color];
}

/**
 * Wanted primary action button. Solid / outlined / text variants, three
 * sizes, primary / assistive / negative colors, optional leading/trailing icon.
 */
export function Button({
  children,
  variant = 'solid',
  color = 'primary',
  size = 'medium',
  leadingIcon,
  trailingIcon,
  iconOnly = false,
  fullWidth = false,
  disabled = false,
  type = 'button',
  style,
  ...rest
}) {
  const s = SIZES[size] || SIZES.medium;
  const p = palette(variant, color);
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  const base = {
    display: fullWidth ? 'flex' : 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    height: s.h,
    padding: iconOnly ? 0 : `0 ${s.px}px`,
    width: iconOnly ? s.h : (fullWidth ? '100%' : undefined),
    border: 'none',
    borderRadius: s.radius,
    fontFamily: 'var(--font-base)',
    fontSize: s.font,
    lineHeight: s.line,
    fontWeight: 'var(--weight-semibold)',
    letterSpacing: '0.0094em',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'background var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard)',
    transform: active && !disabled ? 'scale(0.98)' : 'none',
    boxShadow: p.border ? `inset 0 0 0 1px ${p.border}` : undefined,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
  };

  let bg = p.bg, fg = p.fg;
  if (disabled) {
    if (variant === 'solid') { bg = 'var(--interaction-disable)'; fg = 'var(--label-disable)'; base.boxShadow = undefined; }
    else { bg = 'transparent'; fg = 'var(--label-disable)'; base.boxShadow = p.border ? `inset 0 0 0 1px var(--line-normal-alternative)` : undefined; }
  } else if (hover) {
    bg = p.hover;
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{ ...base, background: bg, color: fg, ...style }}
      {...rest}
    >
      {leadingIcon && <Icon name={leadingIcon} size={s.icon} />}
      {!iconOnly && children}
      {iconOnly && !leadingIcon && children}
      {trailingIcon && <Icon name={trailingIcon} size={s.icon} />}
    </button>
  );
}

export default Button;
