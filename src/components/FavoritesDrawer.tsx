import React from 'react';
import { X, Heart, Trash2, Calendar, MapPin, ArrowRight, Eye } from 'lucide-react';
import { Property } from '../types';
import { formatCurrency } from '../utils/formatters';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Property[];
  onRemoveFavorite: (id: string) => void;
  onViewDetails: (property: Property) => void;
  onScheduleTour: (property: Property) => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  favorites,
  onRemoveFavorite,
  onViewDetails,
  onScheduleTour
}) => {
  if (!isOpen) return null;

  const totalValue = favorites.reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-[#121212]/20 shadow-2xl flex flex-col justify-between">
          
          {/* Drawer Header */}
          <div className="bg-[#121212] text-white p-6 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
              <div>
                <h2 className="text-lg font-serif text-white font-medium">
                  Saved Portfolio ({favorites.length})
                </h2>
                <div className="text-[10px] uppercase tracking-widest text-[#D4AF37]">
                  Curated Residences
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 bg-white/10 text-white hover:bg-red-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Favorites List Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-4">
            {favorites.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <Heart className="w-12 h-12 text-[#121212]/20 mx-auto" />
                <h3 className="text-xl font-serif text-[#121212]">
                  No Saved Residences Yet
                </h3>
                <p className="text-xs text-[#121212]/60">
                  Click the heart icon on any property card to save homes to your personal portfolio.
                </p>
              </div>
            ) : (
              favorites.map((prop) => (
                <div
                  key={prop.id}
                  className="bg-[#F9F8F6] p-3 border border-[#121212]/10 flex gap-3 relative group hover:border-[#121212] transition-colors"
                >
                  {/* Thumbnail */}
                  <div className="w-24 h-24 bg-[#121212] shrink-0 overflow-hidden">
                    <img src={prop.images[0]} alt={prop.title} className="w-full h-full object-cover" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-[#D4AF37]">
                          {prop.propertyType}
                        </span>
                        <button
                          onClick={() => onRemoveFavorite(prop.id)}
                          className="text-[#121212]/40 hover:text-red-600 p-1"
                          title="Remove from saved"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <h4
                        onClick={() => {
                          onViewDetails(prop);
                          onClose();
                        }}
                        className="text-xs font-serif font-medium text-[#121212] hover:text-[#D4AF37] cursor-pointer line-clamp-1"
                      >
                        {prop.title}
                      </h4>

                      <div className="text-xs font-semibold text-[#121212] mt-0.5">
                        {formatCurrency(prop.price)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-[#121212]/10 text-[10px]">
                      <button
                        onClick={() => {
                          onViewDetails(prop);
                          onClose();
                        }}
                        className="font-bold uppercase tracking-wider text-[#121212] hover:text-[#D4AF37] flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3" />
                        <span>View</span>
                      </button>

                      <button
                        onClick={() => {
                          onScheduleTour(prop);
                          onClose();
                        }}
                        className="font-bold uppercase tracking-wider text-[#D4AF37] hover:text-[#121212] ml-auto flex items-center gap-1"
                      >
                        <Calendar className="w-3 h-3" />
                        <span>Tour</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Portfolio Value Summary */}
          {favorites.length > 0 && (
            <div className="bg-[#121212] text-white p-6 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60 uppercase font-bold tracking-widest text-[10px]">
                  Total Portfolio Value
                </span>
                <span className="text-xl font-serif text-[#D4AF37] font-semibold">
                  {formatCurrency(totalValue)}
                </span>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3 bg-[#D4AF37] text-[#121212] font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
