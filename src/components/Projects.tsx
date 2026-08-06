import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Eye, Filter } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'system', label: 'Design Systems' },
    { id: 'ai', label: 'AI & Machine Learning' },
    { id: 'web', label: 'Web Apps & SaaS' },
    { id: 'mobile', label: 'Mobile Apps' },
  ];

  const filteredProjects = activeTab === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="py-24 relative bg-[#F9F8F6] border-b border-[#1A1A1A]/10">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#1A1A1A]/10 pb-8">
          <div>
            <div className="inline-block px-3 py-1 border border-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] mb-3">
              Portfolio
            </div>
            <h2 className="text-3xl sm:text-5xl font-light text-[#1A1A1A] tracking-tight">
              Selected <span className="font-serif italic font-normal">Case Studies</span>
            </h2>
          </div>
          <p className="text-[#1A1A1A]/70 text-sm sm:text-base max-w-md font-normal leading-relaxed">
            A curated collection of design systems, web platforms, and AI applications engineered for impact.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          <Filter className="w-4 h-4 text-[#1A1A1A]/40 shrink-0 ml-1 mr-2" />
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap shrink-0 border ${
                  isActive
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                    : 'bg-white text-[#1A1A1A]/70 border-[#1A1A1A]/20 hover:border-[#1A1A1A] hover:text-[#1A1A1A]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group editorial-card bg-white border border-[#1A1A1A]/10 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#1A1A1A]"
            >
              <div>
                {/* Thumbnail Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EFECE6]">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-105 group-hover:grayscale-0"
                  />

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md border border-[#1A1A1A]/20 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]">
                    {project.categoryLabel}
                  </div>

                  {/* Metrics Badge */}
                  {project.metrics && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-[#1A1A1A] text-white text-[10px] font-bold uppercase tracking-widest">
                      <span>{project.metrics}</span>
                    </div>
                  )}

                  {/* Quick Action Overlay on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-[#1A1A1A]/60 backdrop-blur-xs p-4">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#1A1A1A] font-bold text-xs uppercase tracking-widest transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                    >
                      <Eye className="w-4 h-4 text-[#1A1A1A]" />
                      <span>Read Case Study</span>
                    </button>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 mb-2">
                    <span>{project.client}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="text-2xl font-serif text-[#1A1A1A] group-hover:text-[#4F46E5] transition-colors mb-2">
                    {project.title}
                  </h3>

                  <p className="text-[#1A1A1A]/70 text-xs sm:text-sm font-normal line-clamp-2 leading-relaxed mb-4">
                    {project.tagline}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-[#F9F8F6] border border-[#1A1A1A]/10 text-[#1A1A1A]/70 text-[10px] font-bold uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 py-1 bg-[#F9F8F6] border border-[#1A1A1A]/10 text-[#1A1A1A]/50 text-[10px] font-bold">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 pb-6 pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                <button
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-[#1A1A1A] hover:text-[#4F46E5] transition-colors"
                >
                  <span>Explore Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors"
                    title="Live Preview"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
