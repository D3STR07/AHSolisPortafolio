const STATUS_MAP = {
  conceptual: { color: 'var(--text-tertiary)', label: 'Conceptual' },
  prototipo: { color: 'var(--cool)', label: 'Prototipo' },
  desarrollo: { color: 'var(--accent)', label: 'En desarrollo' },
  publicado: { color: 'var(--success)', label: 'Publicado' },
  archivado: { color: 'var(--warning)', label: 'Archivado' },
};

export default function StatusDot({ status, showLabel = true }) {
  const s = STATUS_MAP[status] || STATUS_MAP.conceptual;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: s.color,
          boxShadow: `0 0 8px ${s.color}`,
          flexShrink: 0,
        }}
        aria-hidden="true"
      />
      {showLabel && s.label}
    </span>
  );
}