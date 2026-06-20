import React from 'react';

/** Radio control with optional label. Filled primary ring + dot when selected. */
export function Radio({ checked = false, disabled = false, label, name, value, onChange, style, ...rest }) {
  return (
    <label style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, ...style,
    }}>
      <span style={{
        position: 'relative', width: 22, height: 22, borderRadius: '50%',
        background: 'var(--background-normal-normal)',
        boxShadow: checked ? 'inset 0 0 0 7px var(--primary-normal)' : 'inset 0 0 0 1.5px var(--line-normal-strong)',
        transition: 'box-shadow var(--duration-fast) var(--ease-standard)',
        flexShrink: 0,
      }}>
        {checked && <span style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          width: 8, height: 8, borderRadius: '50%', background: 'var(--static-white)',
        }} />}
      </span>
      <input type="radio" name={name} value={value} checked={checked} disabled={disabled} onChange={onChange}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} {...rest} />
      {label && <span style={{ font: 'var(--weight-medium) var(--body-2-size)/1.4 var(--font-base)', color: 'var(--label-normal)' }}>{label}</span>}
    </label>
  );
}

export default Radio;
