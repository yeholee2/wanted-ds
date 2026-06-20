import React from 'react';
import { Icon } from '../../assets/icons/Icon.jsx';

/**
 * BottomNavigation — mobile tab bar. Each item has an icon (outline when
 * inactive, filled when active) + label; active item paints primary blue.
 */
export function BottomNavigation({ items = [], value, onChange, style }) {
  return (
    <nav style={{
      display: 'flex', alignItems: 'stretch',
      background: 'var(--background-elevated-normal)',
      boxShadow: 'inset 0 1px 0 0 var(--line-normal-neutral)',
      paddingBottom: 'env(safe-area-inset-bottom, 0px)', ...style,
    }}>
      {items.map((it) => {
        const active = it.value === value;
        const icon = active && it.activeIcon ? it.activeIcon : it.icon;
        return (
          <button key={it.value} onClick={() => onChange && onChange(it.value)}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: 3, height: 56, border: 'none', background: 'transparent', cursor: 'pointer',
              color: active ? 'var(--primary-normal)' : 'var(--label-assistive)',
              transition: 'color var(--duration-fast) var(--ease-standard)',
            }}>
            <Icon name={icon} size={24} />
            <span style={{ font: `var(--weight-${active ? 'semibold' : 'medium'}) var(--caption-1-size)/1 var(--font-base)` }}>{it.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default BottomNavigation;
