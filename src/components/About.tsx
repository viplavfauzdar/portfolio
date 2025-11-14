import React from 'react';
import { aboutData, skillsData } from '../data/resume-data';

const About: React.FC = () => {
  return (
    <section id="about" className="section-padding bg-slate-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 gradient-text">About Me</h2>
        
        <div className="max-w-4xl mx-auto text-center mb-16">
          <p className="text-lg text-slate-300 mb-6">
            {aboutData.summary}
          </p>
          <p className="text-lg text-slate-300 mb-6">
            {aboutData.aiFocus}
          </p>
          <p className="text-lg text-slate-300">
            {aboutData.leadership}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category} className="bg-slate-700 p-4 rounded-lg card-hover">
              <h3 className="font-semibold text-blue-400 capitalize mb-2">
                {category.replace('_', '/').replace('_', ' ')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.slice(0, 4).map(skill => (
                  <span key={skill} className="text-xs bg-slate-600 px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
                {skills.length > 4 && (
                  <span className="text-xs text-slate-400">+{skills.length - 4} more</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#skills"
            className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
          >
            View Complete Skills Matrix →
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;