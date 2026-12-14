import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Copy, Check, ArrowUpRight, Code2 } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import RevealOnScroll from '../ui/RevealOnScroll';
import Monogram from '../ui/Monogram';

const EMAIL = 'azahelsolis729@gmail.com';
const LOCATION = 'Huejutla, Hidalgo, MX';
const PROFILE = 'Desarrollador de software';
// const GITHUB_URL = 'https://github.com/tu-usuario'; // ← activa cuando tengas URL

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso: si el navegador bloquea clipboard, no rompe
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contacto" className="section section--alt">
      <div className="container">
        <RevealOnScroll>
          <SectionHeader index="05" title="Contacto" subtitle="Hablemos" />
        </RevealOnScroll>

        {/* BADGE: Abierto a oportunidades */}
        <RevealOnScroll>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.5rem 1rem',
              background: 'var(--accent-soft)',
              border: '1px solid var(--border-accent)',
              borderRadius: 'var(--radius-full)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--accent-bright)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: 'var(--space-lg)',
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: 'var(--success)',
                boxShadow: '0 0 10px var(--success)',
              }}
            />
            Abierto a oportunidades
          </div>
        </RevealOnScroll>

        {/* HEADLINE */}
        <RevealOnScroll>
          <h2
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.6rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              maxWidth: 900,
              marginBottom: 'var(--space-lg)',
              fontFamily: 'var(--font-display)',
            }}
          >
            Las buenas ideas empiezan con una{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, var(--accent-bright) 0%, var(--accent) 50%, var(--accent-deep) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              conversación.
            </span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll>
          <p
            style={{
              fontSize: 'clamp(1.05rem, 1.4vw, 1.2rem)',
              color: 'var(--text-secondary)',
              maxWidth: 620,
              lineHeight: 1.7,
              marginBottom: 'var(--space-2xl)',
            }}
          >
            Estoy abierto a nuevas oportunidades, proyectos y colaboraciones.
            Si tienes algo interesante en mente, me gustaría escucharlo.
          </p>
        </RevealOnScroll>

        {/* CORREO PROTAGONISTA */}
        <RevealOnScroll>
          <div
            style={{
              paddingTop: 'var(--space-lg)',
              borderTop: '1px solid var(--border-subtle)',
              marginBottom: 'var(--space-2xl)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-tertiary)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: 'var(--space-md)',
              }}
            >
              Escríbeme directamente
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <a
                href={`mailto:${EMAIL}`}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'clamp(1.2rem, 3.5vw, 2.2rem)',
                  color: 'var(--text-primary)',
                  fontWeight: 500,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                  textDecoration: 'none',
                  borderBottom: '1px solid transparent',
                  transition: 'color 0.2s, border-color 0.2s',
                  wordBreak: 'break-all',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent-bright)';
                  e.currentTarget.style.borderBottomColor = 'var(--accent)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-primary)';
                  e.currentTarget.style.borderBottomColor = 'transparent';
                }}
              >
                {EMAIL}
              </a>

              <motion.button
                onClick={handleCopy}
                whileTap={{ scale: 0.95 }}
                aria-label={copied ? 'Correo copiado' : 'Copiar correo'}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.6rem 1rem',
                  background: copied ? 'rgba(52, 211, 153, 0.12)' : 'var(--bg-surface)',
                  border: `1px solid ${copied ? 'var(--success)' : 'var(--border-strong)'}`,
                  borderRadius: 'var(--radius-md)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: copied ? 'var(--success)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  flexShrink: 0,
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copiado' : 'Copiar'}
              </motion.button>
            </div>
          </div>
        </RevealOnScroll>

        {/* INFO SECUNDARIA: ubicación, perfil, disponibilidad */}
        <RevealOnScroll>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 'var(--space-md)',
              marginBottom: 'var(--space-2xl)',
            }}
          >
            <InfoBlock
              icon={<MapPin size={16} />}
              label="Ubicación"
              value={LOCATION}
            />
            <InfoBlock
              icon={<Code2 size={16} />}
              label="Perfil"
              value={PROFILE}
            />
            <InfoBlock
              icon={<Mail size={16} />}
              label="Respuesta"
              value="Correo directo"
            />
            {/*
            <InfoBlock
              icon={<Github size={16} />}
              label="GitHub"
              value={
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  Ver perfil <ArrowUpRight size={12} />
                </a>
              }
            />
            */}
          </div>
        </RevealOnScroll>

        {/* CIERRE: Esto es solo el comienzo */}
        <RevealOnScroll>
          <div
            style={{
              paddingTop: 'var(--space-2xl)',
              borderTop: '1px solid var(--border-subtle)',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-tertiary)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: 'var(--space-md)',
              }}
            >
              Fin del recorrido
            </p>
            <h3
              style={{
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                marginBottom: 'var(--space-lg)',
              }}
            >
              Esto es solo el{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, var(--accent-bright) 0%, var(--accent) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                comienzo.
              </span>
            </h3>

            <div
              style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.6rem',
                color: 'var(--text-secondary)',
              }}
            >
              <Monogram size={48} glow />
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  letterSpacing: '0.05em',
                }}
              >
                A.H. — Azahel Solís.
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function InfoBlock({ icon, label, value }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '0.85rem',
        alignItems: 'flex-start',
        padding: '1.1rem 1.25rem',
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 'var(--radius-sm)',
          background: 'var(--accent-soft)',
          color: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ minWidth: 0 }}>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            color: 'var(--text-tertiary)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '0.25rem',
          }}
        >
          {label}
        </p>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>
          {value}
        </p>
      </div>
    </div>
  );
}