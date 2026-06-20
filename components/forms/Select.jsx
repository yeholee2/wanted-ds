import React from 'react';
import { Icon } from '../../assets/icons/Icon.jsx';

/**
 * Select / dropdown. Filled trigger matching Input; opens a popover menu of
 * options. Controlled via value + onChange(value).
 */
export function Select({
  value,
  onChange,
  options = [],
  placeholder = '선택',
  size = 'large',
  disabled = false,
  style,
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  const h = size === 'medium' ? 40 : 48;
  const selected = options.find((o) => o.value === value);

  React.useEffect(() => {
    function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block', ...style }}>
      <button type="button" disabled={disabled} onClick={() => setOpen((o) => !o)}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
          width: '100%', height: h, padding: '0 14px',
          background: 'var(--fill-normal)', border: 'none', borderRadius: 'var(--radius-md)',
          boxShadow: open ? 'inset 0 0 0 1.5px var(--primary-normal)' : 'inset 0 0 0 1px var(--line-normal-normal)',
          font: 'var(--weight-medium) var(--body-2-size)/1.4 var(--font-base)',
          color: selected ? 'var(--label-normal)' : 'var(--label-alternative)',
          cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.6 : 1,
          transition: 'box-shadow var(--duration-fast) var(--ease-standard)', boxSizing: 'border-box',
        }}>
        <span>{selected ? selected.label : placeholder}</span>
        <Icon name="chevron-down" size={18} style={{ color: 'var(--label-alternative)', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform var(--duration-fast)' }} />
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: h + 6, left: 0, right: 0, zIndex: 20,
          background: 'var(--background-elevated-normal)', borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-overlay)', padding: 6, maxHeight: 280, overflowY: 'auto',
        }}>
          {options.map((o) => {
            const active = o.value === value;
            return (
              <button key={o.value} type="button"
                onClick={() => { onChange && onChange(o.value); setOpen(false); }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%',
                  padding: '10px 12px', border: 'none', borderRadius: 'var(--radius-sm)',
                  background: active ? 'var(--fill-normal)' : 'transparent', textAlign: 'left',
                  font: `var(--weight-${active ? 'semibold' : 'medium'}) var(--body-2-size)/1.4 var(--font-base)`,
                  color: active ? 'var(--primary-normal)' : 'var(--label-normal)', cursor: 'pointer',
                }}>
                {o.label}
                {active && <Icon name="check" size={18} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Select;
