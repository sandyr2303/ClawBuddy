/**
 * StatusDot atom
 *
 * Props:
 *   status — 'active' | 'idle' | 'error' | 'offline'
 *   size   — px number (default 8)
 */
export default function StatusDot({ status = 'offline', size = 8 }) {
  return (
    <span
      className={`status-dot ${status}`}
      style={{ width: size, height: size }}
    />
  );
}
