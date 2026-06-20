import React from 'react';

const SIZES = { medium: { w: 52, h: 32, knob: 24 }, small: { w: 40, h: 24, knob: 18 } };

/** Toggle switch. Primary-blue track when on; knob slides with a short ease. */
export function Switch({ checked = false, disabled = false, size = 'medium', onChange, style, ...rest }) {
  const s = SIZES[size] || SIZES.medium;
  const pad = (s.h - s.knob) / 2;
  return (
    <button
      type="button" role="switch" aria-checked={checked} disabled={disabled}
      onClick={(e) => !disabled && onChange && onChange(!checked, e)}
      style={{
        position: 'relative', width: s.w, height: s.h, padding: 0, border: 'none',
        borderRadius: 'var(--radius-full)', cursor: disabled ? 'not-allowed' : 'pointer',
        background: checked ? 'var(--primary-normal)' : 'var(--fill-strong)',
        opacity: disabled ? 0.5 : 1,
        transition: 'background var(--duration-normal) var(--ease-standard)',
        ...style,
      }}
      {...rest}
    >
      <span style={{
        position: 'absolute', top: pad, left: checked ? s.w - s.knob - pad : pad,
        width: s.knob, height: s.knob, borderRadius: '50%', background: 'var(--static-white)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        transition: 'left var(--duration-normal) var(--ease-emphasized)',
      }} />
    </button>
  );
}

export default Switch;
