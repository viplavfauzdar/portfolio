import React, { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin, FaMedium, FaEnvelope, FaPhone, FaMapMarkerAlt, FaShieldAlt } from 'react-icons/fa';
import { heroData } from '../data/resume-data';

const Typewriter: React.FC<{ text: string; speed?: number }> = ({ text, speed = 50 }) => {
  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text.charAt(index));
        setIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [index, text, speed]);

  return <span>{displayText}</span>;
};

const SECTION_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#stack', label: 'Tech Stack' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#writing', label: 'Writing' },
  { href: '#contact', label: 'Contact' },
];

const Hero: React.FC = () => {
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollIndicator(window.scrollY < 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          <span className="gradient-text">{heroData.name}</span>
        </h1>
        
        <div className="text-2xl md:text-3xl font-semibold mb-4 h-16">
          <Typewriter text={heroData.title} speed={60} />
        </div>
        
        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-4">
          {heroData.subtitle}
        </p>
        
        <p className="text-md md:text-lg text-slate-400 max-w-2xl mx-auto mb-8">
          {heroData.tagline}
        </p>

        {/* AISecOps Featured Banner */}
        <div className="max-w-2xl mx-auto mb-10 border border-blue-500/40 bg-blue-900/20 rounded-xl px-6 py-4 flex flex-col md:flex-row items-center gap-4">
          <div className="flex items-center gap-3">
            <FaShieldAlt className="text-blue-400 text-2xl flex-shrink-0" />
            <div className="text-left">
              <p className="text-white font-semibold text-sm uppercase tracking-wide">Current Project</p>
              <p className="text-slate-300 text-sm mt-0.5">
                Building <a href="https://aisecops.net" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 font-semibold">AISecOps</a> — the open security specification and runtime interceptor for agentic AI systems.
              </p>
            </div>
          </div>
          <a
            href="https://aisecops.net/whitepaper"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap"
          >
            View Spec →
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="https://aisecops.net"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            {heroData.cta}
          </a>
          <a
            href="#projects"
            className="border-2 border-blue-600 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            Projects
          </a>
          <a
            href="#writing"
            className="border-2 border-blue-600 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            Writing
          </a>
          <a
            href="#contact"
            className="border-2 border-blue-600 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            Get In Touch
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-8">
          <a href={`mailto:${heroData.email}`} className="flex items-center gap-2 text-slate-300 hover:text-blue-400 transition-colors" aria-label="Email">
            <FaEnvelope /> {heroData.email}
          </a>
          <a href={`tel:${heroData.phone}`} className="flex items-center gap-2 text-slate-300 hover:text-blue-400 transition-colors" aria-label="Phone">
            <FaPhone /> {heroData.phone}
          </a>
          <span className="flex items-center gap-2 text-slate-300">
            <FaMapMarkerAlt /> {heroData.location}
          </span>
        </div>

        <div className="flex justify-center gap-6 text-2xl">
          <a href={heroData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-500 transition-colors" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href={heroData.socials.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-gray-300 transition-colors" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href={heroData.socials.medium} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-green-500 transition-colors" aria-label="Medium">
            <FaMedium />
          </a>
          <a href="https://aisecops.net" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors" aria-label="AISecOps">
            <FaShieldAlt />
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3 text-xs md:text-sm uppercase tracking-wide">
          {SECTION_LINKS.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="px-3 py-2 border border-slate-600 text-slate-200 rounded-full hover:border-blue-500 hover:text-white transition-colors"
            >
              {section.label}
            </a>
          ))}
        </div>

      </div>

      {showScrollIndicator && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 transform animate-bounce">
          <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-slate-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
