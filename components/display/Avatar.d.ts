import * as React from 'react';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Photo URL. Falls back to initials, then a placeholder icon. */
  src?: string;
  /** Name — drives initials fallback and alt text. */
  name?: string;
  /** person (circle) or company (squircle). @default 'person' */
  type?: 'person' | 'company';
  /** xsmall 24 / small 32 / medium 40 / large 48 / xlarge 56 / xxlarge 72, or a number. @default 'medium' */
  size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge' | number;
  alt?: string;
}

/** Circular/squircle avatar with placeholder fallback. */
export function Avatar(props: AvatarProps): JSX.Element;
export default Avatar;
