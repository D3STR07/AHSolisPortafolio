import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Monogram from '../ui/Monogram';

const links = [
  { href: '#inicio', label: 'Inicio', index: '00' },
  { href: '#sobre-mi', label: 'Sobre mí', index: '01' },
  { href: '#proyectos', label: 'Proyectos', index: '02' },
  { href: '#trayectoria', label: 'Trayectoria', index: '03' },
  { href: '#tecnologias', label: 'Tecnologías', index: '04' },
  { href: '#contacto', label: 'Contacto', index: '05' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('inicio');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = links.map((l) => l.href.slice(1));
      let current = 'inicio';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 120) current = id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: 'var(--nav-height)',
        display: 'flex',
        alignItems: 'center',
        background: scrolled ? 'rgba(8, 8, 12, 0.92)' : 'rgba(8, 8, 12, 0.4)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
        transition: 'background 0.3s var(--ease), border-color 0.3s var(--ease)',
      }}
    >
      <div
        className="container"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
      >
        <a href="#inicio" style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', color: 'var(--text-primary)' }}>
          <Monogram size={30} glow />
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '1rem',
              letterSpacing: '-0.01em',
            }}
          >
            Solís
          </span>
        </a>

        <nav style={{ display: 'flex', gap: '1.8rem' }} className="nav-desktop">
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '0.4rem',
                  fontSize: '0.84rem',
                  fontFamily: 'var(--font-mono)',
                  color: isActive ? 'var(--accent-bright)' : 'var(--text-secondary)',
                  transition: 'color 0.2s',
                  fontWeight: isActive ? 500 : 400,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-bright)')}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = isActive ? 'var(--accent-bright)' : 'var(--text-secondary)')
                }
              >
                <span
                  style={{
                    fontSize: '0.7rem',
                    color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                    transition: 'color 0.2s',
                  }}
                >
                  [{l.index}]
                </span>
                {l.label}
              </a>
            );
          })}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className="nav-mobile-toggle"
          style={{ color: 'var(--text-primary)' }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          style={{
            position: 'fixed',
            top: 'var(--nav-height)',
            left: 0,
            right: 0,
            background: 'var(--bg-deep)',
            borderBottom: '1px solid var(--border-subtle)',
            padding: 'var(--space-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                color: 'var(--text-secondary)',
                padding: '0.5rem 0',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.92rem',
                display: 'flex',
                gap: '0.6rem',
              }}
            >
              <span style={{ color: 'var(--accent)' }}>[{l.index}]</span>
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        .nav-desktop { display: flex; }
        .nav-mobile-toggle { display: none; }
        @media (max-width: 960px) {
          .nav-desktop { display: none; }
          .nav-mobile-toggle { display: block; }
        }
      `}</style>
    </header>
  );
}