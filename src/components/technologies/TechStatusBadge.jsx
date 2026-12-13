const STATUS_MAP = {
  proyecto: { color: '#34D399', label: 'En proyecto' },
  exploracion: { color: '#FBBF24', label: 'Exploración' },
  base: { color: '#94A3B8', label: 'Base' },
  portafolio: { color: '#A78BFA', label: 'Sitio' },
};

export default function TechStatusBadge({ status, small = false }) {
  const s = STATUS_MAP[status] || STATUS_MAP.base;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        padding: small ? '0.15rem 0.5rem' : '0.25rem 0.65rem',
        background: `${s.color}15`,
        border: `1px solid ${s.color}40`,
        borderRadius: 'var(--radius-full)',
        fontFamily: 'var(--font-mono)',
        fontSize: small ? '0.62rem' : '0.68rem',
        color: s.color,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: s.color,
          flexShrink: 0,
        }}
      />
      {s.label}
    </span>
  );
}