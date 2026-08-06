import React, { useState } from 'react';
import { User, HeartHandshake, Layers, Cpu, Code2 } from 'lucide-react';
import { PERSONAL_INFO, SKILL_CATEGORIES } from '../data/portfolioData';

export const About: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const principles = [
    {
      icon: HeartHandshake,
      title: 'Human-Centered Ergonomics',
      desc: 'Every design decision stems from user research, accessibility standards (WCAG AA), and intuitive interaction models.',
    },
    {
      icon: Layers,
      title: 'Systemic Architecture',
      desc: 'Building tokenized Figma designs and matching React component libraries that scale effortlessly across products.',
    },
    {
      icon: Cpu,
      title: 'Engineering Rigor',
      desc: 'Writing clean, type-safe TypeScript code with fluid 60fps animations, semantic HTML, and zero memory leaks.',
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-[#F9F8F6] border-b border-[#1A1A1A]/10">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-16">
          <div className="inline-block px-3 py-1 border border-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] mb-4">
            Philosophy
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-[#1A1A1A] tracking-tight mb-6">
            Connecting product vision with <span className="font-serif italic font-normal">production code</span>.
          </h2>
          <p className="text-[#1A1A1A]/70 text-base sm:text-lg leading-relaxed font-normal">
            {PERSONAL_INFO.bio}
          </p>
        </div>

        {/* 3 Design Principles Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="editorial-card bg-white p-8 border border-[#1A1A1A]/10 relative group hover:border-[#1A1A1A]">
                <div className="w-10 h-10 bg-[#1A1A1A] text-white flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-serif text-[#1A1A1A] mb-3">{item.title}</h3>
                <p className="text-[#1A1A1A]/70 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Skills Section */}
        <div id="skills" className="pt-8 border-t border-[#1A1A1A]/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <div className="inline-block px-3 py-1 border border-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] mb-3">
                Proficiency
              </div>
              <h3 className="text-2xl sm:text-4xl font-light text-[#1A1A1A] tracking-tight">
                Skill Matrix & <span className="font-serif italic font-normal">Capabilities</span>
              </h3>
            </div>

            {/* Category Selector Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCategoryIndex(idx)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap border ${
                    activeCategoryIndex === idx
                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                      : 'bg-white text-[#1A1A1A]/70 border-[#1A1A1A]/20 hover:border-[#1A1A1A]'
                  }`}
                >
                  {cat.category}
                </button>
              ))}
            </div>
          </div>

          {/* Skill Bars for Selected Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-8 border border-[#1A1A1A]/10">
            {SKILL_CATEGORIES[activeCategoryIndex].skills.map((skill, idx) => (
              <div key={idx} className="p-4 bg-[#F9F8F6] border border-[#1A1A1A]/10">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1A1A1A] text-xs uppercase tracking-wider">{skill.name}</span>
                    {skill.highlight && (
                      <span className="px-2 py-0.5 bg-[#1A1A1A] text-white text-[9px] font-bold uppercase tracking-widest">
                        Specialty
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono font-bold text-[#1A1A1A]">{skill.level}%</span>
                </div>

                {/* Progress Bar Container */}
                <div className="w-full h-2 bg-[#EFECE6] overflow-hidden">
                  <div
                    className="h-full bg-[#1A1A1A] transition-all duration-700 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
