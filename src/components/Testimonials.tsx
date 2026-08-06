import React from 'react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 relative bg-[#F9F8F6] border-b border-[#1A1A1A]/10">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 border border-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] mb-3">
            Endorsements
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-[#1A1A1A] tracking-tight mb-4">
            What Leaders <span className="font-serif italic font-normal">Say</span>
          </h2>
          <p className="text-[#1A1A1A]/70 text-sm sm:text-base font-normal">
            Direct feedback from product executives, founders, and engineering partners.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="editorial-card bg-white p-8 border border-[#1A1A1A]/10 relative flex flex-col justify-between hover:border-[#1A1A1A] transition-all"
            >
              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-[#1A1A1A] mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#1A1A1A] text-[#1A1A1A]" />
                  ))}
                </div>

                <Quote className="w-6 h-6 text-[#1A1A1A]/30 mb-3" />

                <p className="font-serif italic text-[#1A1A1A] text-base sm:text-lg leading-relaxed mb-8">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-4 pt-4 border-t border-[#1A1A1A]/10">
                <img
                  src={t.avatar}
                  alt={t.author}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-[#1A1A1A]/20 grayscale"
                />
                <div>
                  <h4 className="font-bold text-[#1A1A1A] text-xs uppercase tracking-wider">{t.author}</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60">{t.role}</p>
                  <p className="text-[10px] text-[#1A1A1A]/40 font-bold uppercase tracking-widest">{t.company}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
