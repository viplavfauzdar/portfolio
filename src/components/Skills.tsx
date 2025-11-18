import React, { useState, useMemo } from 'react';
import { skillsData } from '../data/resume-data';
import { FaSearch, FaShieldAlt, FaCloud, FaRobot, FaDatabase, FaTools, FaCode, FaLayerGroup, FaSitemap } from 'react-icons/fa';

const categoryIcons = {
  languages: FaCode,
  frameworks: FaLayerGroup,
  architecture: FaSitemap,
  cloud: FaCloud,
  security: FaShieldAlt,
  ai_ml: FaRobot,
  databases: FaDatabase,
  tools: FaTools
};

const Skills: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const allSkills = useMemo(() => {
    return Object.entries(skillsData).flatMap(([category, items]) =>
      items.map(skill => ({ name: skill, category }))
    );
  }, []);

  const filteredSkills = useMemo(() => {
    return allSkills.filter(skill =>
      skill.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (!selectedCategory || skill.category === selectedCategory)
    );
  }, [searchTerm, selectedCategory, allSkills]);

  const categoryColors: Record<string, string> = {
    languages: 'bg-red-500',
    frameworks: 'bg-blue-500',
    architecture: 'bg-orange-500',
    cloud: 'bg-green-500',
    security: 'bg-purple-500',
    ai_ml: 'bg-pink-500',
    databases: 'bg-yellow-500',
    tools: 'bg-indigo-500'
  };

  return (
    <section id="skills" className="section-padding bg-slate-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Technical Skills</h2>

        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Search skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <select
              value={selectedCategory || ''}
              onChange={(e) => setSelectedCategory(e.target.value || null)}
              className="px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            >
              <option value="">All Categories</option>
              {Object.keys(skillsData).map(category => (
                <option key={category} value={category}>
                  {category.replace('_', '/').replace('_', ' ').toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {filteredSkills.map(skill => {
              const IconComponent = categoryIcons[skill.category as keyof typeof categoryIcons] || FaTools;
              return (
                <div
                  key={`${skill.category}-${skill.name}`}
                  className="bg-slate-800 p-3 rounded-lg flex items-center gap-2 hover:bg-slate-700 transition-all duration-300 card-hover"
                >
                  <IconComponent className={`text-xs ${categoryColors[skill.category] || 'bg-gray-500'} bg-opacity-20 p-1 rounded`} />
                  <span className="text-sm font-mono">{skill.name}</span>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-6 text-slate-400">
            Showing {filteredSkills.length} of {allSkills.length} skills
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mt-12">
          <div className="bg-slate-800 p-6 rounded-lg">
            <h3 className="text-2xl font-semibold mb-4 text-blue-400">Technology Expertise</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">▸</span>
                <span><strong className="text-white">Java Ecosystem:</strong> 25+ years with Spring Boot, J2EE, microservices, and cloud-native architecture</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">▸</span>
                <span><strong className="text-white">Cloud Platforms:</strong> Multi-cloud expertise across AWS, GCP, and Azure with Kubernetes orchestration</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">▸</span>
                <span><strong className="text-white">DevSecOps:</strong> Built security-first CI/CD pipelines reducing vulnerabilities by 45%</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-800 p-6 rounded-lg">
            <h3 className="text-2xl font-semibold mb-4 text-purple-400">AI/ML Innovation</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-1">▸</span>
                <span><strong className="text-white">Generative AI:</strong> Production RAG systems, fine-tuning with LoRA, self-hosted LLMs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-1">▸</span>
                <span><strong className="text-white">AI Security:</strong> Novel LLM-based threat modeling and vulnerability detection in CI/CD</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-1">▸</span>
                <span><strong className="text-white">MLOps:</strong> End-to-end pipelines from experimentation to production deployment</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
