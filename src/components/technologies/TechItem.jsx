import { motion } from 'framer-motion';
import TechIcon from './TechIcon';

export default function TechItem({ tech, accent }) {
  const projectCount = tech.projects?.length || 0;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.75rem',
        padding: '0.85rem 1rem',
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
        transition: 'border-color 0.2s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = accent)}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-subtle)')}
    >
      <div style={{ marginTop: '0.15rem' }}>
        <TechIcon slug={tech.icon} name={tech.name} size={18} />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 500 }}>
            {tech.name}
          </span>
          {projectCount > 0 && (
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                padding: '0.1rem 0.45rem',
                background: `${accent}15`,
                border: `1px solid ${accent}40`,
                borderRadius: 'var(--radius-full)',
                color: accent,
              }}
            >
              {projectCount} {projectCount === 1 ? 'proyecto' : 'proyectos'}
            </span>
          )}
        </div>
        {tech.note && (
          <p style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)', lineHeight: 1.5 }}>
            {tech.note}
          </p>
        )}
      </div>
    </motion.div>
  );
}