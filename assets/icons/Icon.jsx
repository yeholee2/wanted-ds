import icons from './icon-data.js';

/**
 * Wanted Design System icon. Renders a single-color SVG glyph that paints
 * with the CSS `color` of its container (currentColor). ~219 glyphs.
 */
export function Icon({ name, size = 24, color, style, ...rest }) {
  const d = icons[name];
  if (!d) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox={d.viewBox}
      fill="none"
      role="img"
      aria-hidden={rest['aria-label'] ? undefined : true}
      style={{ display: 'inline-block', flexShrink: 0, color, ...style }}
      dangerouslySetInnerHTML={{ __html: d.body }}
      {...rest}
    />
  );
}

export const iconNames = Object.keys(icons);
export default Icon;
