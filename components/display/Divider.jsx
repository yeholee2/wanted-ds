import React from 'react';

/** Divider — a hairline rule. Horizontal or vertical; `inset` for list dividers. */
export function Divider({ vertical = false, inset = 0, strong = false, style }) {
  const color = strong ? 'var(--line-normal-normal)' : 'var(--line-normal-neutral)';
  if (vertical) {
    return <span aria-hidden style={{ display: 'inline-block', width: 1, alignSelf: 'stretch', background: color, margin: `${inset}px 0`, ...style }} />;
  }
  return <hr style={{ border: 'none', height: 1, background: color, margin: `0 ${inset}px`, ...style }} />;
}

export default Divider;
