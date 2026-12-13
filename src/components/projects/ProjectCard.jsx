import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import ProjectPattern from './ProjectPattern';

export default function ProjectCard({ project, featured = false, onClick }) {
  return (
    <motion.article
      layoutId={`project-card-${project.slug}`}
      onClick={onClick}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'relative',
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        minHeight: featured ? 420 : 320,
        gridColumn: featured ? 'span 2' : 'span 1',
      }}
      className="project-card"
    >
      {/* Patrón visual superior */}
      <div
        style={{
          position: 'relative',
          height: featured ? 220 : 160,
          background: `linear-gradient(135deg, ${project.accentSoft} 0%, transparent 100%)`,
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <ProjectPattern
          slug={project.slug}
          accent={project.accent}
          accentSoft={project.accentSoft}
        />

        {/* Año arriba izquierda */}
        <span
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-tertiary)',
            letterSpacing: '0.1em',
          }}
        >
          {project.year}
        </span>

        {/* Award si existe */}
        {project.award && (
          <span
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              padding: '0.35rem 0.75rem',
              background: 'rgba(251, 191, 36, 0.15)',
              border: '1px solid rgba(251, 191, 36, 0.4)',
              borderRadius: 'var(--radius-full)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: '#FBBF24',
              letterSpacing: '0.05em',
              fontWeight: 500,
            }}
          >
            ★ 1er lugar
          </span>
        )}

        {/* Flecha hover */}
        <motion.span
          style={{
            position: 'absolute',
            bottom: 16,
            right: 16,
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'var(--bg-base)',
            border: '1px solid var(--border-strong)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-primary)',
          }}
          whileHover={{ scale: 1.1, borderColor: project.accent }}
        >
          <ArrowUpRight size={18} />
        </motion.span>
      </div>

      {/* Info inferior */}
      <div style={{ padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', gap: '0.85rem', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: project.accent,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '0.4rem',
              }}
            >
              {project.category}
            </p>
            <h3
              style={{
                fontSize: featured ? 'clamp(1.6rem, 2.5vw, 2.2rem)' : '1.4rem',
                fontFamily: 'var(--font-display)',
                lineHeight: 1.1,
              }}
            >
              {project.name}
            </h3>
          </div>
        </div>

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '0.92rem',
            lineHeight: 1.65,
            flex: 1,
            display: '-webkit-box',
            WebkitLineClamp: featured ? 3 : 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.summary}
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
          <StatusBadge status={project.status} />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--text-tertiary)',
            }}
          >
            {project.type}
          </span>
        </div>
      </div>
    </motion.article>
  );
}