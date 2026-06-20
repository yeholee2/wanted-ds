import * as React from 'react';

export interface SwitchProps {
  checked?: boolean;
  disabled?: boolean;
  /** medium 52×32 / small 40×24. @default 'medium' */
  size?: 'medium' | 'small';
  /** (nextChecked, event) => void */
  onChange?: (checked: boolean, e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}

/** On/off toggle; primary-blue track when on. */
export function Switch(props: SwitchProps): JSX.Element;
export default Switch;
