const AREA_ACCENTS = {
  Fundamentos: '#A78BFA',
  Diseño: '#60A5FA',
  Integración: '#F472B6',
  Datos: '#FB923C',
  Producto: '#34D399',
  Calidad: '#FBBF24',
  IA: '#F472B6',
  Visión: '#22D3EE',
  Algoritmos: '#94A3B8',
};

export default function ConceptsFlow({ concepts }) {
  // Agrupar por área
  const grouped = concepts.reduce((acc, c) => {
    if (!acc[c.area]) acc[c.area] = [];
    acc[c.area].push(c.name);
    return acc;
  }, {});

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 'var(--space-md)',
      }}
    >
      {Object.entries(grouped).map(([area, items]) => {
        const accent = AREA_ACCENTS[area] || 'var(--text-tertiary)';
        return (
          <div
            key={area}
            style={{
              padding: '1.25rem',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              borderTop: `2px solid ${accent}`,
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: accent,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '0.75rem',
              }}
            >
              {area}
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {items.map((item) => (
                <li
                  key={item}
                  style={{
                    fontSize: '0.82rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                    paddingLeft: '0.75rem',
                    position: 'relative',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '0.55rem',
                      width: 4,
                      height: 4,
                      borderRadius: '50%',
                      background: accent,
                    }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}