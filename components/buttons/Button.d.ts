import * as React from 'react';
import type { IconName } from '../../assets/icons/Icon';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  /** Visual style. @default 'solid' */
  variant?: 'solid' | 'outlined' | 'text';
  /** Semantic color. @default 'primary' */
  color?: 'primary' | 'assistive' | 'negative';
  /** Height token: large 48 / medium 40 / small 32. @default 'medium' */
  size?: 'large' | 'medium' | 'small';
  /** Icon name shown before the label. */
  leadingIcon?: IconName;
  /** Icon name shown after the label. */
  trailingIcon?: IconName;
  /** Square icon-only button. */
  iconOnly?: boolean;
  /** Stretch to fill the container width. */
  fullWidth?: boolean;
  disabled?: boolean;
}

/**
 * Wanted action button — solid/outlined/text, three sizes, primary/assistive/negative.
 * @startingPoint section="Buttons" subtitle="Solid, outlined & text actions" viewport="320x120"
 */
export function Button(props: ButtonProps): JSX.Element;
export default Button;
