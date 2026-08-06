import React from 'react';
import { ArrowDown, ArrowUpRight, FileText, Sparkles, Layout, Code2, Cpu } from 'lucide-react';
import { PERSONAL_INFO, METRICS } from '../data/portfolioData';

interface HeroProps {
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-24 border-b border-[#1A1A1A]/10 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
          
          {/* Left Column: Hero & About */}
          <div className="lg:col-span-7 flex flex-col justify-between items-start text-left pr-0 lg:pr-8">
            
            <div>
              {/* Editorial Tag Pill */}
              <div className="inline-block px-3 py-1 border border-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] mb-8">
                {PERSONAL_INFO.role} — {PERSONAL_INFO.location}
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light leading-[0.95] tracking-tight text-[#1A1A1A] mb-8">
                Crafting <span className="font-serif italic font-normal">Digital Experiences</span> That Matter.
              </h1>

              {/* Subtitle / Intro */}
              <p className="text-base sm:text-lg text-[#1A1A1A]/70 max-w-xl leading-relaxed mb-10 font-normal">
                Hi, I'm <strong className="text-[#1A1A1A] font-semibold">{PERSONAL_INFO.name}</strong>. {PERSONAL_INFO.tagline} {PERSONAL_INFO.bio}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="#projects"
                  id="hero-explore-btn"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#333] transition-colors shadow-sm"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDown className="w-4 h-4" />
                </a>

                <button
                  onClick={onContactClick}
                  id="hero-contact-btn"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#1A1A1A] text-[#1A1A1A] text-xs font-bold uppercase tracking-widest hover:bg-[#1A1A1A] hover:text-white transition-all"
                >
                  <span>Let's Talk</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href="#experience"
                  id="hero-cv-btn"
                  className="inline-flex items-center gap-2 px-4 py-3.5 text-[#1A1A1A]/60 hover:text-[#1A1A1A] text-xs font-bold uppercase tracking-widest transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Resume</span>
                </a>
              </div>
            </div>

            {/* Specialized Competencies */}
            <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-[#1A1A1A]/10 w-full text-xs text-[#1A1A1A]/60">
              <span className="font-bold text-[#1A1A1A] text-[10px] uppercase tracking-widest">Core Capabilities:</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] font-medium text-xs">
                <Layout className="w-3.5 h-3.5 text-[#1A1A1A]" /> Design Systems
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] font-medium text-xs">
                <Code2 className="w-3.5 h-3.5 text-[#1A1A1A]" /> React & TypeScript
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] font-medium text-xs">
                <Cpu className="w-3.5 h-3.5 text-[#1A1A1A]" /> AI Interfaces
              </span>
            </div>

          </div>

          {/* Right Column: Editorial Portrait Showcase */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            
            <div className="editorial-card p-4 bg-white border border-[#1A1A1A]/10 relative group">
              <div className="aspect-[4/5] overflow-hidden bg-[#F3F3F1] relative">
                <img
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/40 to-transparent text-white">
                  <div className="text-xs uppercase font-bold tracking-widest text-slate-300">San Francisco, CA</div>
                  <div className="text-xl font-serif italic text-white">{PERSONAL_INFO.name}</div>
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 px-1">
                <span>Available Q3/Q4</span>
                <span className="text-[#1A1A1A]">8+ Years Exp</span>
              </div>
            </div>

          </div>

        </div>

        {/* Hero Metrics Strip */}
        <div id="metrics-strip" className="mt-16 pt-10 border-t border-[#1A1A1A]/10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {METRICS.map((metric, idx) => (
            <div key={idx} className="bg-white p-6 border border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30 transition-colors">
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/40 mb-2">
                {metric.label}
              </div>
              <div className="text-4xl font-serif italic text-[#1A1A1A] mb-2">
                {metric.value}
              </div>
              <div className="text-xs text-[#1A1A1A]/60 font-normal leading-relaxed">
                {metric.description}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
