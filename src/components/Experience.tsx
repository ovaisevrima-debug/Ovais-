import React from 'react';
import { Calendar, MapPin, CheckCircle2, Download } from 'lucide-react';
import { EXPERIENCES, PERSONAL_INFO } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative bg-[#F9F8F6] border-b border-[#1A1A1A]/10">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[#1A1A1A]/10 pb-8">
          <div>
            <div className="inline-block px-3 py-1 border border-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] mb-3">
              Career History
            </div>
            <h2 className="text-3xl sm:text-5xl font-light text-[#1A1A1A] tracking-tight">
              Professional <span className="font-serif italic font-normal">Experience</span>
            </h2>
          </div>

          {/* Download CV CTA */}
          <a
            href={`mailto:${PERSONAL_INFO.email}?subject=Resume Request - Jordan Hayes`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white font-bold text-xs uppercase tracking-widest transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Request Full Resume (PDF)</span>
          </a>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-[#1A1A1A]/20 ml-3 sm:ml-6 space-y-12">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="relative pl-6 sm:pl-10 group">
              
              {/* Timeline Dot */}
              <div className="absolute -left-[6px] top-2.5 w-3 h-3 bg-[#1A1A1A] transition-transform duration-300 group-hover:scale-125" />

              {/* Experience Card */}
              <div className="editorial-card bg-white p-6 sm:p-8 border border-[#1A1A1A]/10">
                
                {/* Role Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-2xl font-serif text-[#1A1A1A] group-hover:text-[#4F46E5] transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A]/60 mt-1">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F9F8F6] border border-[#1A1A1A]/10 text-[#1A1A1A]/70 text-[10px] font-bold uppercase tracking-widest">
                      <Calendar className="w-3.5 h-3.5 text-[#1A1A1A]" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F9F8F6] border border-[#1A1A1A]/10 text-[#1A1A1A]/70 text-[10px] font-bold uppercase tracking-widest">
                      <MapPin className="w-3.5 h-3.5 text-[#1A1A1A]" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-[#1A1A1A]/70 text-sm leading-relaxed mb-6 font-normal">
                  {exp.description}
                </p>

                {/* Key Achievements Bullet List */}
                <div className="space-y-2.5 mb-6">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 mb-2">Key Accomplishments</h4>
                  {exp.achievements.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1A1A1A]/80">
                      <CheckCircle2 className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies used in role */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1A1A1A]/10">
                  {exp.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-[#F9F8F6] border border-[#1A1A1A]/10 text-[#1A1A1A]/70 text-[10px] font-bold uppercase tracking-wider"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
