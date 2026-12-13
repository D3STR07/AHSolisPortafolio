import SectionHeader from '../ui/SectionHeader';
import RevealOnScroll from '../ui/RevealOnScroll';

export default function About() {
  return (
    <section id="sobre-mi" className="section section--alt">
      <div className="container">
        <RevealOnScroll>
          <SectionHeader index="01" title="Sobre mí" subtitle="Perfil" />
        </RevealOnScroll>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)', gap: 'var(--space-xl)', alignItems: 'start' }} className="about-grid">
          <RevealOnScroll>
            <div>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: 'var(--space-md)', lineHeight: 1.7 }}>
                Soy Azahel Solís, estudiante de Ingeniería en Sistemas Computacionales en el TecNM Campus Huejutla. 
                La programación es una de mis grandes pasiones: disfruto crear, resolver problemas y descubrir 
                todo lo que puede surgir a partir de una idea.
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-md)', lineHeight: 1.7 }}>
                Me gusta involucrarme en proyectos incluso cuando hay cosas que todavía no conozco. 
                Investigar, experimentar y aprender sobre la marcha es parte de mi manera de trabajar; 
                no me asusta entrar en terreno nuevo si hay algo interesante por construir.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Disfruto todo el proceso: desde aterrizar una idea, pensar su arquitectura y documentarla, 
                hasta sentarme a programar y verla tomar forma. Cuando ya tenemos claro el camino, 
                Y Ahora hay que hacerlo realidad.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={120}>
            <div
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--space-lg)',
              }}
            >
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.1em', marginBottom: 'var(--space-md)' }}>
                ENFOQUE
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {[
                  'Desarrollo de software',
                  'Bases de datos',
                  'Inteligencia artificial',
                  'Diseño y arquitectura de soluciones',
                  'Productos digitales e innovación tecnológica',
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', marginTop: '0.55rem', flexShrink: 0 }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>
        </div>
      </div>
      <style>{`
        @media (max-width: 780px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}