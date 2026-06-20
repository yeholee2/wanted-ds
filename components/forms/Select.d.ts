import * as React from 'react';

export interface SelectOption { value: string; label: React.ReactNode; }

export interface SelectProps {
  value?: string;
  onChange?: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  /** large 48 / medium 40. @default 'large' */
  size?: 'large' | 'medium';
  disabled?: boolean;
  style?: React.CSSProperties;
}

/** Dropdown select — filled trigger + popover menu of options. */
export function Select(props: SelectProps): JSX.Element;
export default Select;
