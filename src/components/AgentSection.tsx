import React from 'react';
import { Award, ShieldCheck, Phone, Mail, CheckCircle2, Sparkles, Building2, Globe2 } from 'lucide-react';
import { PRIMARY_AGENT } from '../data/mockProperties';

interface AgentSectionProps {
  onContactClick: () => void;
}

export const AgentSection: React.FC<AgentSectionProps> = ({ onContactClick }) => {
  return (
    <section id="agent-section" className="py-24 bg-[#121212] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Portrait Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative border-2 border-[#D4AF37] p-3 max-w-md mx-auto">
              <div className="aspect-[3/4] overflow-hidden bg-black relative">
                <img
                  src={PRIMARY_AGENT.image}
                  alt={PRIMARY_AGENT.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white text-[#121212] p-5 shadow-2xl border border-[#D4AF37] max-w-xs">
                <div className="text-2xl font-serif font-bold text-[#121212]">$450M+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#121212]/70">
                  Career Volume Closed
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Services */}
          <div className="lg:col-span-7 space-y-8">
            
            <div>
              <div className="inline-block px-3 py-1 border border-[#D4AF37] text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-4">
                Principal Broker Profile
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight mb-4">
                Jordan Hayes & <span className="font-serif italic font-normal text-[#D4AF37]">Realty Group</span>
              </h2>

              <p className="text-white/80 text-base sm:text-lg leading-relaxed font-normal">
                With over 14 years advising tech founders, venture partners, and architectural enthusiasts, Jordan Hayes delivers discreet representation, data-driven valuation, and access to non-public pocket listings.
              </p>
            </div>

            {/* Core Competencies Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 border border-white/10 space-y-2">
                <div className="w-8 h-8 bg-[#D4AF37] text-[#121212] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-lg text-white font-medium">Off-Market Access</h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  Exclusive private inventory for ultra-high-net-worth clients seeking privacy.
                </p>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 space-y-2">
                <div className="w-8 h-8 bg-[#D4AF37] text-[#121212] flex items-center justify-center font-bold">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-lg text-white font-medium">Architectural Curation</h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  Deep focus on iconic Mid-Century, Brutalist, and Contemporary Masterpieces.
                </p>
              </div>
            </div>

            {/* Credentials Checklist */}
            <div className="space-y-2 pt-2 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>Ranked Top 1% National Luxury Brokerage Specialist</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>142 Verified 5-Star Client Reviews Across SF, NY & Austin</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>In-House Staging & High-Production Architectural Media Team</span>
              </div>
            </div>

            {/* CTA Row */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button
                onClick={onContactClick}
                className="px-6 py-3.5 bg-white text-[#121212] hover:bg-[#D4AF37] hover:text-[#121212] font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Schedule Brokerage Consultation</span>
              </button>

              <a
                href={`tel:${PRIMARY_AGENT.phone}`}
                className="px-6 py-3.5 bg-white/10 border border-white/20 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>Call {PRIMARY_AGENT.phone}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
