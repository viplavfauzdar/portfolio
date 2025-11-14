import React, { useState } from 'react';
import { experienceData } from '../data/resume-data';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt, FaArrowUp } from 'react-icons/fa';

const Experience: React.FC = () => {
  const [expandedExperience, setExpandedExperience] = useState<string | null>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="experience" className="section-padding bg-slate-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Professional Experience</h2>

        <div className="max-w-5xl mx-auto relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-600"></div>

          {experienceData.map((exp, index) => {
            const isExpanded = expandedExperience === exp.title;
            const isLeft = index % 2 === 0;

            return (
              <div key={exp.title} className={`relative mb-12 ${isLeft ? 'md:text-right' : ''}`}>
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-800 z-10"></div>

                {/* Card */}
                <div
                  className={`bg-slate-700 p-6 rounded-lg shadow-xl card-hover md:w-5/12 ${
                    isLeft ? 'md:mr-auto' : 'md:ml-auto'
                  } transition-all duration-300`}
                  onClick={() => setExpandedExperience(isExpanded ? null : exp.title)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <FaBriefcase /> {exp.title}
                      </h3>
                      <p className="text-blue-400 font-semibold">{exp.company}</p>
                    </div>
                    {exp.impact && (
                      <span className="bg-green-600 text-xs px-2 py-1 rounded-full">
                        {exp.impact}
                      </span>
                    )}
                  </div>

                  <div className={`flex flex-wrap gap-4 text-sm text-slate-400 mb-4 ${isLeft ? 'justify-end' : 'justify-start'}`}>
                    <span className="flex items-center gap-1">
                      <FaCalendar /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaMapMarkerAlt /> {exp.location}
                    </span>
                  </div>

                  <ul className={`text-slate-300 space-y-2 mb-4 ${isExpanded ? '' : 'hidden md:block'}`}>
                    {(isExpanded ? exp.bullets : exp.bullets.slice(0, 2)).map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-blue-400 mt-1">▸</span>
                        <span className={i >= 2 && !isExpanded ? 'hidden' : ''}>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.slice(0, 4).map(tech => (
                        <span key={tech} className="bg-blue-600 bg-opacity-30 text-blue-300 text-xs px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                      {exp.tech.length > 4 && (
                        <span className="text-xs text-slate-400">+{exp.tech.length - 4} more</span>
                      )}
                    </div>
                    <button
                      className="text-blue-400 hover:text-blue-300 text-sm font-semibold"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedExperience(isExpanded ? null : exp.title);
                      }}
                    >
                      {isExpanded ? 'Show Less ↑' : 'Show More →'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {showScrollButton && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50"
            aria-label="Scroll to top"
          >
            <FaArrowUp />
          </button>
        )}
      </div>
    </section>
  );
};

export default Experience;