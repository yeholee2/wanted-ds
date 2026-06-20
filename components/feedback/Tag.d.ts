import * as React from 'react';

export interface TagProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color'> {
  /** neutral (grey) or primary (blue tint). @default 'neutral' */
  color?: 'neutral' | 'primary';
  /** Show a × remove button; called on click. */
  onRemove?: () => void;
}

/** Small keyword label, optionally removable. */
export function Tag(props: TagProps): JSX.Element;
export default Tag;
