import * as React from 'react';
import type { AvatarProps } from './Avatar';

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Avatar prop objects, in order. */
  avatars: AvatarProps[];
  /** xsmall 24 / small 32 / medium 40 / large 48. @default 'small' */
  size?: 'xsmall' | 'small' | 'medium' | 'large';
  /** Max shown before a +N chip. @default 4 */
  max?: number;
}

/** Overlapping avatar stack with +N overflow. */
export function AvatarGroup(props: AvatarGroupProps): JSX.Element;
export default AvatarGroup;
