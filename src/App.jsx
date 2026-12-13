import { useState } from 'react';
import './App.css';
import GlowFollow from './components/ui/GlowFollow';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Trajectory from './components/sections/Trajectory';
import Technologies from './components/sections/Technologies';
import Contact from './components/sections/Contact';
import ProjectModal from './components/projects/ProjectModal';
import { projects } from './data/projects';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleSelectProject = (projectOrSlug) => {
    if (typeof projectOrSlug === 'string') {
      const project = projects.find((p) => p.slug === projectOrSlug);
      if (project) setSelectedProject(project);
    } else {
      setSelectedProject(projectOrSlug);
    }
  };

  return (
    <div className="app">
      <GlowFollow />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <About />
        <Projects onSelectProject={handleSelectProject} />
        <Trajectory />
        <Technologies />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}