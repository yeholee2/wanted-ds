import React from 'react';
import { Icon } from '../../assets/icons/Icon.jsx';

const SIZES = { xsmall: 24, small: 32, medium: 40, large: 48, xlarge: 56, xxlarge: 72 };

/**
 * Avatar — circular (person) or squircle (company) image with graceful
 * placeholder fallback. Pass `src` for a photo, or `name` for initials.
 */
export function Avatar({ src, name, type = 'person', size = 'medium', alt, style, ...rest }) {
  const px = SIZES[size] || (typeof size === 'number' ? size : 40);
  const radius = type === 'company' ? Math.round(px * 0.28) : '50%';
  const [broken, setBroken] = React.useState(false);
  const initials = (name || '').trim().slice(0, 1).toUpperCase();

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: px, height: px, borderRadius: radius, overflow: 'hidden', flexShrink: 0,
      background: 'var(--fill-normal)', color: 'var(--label-alternative)',
      boxShadow: 'inset 0 0 0 1px var(--line-normal-alternative)', ...style,
    }} {...rest}>
      {src && !broken ? (
        <img src={src} alt={alt || name || ''} onError={() => setBroken(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : name ? (
        <span style={{ font: `var(--weight-semibold) ${Math.round(px * 0.42)}px/1 var(--font-base)`, color: 'var(--label-neutral)' }}>{initials}</span>
      ) : (
        <Icon name={type === 'company' ? 'company-fill' : 'person-fill'} size={Math.round(px * 0.56)} />
      )}
    </span>
  );
}

export default Avatar;
