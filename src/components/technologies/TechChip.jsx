import { motion } from 'framer-motion';

export default function TechChip({ tech, accent, active, dimmed, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.6rem',
        padding: '0.7rem 1.1rem',
        background: active ? accent : 'var(--bg-surface)',
        border: `1px solid ${active ? accent : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-md)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.85rem',
        color: active ? 'var(--bg-base)' : dimmed ? 'var(--text-muted)' : 'var(--text-primary)',
        cursor: 'pointer',
        transition: 'all 0.25s var(--ease)',
        opacity: dimmed ? 0.4 : 1,
        fontWeight: active ? 600 : 400,
        letterSpacing: '0.01em',
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: accent,
          flexShrink: 0,
          boxShadow: active ? `0 0 10px ${accent}` : 'none',
        }}
      />
      {tech.name}
      {tech.usedIn.length > 0 && (
        <span
          style={{
            fontSize: '0.68rem',
            padding: '0.1rem 0.45rem',
            borderRadius: 'var(--radius-sm)',
            background: active ? 'rgba(0,0,0,0.2)' : 'var(--bg-base)',
            color: active ? 'inherit' : accent,
            marginLeft: '0.15rem',
            fontWeight: 500,
          }}
        >
          {tech.usedIn.length}
        </span>
      )}
    </motion.button>
  );
}