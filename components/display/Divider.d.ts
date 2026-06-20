import * as React from 'react';

export interface DividerProps {
  /** Render a vertical rule (stretches to parent height). */
  vertical?: boolean;
  /** Inset margin in px (cross-axis). */
  inset?: number;
  /** Use the stronger line token. */
  strong?: boolean;
  style?: React.CSSProperties;
}

/** Hairline divider, horizontal or vertical. */
export function Divider(props: DividerProps): JSX.Element;
export default Divider;
