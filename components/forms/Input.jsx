import React from 'react';

const SIZES = {
  large:  { h: 48, font: 'var(--body-1-size)',  px: 16 },
  medium: { h: 40, font: 'var(--body-2-size)',  px: 14 },
};

/**
 * Text input. Filled-grey resting surface that shows a primary-blue ring on
 * focus and a negative ring on error. Optional leading/trailing adornment.
 */
export function Input({
  size = 'large',
  value,
  defaultValue,
  placeholder,
  error = false,
  disabled = false,
  leading,
  trailing,
  style,
  onFocus,
  onBlur,
  ...rest
}) {
  const s = SIZES[size] || SIZES.large;
  const [focus, setFocus] = React.useState(false);

  let ring = 'inset 0 0 0 1px var(--line-normal-normal)';
  if (focus) ring = 'inset 0 0 0 1.5px var(--primary-normal)';
  if (error) ring = 'inset 0 0 0 1.5px var(--status-negative)';

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      height: s.h, padding: `0 ${s.px}px`,
      background: disabled ? 'var(--interaction-disable)' : 'var(--fill-normal)',
      borderRadius: 'var(--radius-md)',
      boxShadow: ring,
      transition: 'box-shadow var(--duration-fast) var(--ease-standard)',
      boxSizing: 'border-box',
      opacity: disabled ? 0.6 : 1,
      ...style,
    }}>
      {leading}
      <input
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        disabled={disabled}
        onFocus={(e) => { setFocus(true); onFocus && onFocus(e); }}
        onBlur={(e) => { setFocus(false); onBlur && onBlur(e); }}
        style={{
          flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent',
          fontFamily: 'var(--font-base)', fontSize: s.font, lineHeight: 1.5,
          color: 'var(--label-normal)', padding: 0,
        }}
        {...rest}
      />
      {trailing}
    </div>
  );
}

export default Input;
