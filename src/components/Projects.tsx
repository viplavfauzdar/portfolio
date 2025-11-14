import React from 'react';
import { projectsData } from '../data/resume-data';
import { FaGithub, FaExternalLinkAlt, FaMedium } from 'react-icons/fa';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="section-padding bg-slate-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4 gradient-text">Featured Projects</h2>
        <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
          Production-ready AI/ML solutions and innovative prototypes demonstrating
          modern engineering practices and security-first architecture.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projectsData.map(project => (
            <div key={project.title} className="bg-slate-800 rounded-lg overflow-hidden shadow-xl card-hover group">
              <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 group-hover:h-2 transition-all duration-300"></div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  {project.links?.demo && (
                    <span className="bg-green-600 text-xs px-2 py-1 rounded-full">Live Demo</span>
                  )}
                </div>
                
                <p className="text-slate-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(tech => (
                    <span key={tech} className="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.links?.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-sm"
                    >
                      <FaGithub /> Code
                    </a>
                  )}
                  {project.links?.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-sm"
                    >
                      <FaExternalLinkAlt /> Demo
                    </a>
                  )}
                  {project.links?.article && (
                    <a
                      href={project.links.article}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-sm"
                    >
                      <FaMedium /> Article
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;