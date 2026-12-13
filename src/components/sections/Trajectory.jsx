import SectionHeader from '../ui/SectionHeader';
import RevealOnScroll from '../ui/RevealOnScroll';
import { timeline, timelineTypeLabels } from '../../data/timeline';

export default function Trajectory() {
  return (
    <section id="trayectoria" className="section section--alt">
      <div className="container">
        <RevealOnScroll>
          <SectionHeader index="03" title="Trayectoria" subtitle="Historial" />
        </RevealOnScroll>

        <RevealOnScroll>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 680, marginBottom: 'var(--space-xl)', fontSize: '1.05rem' }}>
            No todas las experiencias terminan en una victoria, pero todas forman parte de una trayectoria.
          </p>
        </RevealOnScroll>

        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          {/* Línea vertical */}
          <div
            style={{
              position: 'absolute',
              left: '7px',
              top: 0,
              bottom: 0,
              width: '1px',
              background: 'var(--border-subtle)',
            }}
          />
          {timeline.map((entry, i) => {
            const typeInfo = timelineTypeLabels[entry.type];
            return (
              <RevealOnScroll key={i} delay={i * 80}>
                <div style={{ position: 'relative', marginBottom: 'var(--space-lg)' }}>
                  {/* Dot */}
                  <span
                    style={{
                      position: 'absolute',
                      left: '-2rem',
                      top: '0.35rem',
                      width: 15,
                      height: 15,
                      borderRadius: '50%',
                      background: 'var(--bg-alt, var(--bg-base))',
                      border: `2px solid ${typeInfo.color}`,
                      boxShadow: `0 0 12px ${typeInfo.color}55`,
                    }}
                  />
                  <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-tertiary)' }}>
                      {entry.year}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        padding: '0.2rem 0.55rem',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${typeInfo.color}`,
                        color: typeInfo.color,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {typeInfo.label}
                    </span>
                    {entry.project && (
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent)' }}>
                        · {entry.project}
                      </span>
                    )}
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.3rem' }}>{entry.title}</h3>
                  {entry.location && (
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-tertiary)', marginBottom: '0.4rem' }}>
                      {entry.location}
                    </p>
                  )}
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    {entry.description}
                  </p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}