import React from 'react';
import { Icon } from '../../assets/icons/Icon.jsx';

/**
 * Checkbox with optional label. Square control, primary-blue when checked.
 * Supports an indeterminate (minus) state.
 */
export function Checkbox({
  checked = false,
  indeterminate = false,
  disabled = false,
  label,
  size = 'medium',
  onChange,
  style,
  ...rest
}) {
  const box = size === 'small' ? 18 : 22;
  const on = checked || indeterminate;
  return (
    <label style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1, ...style,
    }}>
      <span style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: box, height: box, borderRadius: 'var(--radius-xs)',
        background: on ? 'var(--primary-normal)' : 'var(--background-normal-normal)',
        boxShadow: on ? 'none' : 'inset 0 0 0 1.5px var(--line-normal-strong)',
        color: 'var(--static-white)',
        transition: 'background var(--duration-fast) var(--ease-standard)',
        flexShrink: 0,
      }}>
        {indeterminate
          ? <Icon name="minus" size={box - 6} />
          : checked && <Icon name="check" size={box - 4} />}
      </span>
      <input type="checkbox" checked={checked} disabled={disabled} onChange={onChange}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} {...rest} />
      {label && (
        <span style={{ font: 'var(--weight-medium) var(--body-2-size)/1.4 var(--font-base)', color: 'var(--label-normal)' }}>{label}</span>
      )}
    </label>
  );
}

export default Checkbox;
