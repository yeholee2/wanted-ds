import * as React from 'react';

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  checked?: boolean;
  disabled?: boolean;
  label?: React.ReactNode;
}

/** Single-select radio; primary-blue ring + dot when selected. */
export function Radio(props: RadioProps): JSX.Element;
export default Radio;
