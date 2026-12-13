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

  // Bloquear scroll cuando el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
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
          background: scrolled || open ? 'rgba(8, 8, 12, 0.95)' : 'rgba(8, 8, 12, 0.4)',
          backdropFilter: 'blur(16px)',
          borderBottom: scrolled || open ? '1px solid var(--border-subtle)' : '1px solid transparent',
          transition: 'background 0.3s var(--ease), border-color 0.3s var(--ease)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            gap: '1rem',
            minWidth: 0,
          }}
        >
          {/* Marca */}
          <a
            href="#inicio"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.7rem',
              color: 'var(--text-primary)',
              flexShrink: 0,
              minWidth: 0,
            }}
          >
            <Monogram size={28} glow />
            <span
              className="nav-brand-text"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '0.95rem',
                letterSpacing: '-0.01em',
                whiteSpace: 'nowrap',
              }}
            >
              AH Solís
            </span>
          </a>

          {/* Nav desktop */}
          <nav
            className="nav-desktop"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(0.8rem, 1.6vw, 1.6rem)',
              flexWrap: 'nowrap',
              minWidth: 0,
            }}
          >
            {links.map((l) => {
              const isActive = active === l.href.slice(1);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: '0.35rem',
                    fontSize: 'clamp(0.7rem, 1.2vw, 0.84rem)',
                    fontFamily: 'var(--font-mono)',
                    color: isActive ? 'var(--accent-bright)' : 'var(--text-secondary)',
                    transition: 'color 0.2s',
                    fontWeight: isActive ? 500 : 400,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-bright)')}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = isActive ? 'var(--accent-bright)' : 'var(--text-secondary)')
                  }
                >
                  <span
                    style={{
                      fontSize: '0.65rem',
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

          {/* Toggle móvil */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            className="nav-mobile-toggle"
            style={{
              color: 'var(--text-primary)',
              width: 44,
              height: 44,
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
              background: 'transparent',
              cursor: 'pointer',
            }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Menú móvil fullscreen */}
      {open && (
        <div
          className="nav-mobile-menu"
          style={{
            position: 'fixed',
            inset: 0,
            top: 'var(--nav-height)',
            background: 'rgba(8, 8, 12, 0.98)',
            backdropFilter: 'blur(16px)',
            zIndex: 99,
            padding: 'var(--space-lg) var(--space-md)',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem',
          }}
        >
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  padding: '1rem 0.5rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1rem',
                  color: isActive ? 'var(--accent-bright)' : 'var(--text-secondary)',
                  borderBottom: '1px solid var(--border-subtle)',
                  transition: 'color 0.2s',
                }}
              >
                <span style={{ color: 'var(--accent)', fontSize: '0.8rem', minWidth: '2rem' }}>
                  [{l.index}]
                </span>
                {l.label}
              </a>
            );
          })}
        </div>
      )}

      <style>{`
        .nav-desktop { display: flex; }
        .nav-mobile-toggle { display: none; }

        /* Cuando el nav desktop no cabe, se oculta y aparece hamburguesa */
        @media (max-width: 1024px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: flex !important; }
        }

        /* En móvil pequeño, ocultar el texto "AH Solís" y dejar solo el monograma */
        @media (max-width: 480px) {
          .nav-brand-text { display: none; }
        }
      `}</style>
    </>
  );
}