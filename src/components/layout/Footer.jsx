import Monogram from '../ui/Monogram';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-subtle)', padding: 'var(--space-lg) 0', background: 'var(--bg-base)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-secondary)' }}>
          <Monogram size={26} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} Azahel Solís
          </span>
        </div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-tertiary)' }}>
          Ahora Hay Que Hacerlo Realidad
        </p>
      </div>
    </footer>
  );
}