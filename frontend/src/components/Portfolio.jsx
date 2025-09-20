import React from 'react';
import { sectionsConfig } from '../config/siteConfig';

// Import all section components
import Navigation from './common/Navigation';
import Footer from './common/Footer';
import EditGuide from './EditGuide';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Certifications from './sections/Certifications';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';

// Component mapping
const sectionComponents = {
  hero: Hero,
  about: About,
  skills: Skills,
  certifications: Certifications,
  projects: Projects,
  education: Education,
  contact: Contact
};

const Portfolio = () => {
  const renderSection = (sectionId) => {
    const Component = sectionComponents[sectionId];
    if (!Component || !sectionsConfig.visible[sectionId]) {
      return null;
    }
    return <Component key={sectionId} />;
  };

  return (
    <div className="min-h-screen bg-background text-text">
      <Navigation />
      
      <main>
        {sectionsConfig.order.map(sectionId => renderSection(sectionId))}
      </main>
      
      <Footer />
      <EditGuide />
    </div>
  );
};

export default Portfolio;