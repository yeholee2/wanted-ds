import * as React from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** large 48 / medium 40. @default 'large' */
  size?: 'large' | 'medium';
  /** Show the negative (red) focus/border ring. */
  error?: boolean;
  disabled?: boolean;
  /** Node rendered before the field (e.g. an <Icon/>). */
  leading?: React.ReactNode;
  /** Node rendered after the field. */
  trailing?: React.ReactNode;
}

/** Filled text input with focus + error rings. */
export function Input(props: InputProps): JSX.Element;
export default Input;
