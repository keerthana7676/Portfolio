import React, { useState } from 'react';
import { ExternalLink, Code, Lightbulb, Target, TrendingUp, X } from 'lucide-react';
import { content } from '../../data/content';
import Section from '../common/Section';
import Card from '../common/Card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const ProjectModal = ({ project, isOpen, onClose }) => {
    if (!project) return null;

    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-backgroundSecondary border-border">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-text flex items-center gap-3">
              <Code className="w-8 h-8 text-primary" />
              {project.title}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, index) => (
                <span key={index} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20">
                  {tech}
                </span>
              ))}
            </div>

            {/* Problem Statement */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-text">Problem Statement</h3>
              </div>
              <p className="text-textSecondary leading-relaxed pl-7">{project.problemStatement}</p>
            </div>

            {/* Solution */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-text">Solution</h3>
              </div>
              <p className="text-textSecondary leading-relaxed pl-7">{project.solution}</p>
            </div>

            {/* Impact */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-text">Impact</h3>
              </div>
              <p className="text-textSecondary leading-relaxed pl-7">{project.impact}</p>
            </div>

            {/* Key Features */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-text">Key Features</h3>
              <ul className="space-y-2">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-textSecondary">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges & Learnings */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-text">Challenges</h3>
                <p className="text-textSecondary leading-relaxed">{project.challenges}</p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-text">Key Learnings</h3>
                <p className="text-textSecondary leading-relaxed">{project.learnings}</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <Section id="projects">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-text">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            A showcase of innovative solutions built with modern technologies and best practices
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {content.projects.map((project, index) => (
            <Card key={project.id} className="space-y-6 group cursor-pointer" hover={true}>
              {/* Project Header */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Code className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-textMuted text-sm">#{index + 1}</div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-bold text-text text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-textSecondary leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.techStack.slice(0, 4).map((tech, techIndex) => (
                  <span key={techIndex} className="px-3 py-1 bg-backgroundTertiary text-textSecondary rounded-lg text-sm">
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-sm">
                    +{project.techStack.length - 4} more
                  </span>
                )}
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                <h4 className="font-semibold text-text">Key Highlights</h4>
                <ul className="space-y-2">
                  {project.highlights.slice(0, 3).map((highlight, highlightIndex) => (
                    <li key={highlightIndex} className="flex items-start gap-2 text-textSecondary text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              {/* View Details Button */}
              <button
                onClick={() => setSelectedProject(project)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-primary/10 hover:bg-primary hover:text-background text-primary rounded-lg font-semibold transition-all duration-300 group-hover:transform group-hover:-translate-y-1"
              >
                <ExternalLink size={16} />
                View Details
              </button>
            </Card>
          ))}
        </div>

        {/* Project Stats */}
        <Card glass={true} className="p-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">{content.projects.length}</div>
              <div className="text-textSecondary">Total Projects</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">
                {[...new Set(content.projects.flatMap(p => p.techStack))].length}
              </div>
              <div className="text-textSecondary">Technologies Used</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">
                {content.projects.filter(p => p.techStack.some(tech => tech.includes('React') || tech.includes('Node') || tech.includes('Django'))).length}
              </div>
              <div className="text-textSecondary">Full-Stack Projects</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">
                {content.projects.filter(p => p.techStack.some(tech => tech.includes('Firebase') || tech.includes('AWS') || tech.includes('MongoDB Atlas'))).length}
              </div>
              <div className="text-textSecondary">Cloud-Based</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Project Modal */}
      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </Section>
  );
};

export default Projects;