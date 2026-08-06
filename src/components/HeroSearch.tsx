import React, { useState } from 'react';
import { Search, MapPin, Home, DollarSign, ArrowRight, ShieldCheck, Award, Sparkles, Building2 } from 'lucide-react';
import { PropertyStatus } from '../types';

interface HeroSearchProps {
  onSearch: (params: {
    status: PropertyStatus;
    location: string;
    propertyType: string;
    budget: string;
  }) => void;
  onOpenListModal: () => void;
}

const CITIES = [
  "San Francisco, CA",
  "New York, NY",
  "Austin, TX",
  "Miami, FL",
  "Los Angeles, CA",
  "Seattle, WA"
];

export const HeroSearch: React.FC<HeroSearchProps> = ({ onSearch, onOpenListModal }) => {
  const [activeTab, setActiveTab] = useState<PropertyStatus>('buy');
  const [locationInput, setLocationInput] = useState('');
  const [propertyTypeInput, setPropertyTypeInput] = useState('all');
  const [budgetInput, setBudgetInput] = useState('all');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleExecuteSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onSearch({
      status: activeTab,
      location: locationInput,
      propertyType: propertyTypeInput,
      budget: budgetInput
    });
  };

  const filteredCities = CITIES.filter(c =>
    c.toLowerCase().includes(locationInput.toLowerCase())
  );

  return (
    <section id="hero-section" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#121212] text-white overflow-hidden">
      
      {/* Background Image Overlay with Dark Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Architecture"
          className="w-full h-full object-cover object-center opacity-35 scale-105 transition-transform duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/70 to-[#121212]/40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Heading Block */}
        <div className="max-w-4xl mx-auto text-center mb-10 lg:mb-14">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest mb-6">
            <Award className="w-3.5 h-3.5" />
            <span>Jordan Hayes Real Estate Group — Premier National Marketplace</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white mb-6 leading-[1.1]">
            Discover Exceptional <br className="hidden sm:inline" />
            <span className="font-serif italic font-normal text-[#D4AF37]">Architectural Residences</span>
          </h1>

          <p className="text-white/80 text-base sm:text-xl font-normal max-w-2xl mx-auto leading-relaxed">
            Curated luxury homes, off-market estates, and prime residential developments across San Francisco, New York, Austin, Miami, and Los Angeles.
          </p>
        </div>

        {/* Search & Filter Bar Container */}
        <div className="max-w-5xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 p-4 sm:p-6 shadow-2xl relative">
          
          {/* Status Tabs: Buy / Rent / Sell */}
          <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-5 flex-wrap gap-3">
            <div className="flex items-center gap-1 bg-black/40 p-1 border border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab('buy')}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                  activeTab === 'buy'
                    ? 'bg-white text-[#121212] shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Buy Properties
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('rent')}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                  activeTab === 'rent'
                    ? 'bg-white text-[#121212] shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Rent Properties
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenListModal}
              className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] hover:text-white flex items-center gap-1.5 transition-colors ml-auto sm:ml-0"
            >
              <span>Are you a Homeowner? List Your Home</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Search Inputs Grid */}
          <form onSubmit={handleExecuteSearch} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            
            {/* Location Input with Suggestions */}
            <div className="md:col-span-4 relative">
              <label className="block text-[10px] uppercase font-bold tracking-widest text-white/70 mb-1.5">
                Location / City
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="e.g. San Francisco, Austin..."
                  value={locationInput}
                  onChange={(e) => {
                    setLocationInput(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  className="w-full bg-[#121212]/90 border border-white/20 text-white pl-10 pr-3 py-3 text-xs font-medium focus:outline-none focus:border-white transition-colors placeholder:text-white/40"
                />
              </div>

              {/* Suggestions Dropdown */}
              {showSuggestions && filteredCities.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-[#121212] border border-white/20 shadow-2xl z-30 max-h-48 overflow-y-auto">
                  {filteredCities.map((city, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onMouseDown={() => {
                        setLocationInput(city);
                        setShowSuggestions(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs text-white/80 hover:bg-white/10 hover:text-white flex items-center gap-2 border-b border-white/5 last:border-0"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{city}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Property Type Dropdown */}
            <div className="md:col-span-3">
              <label className="block text-[10px] uppercase font-bold tracking-widest text-white/70 mb-1.5">
                Property Type
              </label>
              <div className="relative">
                <Home className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={propertyTypeInput}
                  onChange={(e) => setPropertyTypeInput(e.target.value)}
                  className="w-full bg-[#121212]/90 border border-white/20 text-white pl-10 pr-8 py-3 text-xs font-medium focus:outline-none focus:border-white transition-colors appearance-none"
                >
                  <option value="all">All Property Types</option>
                  <option value="Single Family">Single Family</option>
                  <option value="Luxury Condo">Luxury Condo</option>
                  <option value="Modern Villa">Modern Villa</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Townhouse">Townhouse</option>
                  <option value="Waterfront Estate">Waterfront Estate</option>
                </select>
              </div>
            </div>

            {/* Price Budget Dropdown */}
            <div className="md:col-span-3">
              <label className="block text-[10px] uppercase font-bold tracking-widest text-white/70 mb-1.5">
                Budget Range
              </label>
              <div className="relative">
                <DollarSign className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={budgetInput}
                  onChange={(e) => setBudgetInput(e.target.value)}
                  className="w-full bg-[#121212]/90 border border-white/20 text-white pl-10 pr-8 py-3 text-xs font-medium focus:outline-none focus:border-white transition-colors appearance-none"
                >
                  <option value="all">Any Price</option>
                  <option value="under-2m">Under $2,000,000</option>
                  <option value="2m-4m">$2,000,000 – $4,000,000</option>
                  <option value="4m-6m">$4,000,000 – $6,000,000</option>
                  <option value="6m-plus">$6,000,000+</option>
                </select>
              </div>
            </div>

            {/* Search Submit Button */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full py-3 px-4 bg-white hover:bg-[#D4AF37] text-[#121212] hover:text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-lg group"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>

          </form>

        </div>

        {/* Hero Stats Banner */}
        <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center max-w-5xl mx-auto">
          <div>
            <div className="text-2xl sm:text-4xl font-serif font-light text-[#D4AF37] mb-1">
              $450M+
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/60">
              Volume Closed
            </div>
          </div>

          <div>
            <div className="text-2xl sm:text-4xl font-serif font-light text-white mb-1">
              1,240+
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/60">
              Market Listings
            </div>
          </div>

          <div>
            <div className="text-2xl sm:text-4xl font-serif font-light text-[#D4AF37] mb-1">
              99.8%
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/60">
              Client Satisfaction
            </div>
          </div>

          <div>
            <div className="text-2xl sm:text-4xl font-serif font-light text-white mb-1">
              14 Days
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/60">
              Avg Market Days
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
