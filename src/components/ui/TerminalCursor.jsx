import { motion } from 'framer-motion';

export default function TerminalCursor({ color = 'var(--accent)' }) {
  return (
    <motion.span
      aria-hidden="true"
      style={{
        display: 'inline-block',
        width: '0.55em',
        height: '1em',
        background: color,
        verticalAlign: 'text-bottom',
        marginLeft: '2px',
      }}
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 1.05, repeat: Infinity, ease: 'linear' }}
    />
  );
}