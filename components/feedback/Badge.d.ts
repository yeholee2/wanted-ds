import * as React from 'react';

export interface BadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color'> {
  /** Semantic color. @default 'primary' */
  color?: 'primary' | 'neutral' | 'positive' | 'negative' | 'cautionary' | 'violet';
  /** solid (filled) or weak (tinted). @default 'weak' */
  variant?: 'solid' | 'weak';
  /** medium / small. @default 'medium' */
  size?: 'medium' | 'small';
}

/** Compact status / category pill. */
export function Badge(props: BadgeProps): JSX.Element;
export default Badge;
