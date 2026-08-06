import React from 'react';
import { Star, Quote, Award } from 'lucide-react';
import { MOCK_REVIEWS } from '../data/mockProperties';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#F9F8F6] border-b border-[#121212]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="max-w-3xl mb-16">
          <div className="inline-block px-3 py-1 border border-[#121212] text-[10px] font-bold uppercase tracking-widest text-[#121212] mb-4">
            Client Endorsements
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-[#121212] tracking-tight mb-4">
            Stories Of <span className="font-serif italic font-normal text-[#D4AF37]">Excellence</span>
          </h2>
          <p className="text-[#121212]/70 text-base font-normal leading-relaxed">
            Read first-hand accounts from homeowners, investors, and buyers represented by Jordan Hayes.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white border border-[#121212]/10 p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-[#D4AF37]/20 absolute top-6 right-6" />

              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-[#121212]/80 font-serif italic leading-relaxed mb-6 relative z-10">
                  "{rev.content}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#121212]/10 flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  className="w-10 h-10 object-cover border border-[#D4AF37]"
                />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-[#121212]">
                    {rev.author}
                  </h4>
                  <div className="text-[10px] uppercase tracking-widest text-[#121212]/50 font-sans">
                    {rev.role} • {rev.location}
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
