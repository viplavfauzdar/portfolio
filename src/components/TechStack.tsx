import React from 'react';
import { techStackData } from '../data/resume-data';

const TechStack: React.FC = () => {
  return (
    <section id="stack" className="section-padding bg-slate-950 border-t border-b border-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold gradient-text">{techStackData.title}</h2>
          <p className="mt-4 text-lg text-slate-300">
            With <span className="font-semibold text-white">{techStackData.experienceHighlight}</span>, I favor{' '}
            <span className="italic text-slate-100">{techStackData.approachHighlight}</span>.
          </p>
          <p className="mt-3 text-base text-slate-400">
            {techStackData.summary}
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {techStackData.principles.map((principle) => (
              <span
                key={principle}
                className="text-xs tracking-wide uppercase bg-slate-900 border border-slate-700 px-3 py-1 rounded-full text-slate-300"
              >
                {principle}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 max-w-6xl mx-auto">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-slate-100">
            {techStackData.stack.map((item) => (
              <li
                key={`${item.category}-${item.text}`}
                className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 flex gap-3 items-start card-hover"
              >
                <span className="text-2xl leading-none" aria-hidden="true">
                  {item.emoji}
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">{item.category}</p>
                  <p className="text-sm font-medium text-slate-100">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
