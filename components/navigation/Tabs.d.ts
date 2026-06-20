import * as React from 'react';

export interface TabItem { value: string; label: React.ReactNode; }

export interface TabsProps {
  tabs: TabItem[];
  value?: string;
  onChange?: (value: string) => void;
  /** medium 46 / large 52. @default 'medium' */
  size?: 'medium' | 'large';
  /** Stretch tabs to fill the row. */
  fullWidth?: boolean;
  style?: React.CSSProperties;
}

/** Underline tab bar with an ink-strong active indicator. */
export function Tabs(props: TabsProps): JSX.Element;
export default Tabs;
