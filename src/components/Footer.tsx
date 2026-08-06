import React from 'react';
import { ArrowUp, Building2, Shield, Heart } from 'lucide-react';

interface FooterProps {
  onNavigateToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToSection }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] text-white/70 py-16 border-t border-white/10 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white text-[#121212] flex items-center justify-center font-bold font-serif text-sm">
                JH
              </div>
              <div className="text-base font-serif text-white tracking-widest uppercase">
                HAYES <span className="text-[#D4AF37] font-sans text-xs">REALTY</span>
              </div>
            </div>

            <p className="text-white/60 leading-relaxed font-normal max-w-sm">
              Jordan Hayes Real Estate Group is a premier national luxury marketplace representing landmark residential properties, architectural gems, and private off-market listings.
            </p>

            <div className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">
              Equal Housing Opportunity Brokerage
            </div>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Marketplace Navigation
            </h4>
            <ul className="space-y-2 text-white/70 font-medium">
              <li>
                <button onClick={() => onNavigateToSection('properties-section')} className="hover:text-[#D4AF37] transition-colors">
                  All Active Listings
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('neighborhoods-section')} className="hover:text-[#D4AF37] transition-colors">
                  Prime Neighborhood Guides
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('agent-section')} className="hover:text-[#D4AF37] transition-colors">
                  About Jordan Hayes
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('contact-section')} className="hover:text-[#D4AF37] transition-colors">
                  Confidential Advisory
                </button>
              </li>
            </ul>
          </div>

          {/* Markets */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Featured Markets
            </h4>
            <ul className="space-y-2 text-white/70">
              <li>Pacific Heights & Presidio, SF</li>
              <li>Tribeca & SoHo, New York</li>
              <li>Lake Austin & Westlake, Austin</li>
              <li>Biscayne Bay & Star Island, Miami</li>
              <li>Bel Air & Venice Canals, LA</li>
            </ul>
          </div>

          {/* Scroll to Top */}
          <div className="md:col-span-2 flex items-start justify-end">
            <button
              onClick={scrollToTop}
              className="p-3 bg-white/10 hover:bg-[#D4AF37] hover:text-[#121212] text-white transition-colors border border-white/20 flex items-center gap-2"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Top</span>
            </button>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/40 gap-4">
          <div>
            © {new Date().getFullYear()} Jordan Hayes Real Estate Group. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">MLS Compliance</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
