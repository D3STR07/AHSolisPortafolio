import { useState } from 'react';
import SectionHeader from '../ui/SectionHeader';
import RevealOnScroll from '../ui/RevealOnScroll';
import TerritoryPanel from '../technologies/TerritoryPanel';
import ConceptsFlow from '../technologies/ConceptsFlow';
import { territories, concepts } from '../../data/technologies';

export default function Technologies() {
  const [openTerritory, setOpenTerritory] = useState(null);

  const handleToggle = (territoryId) => {
    setOpenTerritory((prev) => (prev === territoryId ? null : territoryId));
  };

  return (
    <section id="tecnologias" className="section">
      <div className="container">
        <RevealOnScroll>
          <SectionHeader index="04" title="Tecnologías" subtitle="Stack" />
        </RevealOnScroll>

        <RevealOnScroll>
          <p className="section-intro">
            Herramientas, lenguajes y tecnologías que forman parte de mi trabajo.
            Cada una aparece porque la he utilizado en algún proyecto o porque es parte de mi entorno de desarrollo.
            Explora los territorios para ver dónde se aplica cada una.
          </p>
        </RevealOnScroll>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            marginBottom: 'var(--space-2xl)',
          }}
        >
          {territories.map((territory, i) => (
            <RevealOnScroll key={territory.id} delay={i * 60}>
              <TerritoryPanel
                territory={territory}
                isOpen={openTerritory === territory.id}
                onToggle={() => handleToggle(territory.id)}
              />
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll>
          <div
            style={{
              paddingTop: 'var(--space-xl)',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-tertiary)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 'var(--space-md)',
              }}
            >
              Conceptos técnicos aplicados
            </p>
            <ConceptsFlow concepts={concepts} />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}