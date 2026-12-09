export function Card({ title, action, dark, hover, padding = 20, children, style }) {
  const [h, setH] = React.useState(false);
  return (
    <div
      onMouseEnter={() => hover && setH(true)} onMouseLeave={() => setH(false)}
      style={{ background: dark ? 'var(--fill-navy)' : 'var(--surface-card)',
        borderRadius: 'var(--radius-card)', padding,
        border: dark ? '1px solid var(--navy-line)' : '1px solid var(--border-subtle)',
        boxShadow: h ? 'var(--shadow-lg)' : 'var(--shadow-md)',
        transform: h ? 'translateY(-2px)' : 'none',
        transition: 'transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
        fontFamily: 'var(--font-sans)', color: dark ? 'var(--navy-text)' : 'var(--text-body)', ...style }}>
      {(title || action) && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: dark ? 'var(--navy-text)' : 'var(--ink-900)' }}>{title}</span>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}
