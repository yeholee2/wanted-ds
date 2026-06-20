import React from 'react';
import { Avatar } from './Avatar.jsx';

const SIZES = { xsmall: 24, small: 32, medium: 40, large: 48 };

/** AvatarGroup — overlapping stack of avatars with an optional +N overflow. */
export function AvatarGroup({ avatars = [], size = 'small', max = 4, style, ...rest }) {
  const px = SIZES[size] || 32;
  const overlap = Math.round(px * 0.32);
  const shown = avatars.slice(0, max);
  const extra = avatars.length - shown.length;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', ...style }} {...rest}>
      {shown.map((a, i) => (
        <span key={i} style={{ marginLeft: i === 0 ? 0 : -overlap, borderRadius: '50%', boxShadow: '0 0 0 2px var(--background-normal-normal)' }}>
          <Avatar {...a} size={size} />
        </span>
      ))}
      {extra > 0 && (
        <span style={{
          marginLeft: -overlap, width: px, height: px, borderRadius: '50%',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--fill-strong)', color: 'var(--label-neutral)',
          boxShadow: '0 0 0 2px var(--background-normal-normal)',
          font: `var(--weight-semibold) ${Math.round(px * 0.36)}px/1 var(--font-base)`,
        }}>+{extra}</span>
      )}
    </span>
  );
}

export default AvatarGroup;
