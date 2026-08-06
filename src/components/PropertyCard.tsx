import React, { useState } from 'react';
import { Heart, Scale, Bed, Bath, Maximize, MapPin, ChevronLeft, ChevronRight, Calendar, Sparkles, Eye, ArrowUpRight } from 'lucide-react';
import { Property } from '../types';
import { formatCurrency, formatNumber } from '../utils/formatters';

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  isCompared: boolean;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onViewDetails: (property: Property) => void;
  onScheduleTour: (property: Property) => void;
  viewMode?: 'grid' | 'list';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  isFavorite,
  isCompared,
  onToggleFavorite,
  onToggleCompare,
  onViewDetails,
  onScheduleTour,
  viewMode = 'grid'
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const getStatusBadge = () => {
    if (property.status === 'rent') {
      return (
        <span className="px-2.5 py-1 bg-emerald-900 text-emerald-200 text-[10px] font-bold uppercase tracking-widest border border-emerald-700">
          For Rent
        </span>
      );
    }
    if (property.status === 'sold') {
      return (
        <span className="px-2.5 py-1 bg-slate-800 text-slate-300 text-[10px] font-bold uppercase tracking-widest border border-slate-700">
          Recently Sold
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 bg-[#121212] text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest border border-[#D4AF37]">
        For Sale
      </span>
    );
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white border border-[#121212]/10 hover:border-[#121212] transition-all duration-300 group flex flex-col md:flex-row overflow-hidden shadow-sm">
        
        {/* Image Container */}
        <div className="relative md:w-2/5 aspect-[16/10] md:aspect-auto overflow-hidden bg-[#121212]">
          <img
            src={property.images[currentImageIndex] || property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />

          {/* Image Navigation Arrows */}
          {property.images.length > 1 && (
            <div className="absolute inset-0 flex items-center justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={prevImage}
                className="p-1.5 bg-black/60 text-white hover:bg-black transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextImage}
                className="p-1.5 bg-black/60 text-white hover:bg-black transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Badges Overlay */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {getStatusBadge()}
            {property.isNew && (
              <span className="px-2.5 py-1 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest">
                New Listing
              </span>
            )}
          </div>

          {/* Favorite & Compare Buttons */}
          <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
            <button
              onClick={() => onToggleFavorite(property.id)}
              className={`p-2 bg-white/90 backdrop-blur-md transition-colors ${
                isFavorite ? 'text-red-600' : 'text-[#121212] hover:text-red-600'
              }`}
              title={isFavorite ? "Remove from Favorites" : "Save to Favorites"}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-600' : ''}`} />
            </button>
            <button
              onClick={() => onToggleCompare(property.id)}
              className={`p-2 transition-colors ${
                isCompared ? 'bg-[#D4AF37] text-white' : 'bg-white/90 text-[#121212] hover:bg-[#D4AF37] hover:text-white'
              }`}
              title="Compare Property"
            >
              <Scale className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Container */}
        <div className="p-6 md:w-3/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                {property.propertyType}
              </span>
              <span className="text-2xl font-serif font-semibold text-[#121212]">
                {formatCurrency(property.price)}
                {property.pricePeriod && <span className="text-xs font-sans text-[#121212]/60">{property.pricePeriod}</span>}
              </span>
            </div>

            <h3
              onClick={() => onViewDetails(property)}
              className="text-xl font-serif text-[#121212] hover:text-[#D4AF37] cursor-pointer transition-colors mb-2 font-medium"
            >
              {property.title}
            </h3>

            <div className="flex items-center gap-1.5 text-xs text-[#121212]/60 mb-4">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>{property.address}, {property.city}, {property.state} {property.zipCode}</span>
            </div>

            <p className="text-xs text-[#121212]/70 line-clamp-2 leading-relaxed mb-4">
              {property.description}
            </p>

            {/* Specs Row */}
            <div className="grid grid-cols-4 gap-2 py-3 border-y border-[#121212]/10 text-xs text-[#121212]/80">
              <div className="flex items-center gap-1.5">
                <Bed className="w-4 h-4 text-[#D4AF37]" />
                <span><strong>{property.beds}</strong> Beds</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-[#D4AF37]" />
                <span><strong>{property.baths}</strong> Baths</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Maximize className="w-4 h-4 text-[#D4AF37]" />
                <span><strong>{formatNumber(property.sqft)}</strong> sqft</span>
              </div>
              <div className="text-right text-[11px] text-[#121212]/60">
                ${property.pricePerSqft}/sqft
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between pt-4 mt-2">
            <button
              onClick={() => onViewDetails(property)}
              className="text-xs font-bold uppercase tracking-widest text-[#121212] hover:text-[#D4AF37] flex items-center gap-1 transition-colors"
            >
              <span>Explore Details</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onScheduleTour(property)}
              className="px-4 py-2 bg-[#121212] hover:bg-[#D4AF37] text-white hover:text-[#121212] font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Request Tour</span>
            </button>
          </div>

        </div>

      </div>
    );
  }

  // Grid View Layout
  return (
    <div className="bg-white border border-[#121212]/10 hover:border-[#121212] transition-all duration-300 group flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl">
      
      <div>
        {/* Image Frame */}
        <div className="relative aspect-[16/11] overflow-hidden bg-[#121212]">
          <img
            src={property.images[currentImageIndex] || property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />

          {/* Image Navigation Arrows */}
          {property.images.length > 1 && (
            <div className="absolute inset-0 flex items-center justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={prevImage}
                className="p-1.5 bg-black/60 text-white hover:bg-black transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextImage}
                className="p-1.5 bg-black/60 text-white hover:bg-black transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Status Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {getStatusBadge()}
            {property.isNew && (
              <span className="px-2 py-0.5 bg-red-600 text-white text-[9px] font-bold uppercase tracking-widest">
                New
              </span>
            )}
          </div>

          {/* Quick Action Overlay Buttons */}
          <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(property.id);
              }}
              className={`p-2 bg-white/90 backdrop-blur-md transition-colors ${
                isFavorite ? 'text-red-600' : 'text-[#121212] hover:text-red-600'
              }`}
              title={isFavorite ? "Remove Favorite" : "Save Favorite"}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-600' : ''}`} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompare(property.id);
              }}
              className={`p-2 transition-colors ${
                isCompared ? 'bg-[#D4AF37] text-white' : 'bg-white/90 text-[#121212] hover:bg-[#D4AF37] hover:text-white'
              }`}
              title="Compare Property"
            >
              <Scale className="w-4 h-4" />
            </button>
          </div>

          {/* Image indicator dots */}
          {property.images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10">
              {property.images.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    idx === currentImageIndex ? 'bg-white w-3' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
              {property.propertyType}
            </span>
            <span className="text-[10px] font-mono text-[#121212]/50">
              Built {property.yearBuilt}
            </span>
          </div>

          <h3
            onClick={() => onViewDetails(property)}
            className="text-lg font-serif text-[#121212] hover:text-[#D4AF37] cursor-pointer transition-colors mb-1 font-medium line-clamp-1"
          >
            {property.title}
          </h3>

          <div className="flex items-center gap-1 text-xs text-[#121212]/60 mb-3 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <span className="truncate">{property.address}, {property.city}</span>
          </div>

          {/* Specs Bar */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#121212]/10 text-xs text-[#121212]/80 mb-4">
            <div className="flex items-center gap-1">
              <Bed className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span><strong>{property.beds}</strong> Beds</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span><strong>{property.baths}</strong> Baths</span>
            </div>
            <div className="flex items-center gap-1 justify-end">
              <Maximize className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span><strong>{formatNumber(property.sqft)}</strong> sqft</span>
            </div>
          </div>

          {/* Price Header */}
          <div className="flex items-baseline justify-between mb-2">
            <div>
              <span className="text-xl font-serif font-semibold text-[#121212]">
                {formatCurrency(property.price)}
              </span>
              {property.pricePeriod && (
                <span className="text-xs text-[#121212]/60 font-sans ml-1">{property.pricePeriod}</span>
              )}
            </div>
            <span className="text-[10px] text-[#121212]/50 font-mono">
              ${property.pricePerSqft}/sqft
            </span>
          </div>
        </div>

      </div>

      {/* Card Footer Actions */}
      <div className="p-5 pt-0 flex items-center gap-2">
        <button
          onClick={() => onViewDetails(property)}
          className="flex-1 py-2.5 bg-[#F9F8F6] hover:bg-[#121212] text-[#121212] hover:text-white font-bold text-[11px] uppercase tracking-widest transition-colors flex items-center justify-center gap-1 border border-[#121212]/10"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Details</span>
        </button>

        <button
          onClick={() => onScheduleTour(property)}
          className="flex-1 py-2.5 bg-[#121212] hover:bg-[#D4AF37] text-white hover:text-[#121212] font-bold text-[11px] uppercase tracking-widest transition-colors flex items-center justify-center gap-1"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Tour</span>
        </button>
      </div>

    </div>
  );
};
