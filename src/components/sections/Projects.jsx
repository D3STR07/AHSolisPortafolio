import SectionHeader from '../ui/SectionHeader';
import RevealOnScroll from '../ui/RevealOnScroll';
import ProjectCard from '../projects/ProjectCard';
import { projects } from '../../data/projects';

export default function Projects({ onSelectProject }) {
  return (
    <section id="proyectos" className="section section--alt">
      <div className="container">
        <RevealOnScroll>
          <SectionHeader index="02" title="Proyectos" subtitle="Trabajo" />
        </RevealOnScroll>

        <RevealOnScroll>
          <p className="section-intro">
            Cada proyecto representa un problema que decidí abordar. Algunos son conceptos de producto,
            otros están en desarrollo, y uno ya obtuvo reconocimiento. Haz clic en cualquiera para
            explorar el caso completo.
          </p>
        </RevealOnScroll>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 'clamp(1.25rem, 3vw, 2rem)',
          }}
          className="projects-grid"
        >
          {projects.map((project, i) => {
            const isFeatured = i === 0;
            return (
              <RevealOnScroll key={project.slug} delay={i * 80}>
                <ProjectCard
                  project={project}
                  featured={isFeatured}
                  onClick={() => onSelectProject(project)}
                />
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
          .projects-grid > * {
            grid-column: span 1 !important;
          }
        }
      `}</style>
    </section>
  );
}