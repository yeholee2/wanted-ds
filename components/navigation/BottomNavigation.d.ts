import * as React from 'react';
import type { IconName } from '../../assets/icons/Icon';

export interface BottomNavItem {
  value: string;
  label: React.ReactNode;
  /** Inactive (outline) glyph. */
  icon: IconName;
  /** Active (filled) glyph — defaults to `icon`. */
  activeIcon?: IconName;
}

export interface BottomNavigationProps {
  items: BottomNavItem[];
  value?: string;
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
}

/**
 * Mobile bottom tab bar.
 * @startingPoint section="Navigation" subtitle="Mobile bottom tab bar" viewport="390x56"
 */
export function BottomNavigation(props: BottomNavigationProps): JSX.Element;
export default BottomNavigation;
