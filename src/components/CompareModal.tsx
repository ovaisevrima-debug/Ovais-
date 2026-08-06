import React from 'react';
import { X, Scale, Trash2, Check, Bed, Bath, Maximize, ExternalLink } from 'lucide-react';
import { Property } from '../types';
import { formatCurrency, formatNumber } from '../utils/formatters';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProperties: Property[];
  onRemoveFromCompare: (id: string) => void;
  onClearAll: () => void;
  onViewDetails: (property: Property) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  onClose,
  comparedProperties,
  onRemoveFromCompare,
  onClearAll,
  onViewDetails
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      
      <div className="bg-white w-full max-w-5xl border border-[#121212]/20 shadow-2xl relative flex flex-col">
        
        {/* Header */}
        <div className="bg-[#121212] text-white px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="text-xl font-serif text-white font-medium">
              Property Architectural Comparison ({comparedProperties.length} Selected)
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {comparedProperties.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs font-bold uppercase tracking-widest text-red-400 hover:text-white flex items-center gap-1 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 bg-white/10 text-white hover:bg-red-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Table Body */}
        <div className="p-6 overflow-x-auto">
          {comparedProperties.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Scale className="w-12 h-12 text-[#121212]/30 mx-auto" />
              <h3 className="text-xl font-serif text-[#121212]">
                No Properties Selected For Comparison
              </h3>
              <p className="text-xs text-[#121212]/60">
                Click the comparison icon on any property card to compare features side-by-side.
              </p>
            </div>
          ) : (
            <div className="min-w-[600px]">
              
              {/* Properties Card Row */}
              <div className="grid grid-cols-4 gap-4 pb-6 border-b border-[#121212]/10 items-end">
                <div className="font-bold uppercase tracking-widest text-[10px] text-[#121212]/50">
                  Residences
                </div>

                {comparedProperties.map((prop) => (
                  <div key={prop.id} className="relative bg-[#F9F8F6] p-3 border border-[#121212]/10 group">
                    <button
                      onClick={() => onRemoveFromCompare(prop.id)}
                      className="absolute top-2 right-2 p-1 bg-black/60 text-white hover:bg-red-600 transition-colors"
                      title="Remove"
                    >
                      <X className="w-3 h-3" />
                    </button>

                    <div className="aspect-video overflow-hidden mb-2">
                      <img src={prop.images[0]} alt={prop.title} className="w-full h-full object-cover" />
                    </div>

                    <div className="text-xs font-serif font-medium text-[#121212] truncate mb-1">
                      {prop.title}
                    </div>

                    <div className="text-sm font-semibold text-[#D4AF37] mb-2">
                      {formatCurrency(prop.price)}
                    </div>

                    <button
                      onClick={() => onViewDetails(prop)}
                      className="w-full py-1.5 bg-[#121212] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#121212] transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>

              {/* Comparison Spec Rows */}
              <div className="divide-y divide-[#121212]/10 text-xs">
                
                <div className="grid grid-cols-4 gap-4 py-3">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#121212]/60">City / Location</span>
                  {comparedProperties.map((p) => (
                    <span key={p.id} className="font-medium text-[#121212]">{p.city}, {p.state}</span>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-4 py-3">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#121212]/60">Architecture Type</span>
                  {comparedProperties.map((p) => (
                    <span key={p.id} className="font-medium text-[#121212]">{p.propertyType}</span>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-4 py-3">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#121212]/60">Bedrooms</span>
                  {comparedProperties.map((p) => (
                    <span key={p.id} className="font-semibold text-[#121212]">{p.beds} Beds</span>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-4 py-3">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#121212]/60">Bathrooms</span>
                  {comparedProperties.map((p) => (
                    <span key={p.id} className="font-semibold text-[#121212]">{p.baths} Baths</span>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-4 py-3">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#121212]/60">Living Space</span>
                  {comparedProperties.map((p) => (
                    <span key={p.id} className="font-semibold text-[#121212]">{formatNumber(p.sqft)} sqft</span>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-4 py-3">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#121212]/60">Price / Sqft</span>
                  {comparedProperties.map((p) => (
                    <span key={p.id} className="font-mono text-[#121212]">${p.pricePerSqft}</span>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-4 py-3">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#121212]/60">Year Built</span>
                  {comparedProperties.map((p) => (
                    <span key={p.id} className="font-medium text-[#121212]">{p.yearBuilt}</span>
                  ))}
                </div>

              </div>

            </div>
          )}
        </div>

      </div>

    </div>
  );
};
