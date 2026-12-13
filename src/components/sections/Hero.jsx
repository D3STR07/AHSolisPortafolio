import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, MapPin } from 'lucide-react';
import TerminalCursor from '../ui/TerminalCursor';

const HERO_PHRASE = 'AHORA HAY QUE HACERLO REALIDAD.';

const TERMINAL_LINES = [
  { prompt: '$', cmd: 'whoami', delay: 0 },
  { prompt: '>', cmd: 'azahel_solis — ingeniero en sistemas (en construcción)', delay: 600, muted: true },
  { prompt: '$', cmd: 'cat manifiesto.txt', delay: 900 },
  { prompt: '>', cmd: HERO_PHRASE, delay: 1400, highlight: true },
  { prompt: '$', cmd: 'ls ./proyectos', delay: 1900 },
  { prompt: '>', cmd: 'khataris/   antojodehoy/   dtechpos/   machtia/   iovia/', delay: 2300, muted: true },
];

function useTypewriter(lines, start = true) {
  const [rendered, setRendered] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!start) return;
    let cancelled = false;
    const timers = [];

    const run = async () => {
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        await new Promise((r) => {
          const t = setTimeout(r, i === 0 ? line.delay : line.delay - lines[i - 1].delay);
          timers.push(t);
        });
        if (cancelled) return;

        const chars = line.cmd.split('');
        for (let c = 0; c < chars.length; c++) {
          await new Promise((r) => {
            const t = setTimeout(r, 18);
            timers.push(t);
          });
          if (cancelled) return;
          setRendered((prev) => {
            const next = [...prev];
            next[i] = { ...line, text: chars.slice(0, c + 1).join('') };
            return next;
          });
        }
        setRendered((prev) => {
          const next = [...prev];
          next[i] = { ...line, text: line.cmd };
          return next;
        });
      }
      if (!cancelled) setDone(true);
    };

    run();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [start, lines]);

  return { rendered, done };
}

export default function Hero() {
  const { rendered, done } = useTypewriter(TERMINAL_LINES);

  return (
    <section
      id="inicio"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 'calc(var(--nav-height) + var(--space-xl))',
        paddingBottom: 'var(--space-2xl)',
        overflow: 'hidden',
      }}
    >
      {/* Glow de fondo — más grande y visible */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '5%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 1100,
          height: 1100,
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 55%)',
          opacity: 0.3,
          filter: 'blur(120px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)',
            gap: 'clamp(3rem, 6vw, 6rem)',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* COLUMNA IZQUIERDA */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.5rem 1rem',
                background: 'var(--accent-soft)',
                border: '1px solid var(--border-accent)',
                borderRadius: 'var(--radius-full)',
                marginBottom: 'var(--space-lg)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--accent-bright)',
                letterSpacing: '0.15em',
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: 'var(--success)',
                  boxShadow: '0 0 8px var(--success)',
                }}
              />
              A.H. SOLÍS — DIGITAL EXPERIENCE
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: 'clamp(3rem, 7.5vw, 6rem)',
                lineHeight: 1,
                marginBottom: 'var(--space-lg)',
                letterSpacing: '-0.035em',
              }}
            >
              Azahel
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, var(--accent-bright) 0%, var(--accent) 50%, var(--accent-deep) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Solís
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
                fontSize: 'clamp(1.05rem, 1.5vw, 1.25rem)',
                color: 'var(--text-secondary)',
                maxWidth: 520,
                marginBottom: 'var(--space-lg)',
                lineHeight: 1.7,
              }}
            >
              Ingeniería, desarrollo y creación de software. 
              Diseño soluciones, desarrollo proyectos y trabajo para convertir ideas en algo tangible.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                color: 'var(--text-tertiary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                marginBottom: 'var(--space-xl)',
              }}
            >
              <MapPin size={15} />
              Huejutla, Hidalgo, México
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}
            >
              <a
                href="#proyectos"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '1rem 2rem',
                  background: 'var(--accent)',
                  color: 'var(--bg-base)',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.03em',
                  transition: 'transform 0.2s var(--ease), box-shadow 0.2s var(--ease)',
                  boxShadow: '0 4px 20px rgba(167, 139, 250, 0.25)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px var(--accent-glow)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(167, 139, 250, 0.25)';
                }}
              >
                → ver proyectos
              </a>
              <a
                href="#contacto"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '1rem 2rem',
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-strong)',
                  fontWeight: 500,
                  fontSize: '0.88rem',
                  fontFamily: 'var(--font-mono)',
                  transition: 'border-color 0.2s, background 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)';
                  e.currentTarget.style.background = 'var(--bg-surface)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-strong)';
                  e.currentTarget.style.background = 'var(--bg-elevated)';
                }}
              >
                contacto
              </a>
            </motion.div>
          </div>

          {/* COLUMNA DERECHA: TERMINAL con más aire */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: 'linear-gradient(180deg, rgba(26, 24, 36, 0.95) 0%, rgba(15, 14, 22, 0.95) 100%)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(167, 139, 250, 0.08) inset',
            }}
          >
            {/* Barra superior */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '1rem 1.25rem',
                borderBottom: '1px solid var(--border-subtle)',
                background: 'rgba(38, 32, 51, 0.6)',
              }}
            >
              <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#FF5F57' }} />
              <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#FEBC2E' }} />
              <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#28C840' }} />
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-tertiary)',
                }}
              >
                azahel@portfolio:~
              </span>
            </div>

            {/* Cuerpo terminal */}
            <div
              style={{
                padding: 'var(--space-md) var(--space-md)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                lineHeight: 2,
                minHeight: 380,
              }}
            >
              <AnimatePresence>
                {rendered.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      display: 'flex',
                      gap: '0.6rem',
                      color: line.highlight
                        ? 'var(--accent-bright)'
                        : line.muted
                        ? 'var(--text-secondary)'
                        : 'var(--text-primary)',
                      fontWeight: line.highlight ? 600 : 400,
                      marginBottom: '0.15rem',
                    }}
                  >
                    <span
                      style={{
                        color: line.prompt === '$' ? 'var(--accent)' : 'var(--text-tertiary)',
                        flexShrink: 0,
                      }}
                    >
                      {line.prompt}
                    </span>
                    <span>{line.text}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
              {done && (
                <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.5rem' }}>
                  <span style={{ color: 'var(--accent)' }}>$</span>
                  <TerminalCursor />
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Indicador de scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2.5 }}
          style={{
            marginTop: 'var(--space-2xl)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.75rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: 'var(--text-tertiary)',
            letterSpacing: '0.1em',
          }}
        >
          <span>[ scroll para explorar ]</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ display: 'inline-flex' }}
          >
            <ArrowDown size={15} />
          </motion.span>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}