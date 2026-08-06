import React from 'react';
import { MapPin, ArrowRight, Building2, Sparkles } from 'lucide-react';
import { MOCK_NEIGHBORHOODS } from '../data/mockProperties';

interface NeighborhoodsSectionProps {
  onSelectCity: (city: string) => void;
}

export const NeighborhoodsSection: React.FC<NeighborhoodsSectionProps> = ({ onSelectCity }) => {
  return (
    <section id="neighborhoods-section" className="py-24 bg-[#F9F8F6] border-b border-[#121212]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-16">
          <div className="inline-block px-3 py-1 border border-[#121212] text-[10px] font-bold uppercase tracking-widest text-[#121212] mb-4">
            Prime Markets & City Guides
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-[#121212] tracking-tight mb-4">
            Explore Premier <span className="font-serif italic font-normal text-[#D4AF37]">Luxury Destinations</span>
          </h2>
          <p className="text-[#121212]/70 text-base font-normal leading-relaxed">
            In-depth architectural analysis and market intelligence for the most coveted residential neighborhoods across North America.
          </p>
        </div>

        {/* Neighborhood Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_NEIGHBORHOODS.map((neigh) => (
            <div
              key={neigh.id}
              onClick={() => onSelectCity(neigh.city.split(',')[0])}
              className="group relative bg-[#121212] border border-[#121212]/10 overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
            >
              {/* Image Frame */}
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src={neigh.image}
                  alt={neigh.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-75 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between text-white z-10">
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-1 bg-white/20 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-white border border-white/20">
                    {neigh.propertyCount} Active Residences
                  </span>
                </div>

                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1">
                    {neigh.city}
                  </div>
                  <h3 className="text-2xl font-serif text-white mb-2 font-medium group-hover:text-[#D4AF37] transition-colors">
                    {neigh.name}
                  </h3>
                  <p className="text-xs text-white/70 line-clamp-2 mb-4 font-normal">
                    {neigh.tagline}
                  </p>

                  <div className="pt-3 border-t border-white/20 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-white/50 block">Avg Residence Price</span>
                      <span className="text-sm font-serif font-semibold text-[#D4AF37]">{neigh.avgPrice}</span>
                    </div>

                    <div className="w-8 h-8 bg-white/10 group-hover:bg-[#D4AF37] group-hover:text-[#121212] text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
