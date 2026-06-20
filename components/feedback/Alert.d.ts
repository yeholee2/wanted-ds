import * as React from 'react';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Status tone -> tint + leading icon. @default 'info' */
  tone?: 'info' | 'positive' | 'cautionary' | 'negative' | 'neutral';
  /** Optional bold title line above the body. */
  title?: React.ReactNode;
  /** Optional trailing action node (e.g. a text Button). */
  action?: React.ReactNode;
  /** Show a × and call this on dismiss. */
  onClose?: () => void;
}

/** Inline status banner with tinted surface + status icon. */
export function Alert(props: AlertProps): JSX.Element;
export default Alert;
