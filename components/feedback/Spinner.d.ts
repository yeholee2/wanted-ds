import * as React from 'react';

export interface SpinnerProps {
  /** Diameter in px. @default 24 */
  size?: number;
  /** Active arc color. @default primary blue */
  color?: string;
  /** Track color. @default --fill-strong */
  track?: string;
  /** Stroke width; defaults to ~size/10. */
  thickness?: number;
  style?: React.CSSProperties;
}

/** Circular indeterminate loading spinner. */
export function Spinner(props: SpinnerProps): JSX.Element;
export default Spinner;
