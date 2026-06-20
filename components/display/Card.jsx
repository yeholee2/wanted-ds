import React from 'react';

/**
 * Card — the base surface. White, soft radius, hairline border OR shadow
 * (`elevation`). Use `interactive` for clickable cards (hover lift).
 */
export function Card({
  children, elevation = 'border', padding = 20, radius = 'var(--radius-lg)',
  interactive = false, style, ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const shadowMap = {
    border: 'inset 0 0 0 1px var(--line-normal-neutral)',
    normal: 'var(--shadow-normal)',
    strong: 'var(--shadow-strong)',
    none: 'none',
  };
  let boxShadow = shadowMap[elevation] || shadowMap.border;
  if (interactive && hover) boxShadow = elevation === 'border' ? 'var(--shadow-strong)' : 'var(--shadow-heavy)';

  return (
    <div
      onMouseEnter={() => interactive && setHover(true)}
      onMouseLeave={() => interactive && setHover(false)}
      style={{
        background: 'var(--background-elevated-normal)', borderRadius: radius,
        padding, boxShadow,
        transition: 'box-shadow var(--duration-normal) var(--ease-standard), transform var(--duration-normal) var(--ease-standard)',
        transform: interactive && hover ? 'translateY(-2px)' : 'none',
        cursor: interactive ? 'pointer' : 'default', boxSizing: 'border-box', ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

export default Card;
