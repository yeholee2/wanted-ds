import * as React from 'react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  checked?: boolean;
  /** Render the minus/partial state. */
  indeterminate?: boolean;
  disabled?: boolean;
  /** Optional inline label text. */
  label?: React.ReactNode;
  /** medium 22 / small 18. @default 'medium' */
  size?: 'medium' | 'small';
}

/** Square checkbox, primary-blue when checked; supports indeterminate. */
export function Checkbox(props: CheckboxProps): JSX.Element;
export default Checkbox;
