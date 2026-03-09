import React from 'react';
import { FaHeart } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-700 py-8">
      <div className="container mx-auto px-6 text-center">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-slate-400">
            <p className="flex items-center justify-center gap-1">
              © {currentYear} Viplav Fauzdar
              {/* Built with <FaHeart className="text-red-500" /> using Astro & React */}
            </p>
          </div>
          <div className="text-slate-500 text-sm">
            <p>25+ Years of Innovation | Java 8-21 | AI/ML | Cloud-Native | DevSecOps</p>
          </div>
          <div className="text-slate-500 text-sm">
            <a href="https://aisecops.net" className="hover:text-blue-400 transition-colors">
              aisecops.net
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
