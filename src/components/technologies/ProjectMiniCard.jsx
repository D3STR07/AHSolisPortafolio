import { motion } from 'framer-motion';
import StatusBadge from '../ui/StatusBadge';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectMiniCard({ project, dimmed = false, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '1.1rem 1.35rem',
        background: 'var(--bg-surface)',
        border: `1px solid ${dimmed ? 'var(--border-subtle)' : project.accent + '66'}`,
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        textAlign: 'left',
        width: '100%',
        transition: 'all 0.25s var(--ease)',
        opacity: dimmed ? 0.35 : 1,
      }}
    >
      <span
        style={{
          width: 4,
          height: 36,
          borderRadius: 2,
          background: project.accent,
          flexShrink: 0,
        }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            color: project.accent,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '0.2rem',
          }}
        >
          {project.category}
        </p>
        <p style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>
          {project.name}
        </p>
      </div>
      <StatusBadge status={project.status} />
      <ArrowUpRight size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
    </motion.button>
  );
}