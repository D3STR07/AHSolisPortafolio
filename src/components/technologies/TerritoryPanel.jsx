import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import TechItem from './TechItem';

export default function TerritoryPanel({ territory, isOpen, onToggle }) {
  const accent = territory.accent;
  const techCount = territory.techs.length;

  return (
    <div
      style={{
        background: isOpen ? 'var(--bg-elevated)' : 'var(--bg-deep)',
        border: `1px solid ${isOpen ? accent + '66' : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        transition: 'border-color 0.25s, background 0.25s',
      }}
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          width: '100%',
          padding: '1.25rem 1.5rem',
          background: 'transparent',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3
            style={{
              fontSize: '1.1rem',
              fontFamily: 'var(--font-display)',
              color: 'var(--text-primary)',
              marginBottom: '0.15rem',
            }}
          >
            {territory.name}
          </h3>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)' }}>
            {territory.subtitle}
          </p>
        </div>

        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            padding: '0.25rem 0.6rem',
            background: `${accent}15`,
            border: `1px solid ${accent}40`,
            borderRadius: 'var(--radius-full)',
            color: accent,
            flexShrink: 0,
          }}
        >
          {techCount}
        </span>

        <span style={{ color: accent, flexShrink: 0 }}>
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 1.5rem 1.5rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                  gap: '0.6rem',
                }}
              >
                {territory.techs.map((tech) => (
                  <TechItem key={tech.id} tech={tech} accent={accent} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}