import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { useEffect } from 'react';
import StatusBadge from '../ui/StatusBadge';
import ProjectPattern from './ProjectPattern';
import Chip from '../ui/Chip';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(8, 8, 12, 0.85)',
            backdropFilter: 'blur(12px)',
            zIndex: 200,
            overflowY: 'auto',
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 960,
              margin: '4vh auto',
              background: 'var(--bg-deep)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: `0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px ${project.accent}22 inset`,
            }}
          >
            {/* Header visual */}
            <div
              style={{
                position: 'relative',
                height: 260,
                background: `linear-gradient(135deg, ${project.accentSoft} 0%, var(--bg-elevated) 100%)`,
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <ProjectPattern
                slug={project.slug}
                accent={project.accent}
                accentSoft={project.accentSoft}
              />

              {/* Botón cerrar */}
              <button
                onClick={onClose}
                aria-label="Cerrar caso de estudio"
                style={{
                  position: 'absolute',
                  top: 20,
                  right: 20,
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'rgba(8, 8, 12, 0.7)',
                  border: '1px solid var(--border-strong)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(8, 8, 12, 0.95)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(8, 8, 12, 0.7)')}
              >
                <X size={20} />
              </button>

              {/* Título sobre el patrón */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 24,
                  left: 32,
                  right: 32,
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: project.accent,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    marginBottom: '0.5rem',
                  }}
                >
                  {project.category} · {project.year}
                </p>
                <h2
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontFamily: 'var(--font-display)',
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {project.name}
                </h2>
              </div>
            </div>

            {/* Contenido */}
            <div style={{ padding: 'clamp(1.5rem, 4vw, 3rem)' }}>
              {/* Badge de estado + tipo */}
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
                <StatusBadge status={project.status} />
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-tertiary)',
                  }}
                >
                  {project.stage}
                </span>
              </div>

              {/* Award destacado */}
              {project.award && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '1.25rem 1.5rem',
                    background: 'rgba(251, 191, 36, 0.08)',
                    border: '1px solid rgba(251, 191, 36, 0.3)',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '2rem',
                  }}
                >
                  <span style={{ fontSize: '1.5rem' }}>★</span>
                  <span style={{ color: '#FBBF24', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 500 }}>
                    {project.award}
                  </span>
                </div>
              )}

              {/* Summary */}
              <p
                style={{
                  fontSize: 'clamp(1.05rem, 1.4vw, 1.2rem)',
                  color: 'var(--text-primary)',
                  lineHeight: 1.75,
                  marginBottom: '2.5rem',
                }}
              >
                {project.summary}
              </p>

              {/* Bloques de contenido */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <Section title="Problema" accent={project.accent}>
                  {project.problem}
                </Section>

                <Section title="Solución" accent={project.accent}>
                  {project.approach}
                </Section>

                {project.challenge && (
                  <Section title="Reto técnico / conceptual" accent={project.accent}>
                    {project.challenge}
                  </Section>
                )}

                {project.learning && (
                  <Section title="Aprendizajes" accent={project.accent}>
                    {project.learning}
                  </Section>
                )}

                {/* Mi participación */}
                <div>
                  <h4
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      color: project.accent,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      marginBottom: '1rem',
                    }}
                  >
                    Mi participación
                  </h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    {project.myRole.map((r) => (
                      <li key={r}>
                        <Chip>{r}</Chip>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tecnologías */}
                {project.tech.length > 0 && (
                  <div>
                    <h4
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        color: project.accent,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        marginBottom: '1rem',
                      }}
                    >
                      Tecnologías
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                      {project.tech.map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                  </div>
                )}

                {/* Highlights */}
                {project.highlights && project.highlights.length > 0 && (
                  <div>
                    <h4
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        color: project.accent,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        marginBottom: '1rem',
                      }}
                    >
                      Aspectos destacados
                    </h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                      {project.highlights.map((h) => (
                        <li
                          key={h}
                          style={{
                            display: 'flex',
                            gap: '0.75rem',
                            alignItems: 'flex-start',
                            color: 'var(--text-secondary)',
                            fontSize: '0.95rem',
                            lineHeight: 1.6,
                          }}
                        >
                          <span
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: '50%',
                              background: project.accent,
                              marginTop: '0.55rem',
                              flexShrink: 0,
                            }}
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Nota de privacidad */}
                {project.confidential && (
                  <div
                    style={{
                      marginTop: '1rem',
                      padding: '1rem 1.25rem',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      color: 'var(--text-tertiary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--text-tertiary)' }} />
                    Detalles técnicos seleccionados · Proyecto privado
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Section({ title, accent, children }) {
  return (
    <div>
      <h4
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.78rem',
          color: accent,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: '0.85rem',
        }}
      >
        {title}
      </h4>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.75 }}>
        {children}
      </p>
    </div>
  );
}