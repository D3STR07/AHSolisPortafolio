const STATUS_MAP = {
  conceptual: { color: '#8A80A0', label: 'Concepto' },
  prototipo: { color: '#60A5FA', label: 'Prototipo' },
  desarrollo: { color: '#A78BFA', label: 'En desarrollo' },
  publicado: { color: '#34D399', label: 'Publicado' },
  archivado: { color: '#FBBF24', label: 'Archivado' },
};

export default function StatusBadge({ status }) {
  const s = STATUS_MAP[status] || STATUS_MAP.conceptual;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.55rem',
        padding: '0.4rem 0.85rem',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-full)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.72rem',
        color: 'var(--text-secondary)',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
      }}
    >
      <span
        style={{
          position: 'relative',
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: s.color,
          flexShrink: 0,
        }}
      >
        <span
          style={{
            position: 'absolute',
            inset: -3,
            borderRadius: '50%',
            background: s.color,
            opacity: 0.35,
            animation: 'statusPulse 2s ease-in-out infinite',
          }}
        />
      </span>
      {s.label}
      <style>{`
        @keyframes statusPulse {
          0%, 100% { transform: scale(1); opacity: 0.35; }
          50% { transform: scale(1.5); opacity: 0; }
        }
      `}</style>
    </span>
  );
}