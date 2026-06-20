import * as React from 'react';
import type { IconName } from '../../assets/icons/Icon';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Glyph name. */
  icon: IconName;
  /** normal (bare), outlined (hairline), background (grey fill). @default 'normal' */
  variant?: 'normal' | 'outlined' | 'background';
  /** large 48 / medium 40 / small 32. @default 'medium' */
  size?: 'large' | 'medium' | 'small';
  disabled?: boolean;
  /** Accessible label — required (icon-only control). */
  'aria-label': string;
}

/** Icon-only button — normal / outlined / background. */
export function IconButton(props: IconButtonProps): JSX.Element;
export default IconButton;
