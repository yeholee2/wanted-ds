import React from 'react';

/** Spinner — circular loading indicator (Wanted "Circular"). */
export function Spinner({ size = 24, color = 'var(--primary-normal)', track = 'var(--fill-strong)', thickness, style }) {
  const t = thickness || Math.max(2, Math.round(size / 10));
  return (
    <span
      role="progressbar" aria-label="loading"
      style={{
        display: 'inline-block', width: size, height: size,
        border: `${t}px solid ${track}`, borderTopColor: color, borderRadius: '50%',
        animation: 'wds-spin 0.7s linear infinite', boxSizing: 'border-box', ...style,
      }}
    >
      <style>{'@keyframes wds-spin{to{transform:rotate(360deg)}}'}</style>
    </span>
  );
}

export default Spinner;
