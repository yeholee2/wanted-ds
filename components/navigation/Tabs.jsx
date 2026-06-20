import React from 'react';

/**
 * Tabs — underline tab bar. Controlled via value + onChange. The active tab
 * shows ink-strong text and a primary-blue underline that animates across.
 */
export function Tabs({ tabs = [], value, onChange, size = 'medium', fullWidth = false, style }) {
  const font = size === 'large' ? 'var(--headline-2-size)' : 'var(--body-1-size)';
  const h = size === 'large' ? 52 : 46;
  return (
    <div role="tablist" style={{
      display: 'flex', gap: fullWidth ? 0 : 20, position: 'relative',
      boxShadow: 'inset 0 -1px 0 0 var(--line-normal-neutral)', ...style,
    }}>
      {tabs.map((t) => {
        const active = t.value === value;
        return (
          <button key={t.value} role="tab" aria-selected={active} onClick={() => onChange && onChange(t.value)}
            style={{
              position: 'relative', flex: fullWidth ? 1 : 'none', height: h, padding: '0 4px',
              border: 'none', background: 'transparent', cursor: 'pointer',
              font: `var(--weight-${active ? 'bold' : 'medium'}) ${font}/1 var(--font-base)`,
              color: active ? 'var(--label-strong)' : 'var(--label-alternative)',
              transition: 'color var(--duration-fast) var(--ease-standard)',
            }}>
            {t.label}
            <span style={{
              position: 'absolute', left: 0, right: 0, bottom: 0, height: 2,
              background: active ? 'var(--label-strong)' : 'transparent', borderRadius: 2,
              transition: 'background var(--duration-fast) var(--ease-standard)',
            }} />
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
