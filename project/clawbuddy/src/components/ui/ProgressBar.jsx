/**
 * ProgressBar atom
 *
 * Props:
 *   value — 0-100
 *   height — px number (default 4)
 *   showLabel — render "value%" text below (default false)
 */
export default function ProgressBar({ value = 0, height = 4, showLabel = false }) {
  return (
    <>
      <div className="progress-bar" style={{ height }}>
        <div className="progress-bar-fill" style={{ width: `${value}%` }} />
      </div>
      {showLabel && (
        <div
          style={{
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
            marginTop: '4px',
            textAlign: 'right',
          }}
        >
          {value}%
        </div>
      )}
    </>
  );
}
