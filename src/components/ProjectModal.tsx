import React from 'react';
import { X, ExternalLink, Github, Figma, CheckCircle2, Calendar, UserCheck, Building } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onContactClick: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onContactClick }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#1A1A1A]/75 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F9F8F6] border border-[#1A1A1A] shadow-2xl text-[#1A1A1A] p-6 sm:p-10 my-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Sticky Close Button */}
        <button
          onClick={onClose}
          className="sticky top-0 float-right z-20 p-2.5 bg-[#1A1A1A] text-white hover:bg-[#333] transition-colors border border-[#1A1A1A]"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image / Banner */}
        <div className="relative w-full h-64 sm:h-80 overflow-hidden mb-8 border border-[#1A1A1A]/10 bg-[#EFECE6]">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/30 to-transparent" />
          
          {/* Top Category Badge */}
          <div className="absolute top-4 left-4 px-3 py-1 bg-white text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]">
            {project.categoryLabel}
          </div>

          {/* Bottom Title Overlay */}
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h2 className="text-3xl sm:text-5xl font-serif font-normal text-white mb-2">{project.title}</h2>
            <p className="text-slate-200 text-sm sm:text-base font-normal">{project.tagline}</p>
          </div>
        </div>

        {/* Project Meta Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-white border border-[#1A1A1A]/10 mb-8 text-xs">
          <div>
            <span className="text-[#1A1A1A]/50 font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5 mb-1">
              <Building className="w-3.5 h-3.5 text-[#1A1A1A]" /> Client
            </span>
            <span className="font-bold text-[#1A1A1A] text-sm">{project.client}</span>
          </div>
          <div>
            <span className="text-[#1A1A1A]/50 font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5 mb-1">
              <UserCheck className="w-3.5 h-3.5 text-[#1A1A1A]" /> Role
            </span>
            <span className="font-bold text-[#1A1A1A] text-sm">{project.role}</span>
          </div>
          <div>
            <span className="text-[#1A1A1A]/50 font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5 mb-1">
              <Calendar className="w-3.5 h-3.5 text-[#1A1A1A]" /> Timeline
            </span>
            <span className="font-bold text-[#1A1A1A] text-sm">{project.year}</span>
          </div>
          <div>
            <span className="text-[#1A1A1A]/50 font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5 mb-1">
              Key Impact
            </span>
            <span className="font-bold text-[#1A1A1A] text-sm">{project.metrics || 'High Performance'}</span>
          </div>
        </div>

        {/* Tech Stack Tags */}
        <div className="mb-8">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 mb-3">Technologies & Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-white border border-[#1A1A1A]/20 text-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content Sections: Overview, Challenge, Solution */}
        <div className="space-y-8 mb-8 text-[#1A1A1A]/80 leading-relaxed">
          
          <div>
            <h3 className="text-xl font-serif text-[#1A1A1A] mb-3 pb-2 border-b border-[#1A1A1A]/10">
              Project Overview
            </h3>
            <p className="text-sm sm:text-base leading-relaxed">{project.overview}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-[#1A1A1A]/10">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-2">The Core Challenge</h4>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/70 leading-relaxed">{project.challenge}</p>
            </div>
            <div className="p-6 bg-white border border-[#1A1A1A]/10">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-2">The Solution & Architecture</h4>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/70 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {/* Key Impact & Results */}
          <div className="p-6 bg-[#1A1A1A] text-white">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Quantifiable Impact & Outcomes
            </h3>
            <ul className="space-y-2.5">
              {project.impact.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                  <span className="w-1.5 h-1.5 bg-emerald-400 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Screenshot Gallery */}
          {project.screenshots && project.screenshots.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A]/50 mb-4">Interface Screenshots</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.screenshots.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-48 object-cover border border-[#1A1A1A]/10"
                  />
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Action Buttons Footer */}
        <div className="pt-6 border-t border-[#1A1A1A]/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#333] transition-colors"
              >
                <span>Visit Live Prototype</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.figmaUrl && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#1A1A1A] border border-[#1A1A1A] font-bold text-xs uppercase tracking-widest hover:bg-[#1A1A1A] hover:text-white transition-colors"
              >
                <Figma className="w-4 h-4" />
                <span>Figma Tokens</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#1A1A1A] border border-[#1A1A1A] font-bold text-xs uppercase tracking-widest hover:bg-[#1A1A1A] hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}
          </div>

          <button
            onClick={() => {
              onClose();
              onContactClick();
            }}
            className="text-xs text-[#1A1A1A] font-bold uppercase tracking-widest hover:text-[#4F46E5] underline underline-offset-4"
          >
            Inquire About Similar Work →
          </button>
        </div>

      </div>
    </div>
  );
};
