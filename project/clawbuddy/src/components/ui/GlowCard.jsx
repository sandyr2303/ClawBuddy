/**
 * GlowCard atom
 *
 * Renders the two-layer animated gradient-border card.
 *
 * Props:
 *   gradientColors — optional override for the gradient stop colors
 *                    (CSS color strings, array of 4)
 *   className — extra classes on the inner content wrapper
 *   style — extra styles on the inner content wrapper
 *   children
 */
export default function GlowCard({
  gradientColors,
  className = '',
  style = {},
  children,
}) {
  const bg = gradientColors
    ? `linear-gradient(135deg, ${gradientColors.join(', ')})`
    : undefined;

  return (
    <div className="glow-card" style={bg ? { background: bg, backgroundSize: '300% 300%' } : undefined}>
      <div className={`glow-card-inner ${className}`} style={style}>
        {children}
      </div>
    </div>
  );
}
