import * as React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Surface treatment. @default 'border' */
  elevation?: 'border' | 'normal' | 'strong' | 'none';
  /** Inner padding in px. @default 20 */
  padding?: number;
  /** Corner radius (CSS value). @default var(--radius-lg) */
  radius?: string;
  /** Clickable card — adds hover lift. */
  interactive?: boolean;
}

/**
 * Base elevated surface (job cards, panels, sheets).
 * @startingPoint section="Surfaces" subtitle="Base card surface" viewport="360x200"
 */
export function Card(props: CardProps): JSX.Element;
export default Card;
