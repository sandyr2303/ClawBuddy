/**
 * Badge atom
 *
 * Props:
 *   color  — 'emerald' | 'cyan' | 'amber' | 'red' | 'blue' | 'purple' | 'gray'
 *   style  — extra inline styles
 *   onClick
 *   children
 */
export default function Badge({ color = 'gray', style, onClick, children }) {
  return (
    <span
      className={`badge badge-${color}`}
      style={style}
      onClick={onClick}
    >
      {children}
    </span>
  );
}
