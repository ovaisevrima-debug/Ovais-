import React, { useState } from 'react';
import { Search, LayoutGrid, List, SlidersHorizontal, RotateCcw, Check, Sparkles, Filter } from 'lucide-react';
import { FilterState, PropertyStatus } from '../types';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (updated: Partial<FilterState>) => void;
  onResetFilters: () => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  resultsCount: number;
}

const AMENITY_OPTIONS = [
  "Infinity Pool",
  "Smart Home Automation",
  "Wine Cellar",
  "Golden Gate Views",
  "Ev Charging",
  "Private Elevator",
  "Solar & Tesla Powerwall",
  "Private Dock & Boat Lift"
];

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  viewMode,
  onViewModeChange,
  resultsCount
}) => {
  const [expandAdvanced, setExpandAdvanced] = useState(false);

  const isFiltered =
    filters.status !== 'all' ||
    filters.location !== '' ||
    filters.propertyType !== 'all' ||
    filters.beds !== 'any' ||
    filters.baths !== 'any' ||
    filters.amenities.length > 0 ||
    filters.searchQuery !== '';

  const toggleAmenity = (amenity: string) => {
    const current = filters.amenities;
    const exists = current.includes(amenity);
    if (exists) {
      onFilterChange({ amenities: current.filter(a => a !== amenity) });
    } else {
      onFilterChange({ amenities: [...current, amenity] });
    }
  };

  return (
    <div className="bg-white border-b border-[#121212]/10 py-6 mb-10 shadow-sm sticky top-[65px] z-30 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Control Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Status Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#121212]/50 mr-2 shrink-0">
              Status:
            </span>
            {[
              { label: 'All Listings', value: 'all' },
              { label: 'For Sale', value: 'buy' },
              { label: 'For Rent', value: 'rent' },
              { label: 'Recently Sold', value: 'sold' }
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => onFilterChange({ status: tab.value as any })}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap border ${
                  filters.status === tab.value
                    ? 'bg-[#121212] text-white border-[#121212]'
                    : 'bg-[#F9F8F6] text-[#121212]/70 border-[#121212]/10 hover:border-[#121212]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quick Search & Sort Controls */}
          <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
            
            {/* Search keyword input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#121212]/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search title, city, address..."
                value={filters.searchQuery}
                onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
                className="w-full bg-[#F9F8F6] border border-[#121212]/15 text-[#121212] pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#121212]"
              />
            </div>

            {/* Sort Selector */}
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
              className="bg-[#F9F8F6] border border-[#121212]/15 text-[#121212] px-3 py-1.5 text-xs font-semibold focus:outline-none focus:border-[#121212]"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest First</option>
              <option value="sqft-desc">Largest Sqft</option>
            </select>

            {/* Advanced Filters Toggle */}
            <button
              onClick={() => setExpandAdvanced(!expandAdvanced)}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border transition-all ${
                expandAdvanced || filters.amenities.length > 0 || filters.beds !== 'any'
                  ? 'bg-[#D4AF37] text-white border-[#D4AF37]'
                  : 'bg-[#F9F8F6] text-[#121212] border-[#121212]/15 hover:border-[#121212]'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters</span>
              {(filters.amenities.length > 0 || filters.beds !== 'any' || filters.baths !== 'any') && (
                <span className="w-4 h-4 bg-[#121212] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  !
                </span>
              )}
            </button>

            {/* View Mode Switcher */}
            <div className="flex items-center border border-[#121212]/15 bg-[#F9F8F6] p-0.5">
              <button
                onClick={() => onViewModeChange('grid')}
                className={`p-1.5 transition-colors ${
                  viewMode === 'grid' ? 'bg-[#121212] text-white' : 'text-[#121212]/60 hover:text-[#121212]'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onViewModeChange('list')}
                className={`p-1.5 transition-colors ${
                  viewMode === 'list' ? 'bg-[#121212] text-white' : 'text-[#121212]/60 hover:text-[#121212]'
                }`}
                title="List View"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

        {/* Expandable Advanced Filter Panel */}
        {expandAdvanced && (
          <div className="mt-4 pt-4 border-t border-[#121212]/10 grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-200">
            
            {/* Bed & Bath selectors */}
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-[#121212]/60 mb-1.5">
                  Minimum Bedrooms
                </label>
                <div className="flex gap-1">
                  {['any', 1, 2, 3, 4, 5].map((b) => (
                    <button
                      key={String(b)}
                      onClick={() => onFilterChange({ beds: b as any })}
                      className={`flex-1 py-1 text-xs font-bold transition-all border ${
                        filters.beds === b
                          ? 'bg-[#121212] text-white border-[#121212]'
                          : 'bg-[#F9F8F6] text-[#121212]/70 border-[#121212]/10 hover:border-[#121212]'
                      }`}
                    >
                      {b === 'any' ? 'Any' : `${b}+`}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-[#121212]/60 mb-1.5">
                  Minimum Bathrooms
                </label>
                <div className="flex gap-1">
                  {['any', 1, 2, 3, 4].map((ba) => (
                    <button
                      key={String(ba)}
                      onClick={() => onFilterChange({ baths: ba as any })}
                      className={`flex-1 py-1 text-xs font-bold transition-all border ${
                        filters.baths === ba
                          ? 'bg-[#121212] text-white border-[#121212]'
                          : 'bg-[#F9F8F6] text-[#121212]/70 border-[#121212]/10 hover:border-[#121212]'
                      }`}
                    >
                      {ba === 'any' ? 'Any' : `${ba}+`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Property Type Selector */}
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-widest text-[#121212]/60 mb-1.5">
                Property Architecture
              </label>
              <select
                value={filters.propertyType}
                onChange={(e) => onFilterChange({ propertyType: e.target.value })}
                className="w-full bg-[#F9F8F6] border border-[#121212]/15 text-[#121212] px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
              >
                <option value="all">All Architecture Types</option>
                <option value="Single Family">Single Family</option>
                <option value="Luxury Condo">Luxury Condo</option>
                <option value="Modern Villa">Modern Villa</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Waterfront Estate">Waterfront Estate</option>
              </select>
            </div>

            {/* Amenities Checkboxes */}
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-widest text-[#121212]/60 mb-1.5">
                Luxury Amenities
              </label>
              <div className="flex flex-wrap gap-1.5">
                {AMENITY_OPTIONS.map((am) => {
                  const selected = filters.amenities.includes(am);
                  return (
                    <button
                      key={am}
                      type="button"
                      onClick={() => toggleAmenity(am)}
                      className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-all border flex items-center gap-1 ${
                        selected
                          ? 'bg-[#121212] text-white border-[#121212]'
                          : 'bg-[#F9F8F6] text-[#121212]/70 border-[#121212]/15 hover:border-[#121212]'
                      }`}
                    >
                      {selected && <Check className="w-3 h-3 text-[#D4AF37]" />}
                      <span>{am}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* Results Info & Reset Bar */}
        <div className="mt-3 flex items-center justify-between text-xs text-[#121212]/60 font-medium">
          <div>
            Showing <strong className="text-[#121212] font-bold">{resultsCount}</strong> matching luxury properties
          </div>

          {isFiltered && (
            <button
              onClick={onResetFilters}
              className="text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-700 flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
