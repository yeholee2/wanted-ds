import * as React from 'react';
import type { IconName } from '../../assets/icons/Icon';

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Selected state — primary-tinted. */
  active?: boolean;
  /** large 40 / medium 36 / small 30. @default 'medium' */
  size?: 'large' | 'medium' | 'small';
  leadingIcon?: IconName;
  /** Show a trailing chevron (expandable filter chip). */
  expandable?: boolean;
  disabled?: boolean;
}

/** Selectable pill filter / category chip. */
export function Chip(props: ChipProps): JSX.Element;
export default Chip;
