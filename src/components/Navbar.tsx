import React, { useState, useEffect } from 'react';
import { Building2, Heart, Scale, PlusCircle, Menu, X, Phone, User, Search, MapPin } from 'lucide-react';
import { PRIMARY_AGENT } from '../data/mockProperties';

interface NavbarProps {
  favoritesCount: number;
  compareCount: number;
  onOpenFavorites: () => void;
  onOpenCompare: () => void;
  onOpenListModal: () => void;
  onNavigateToSection: (sectionId: string) => void;
  activeStatusFilter: 'all' | 'buy' | 'rent' | 'sold';
  onSelectStatusFilter: (status: 'all' | 'buy' | 'rent' | 'sold') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  favoritesCount,
  compareCount,
  onOpenFavorites,
  onOpenCompare,
  onOpenListModal,
  onNavigateToSection,
  activeStatusFilter,
  onSelectStatusFilter
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateToSection(id);
  };

  const handleStatusTabClick = (status: 'buy' | 'rent' | 'sold') => {
    onSelectStatusFilter(status);
    onNavigateToSection('properties-section');
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#121212]/95 backdrop-blur-md border-b border-white/10 py-3 shadow-xl'
          : 'bg-gradient-to-b from-[#121212]/90 via-[#121212]/60 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => handleNavClick('hero-section')}
            className="flex items-center gap-3 group text-left outline-none"
          >
            <div className="w-10 h-10 bg-white text-[#121212] flex items-center justify-center font-bold font-serif text-lg tracking-wider group-hover:bg-[#D4AF37] group-hover:text-white transition-colors shadow-md">
              JH
            </div>
            <div>
              <div className="text-lg sm:text-xl font-serif tracking-widest text-white uppercase font-medium leading-none">
                HAYES <span className="font-sans font-light text-xs text-[#D4AF37] tracking-widest block sm:inline">REALTY</span>
              </div>
              <div className="text-[9px] uppercase tracking-widest text-white/50 font-sans mt-0.5">
                Jordan Hayes Luxury Group
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => handleNavClick('properties-section')}
              className="text-xs uppercase tracking-widest font-semibold text-white/80 hover:text-[#D4AF37] transition-colors"
            >
              Browse Listings
            </button>
            
            {/* Quick Status Filters */}
            <div className="flex items-center bg-white/5 p-1 border border-white/10 rounded-none">
              <button
                onClick={() => handleStatusTabClick('buy')}
                className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider transition-all ${
                  activeStatusFilter === 'buy'
                    ? 'bg-white text-[#121212]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => handleStatusTabClick('rent')}
                className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider transition-all ${
                  activeStatusFilter === 'rent'
                    ? 'bg-white text-[#121212]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Rent
              </button>
            </div>

            <button
              onClick={() => handleNavClick('neighborhoods-section')}
              className="text-xs uppercase tracking-widest font-semibold text-white/80 hover:text-[#D4AF37] transition-colors"
            >
              Neighborhoods
            </button>

            <button
              onClick={() => handleNavClick('agent-section')}
              className="text-xs uppercase tracking-widest font-semibold text-white/80 hover:text-[#D4AF37] transition-colors"
            >
              About Jordan
            </button>

            <button
              onClick={() => handleNavClick('contact-section')}
              className="text-xs uppercase tracking-widest font-semibold text-white/80 hover:text-[#D4AF37] transition-colors"
            >
              Contact
            </button>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* Favorites Icon */}
            <button
              onClick={onOpenFavorites}
              className="relative p-2.5 bg-white/5 hover:bg-white/10 border border-white/15 text-white transition-all group"
              title="Saved Properties"
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-red-500 text-red-500' : 'text-white group-hover:text-[#D4AF37]'}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Compare Icon */}
            {compareCount > 0 && (
              <button
                onClick={onOpenCompare}
                className="relative p-2.5 bg-[#D4AF37] text-[#121212] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 hover:bg-[#c29f2e] transition-all shadow-md"
                title="Compare Properties"
              >
                <Scale className="w-4 h-4" />
                <span className="hidden md:inline">Compare</span>
                <span className="w-5 h-5 bg-[#121212] text-white text-[10px] font-bold rounded-full flex items-center justify-center ml-1">
                  {compareCount}
                </span>
              </button>
            )}

            {/* List Property CTA */}
            <button
              onClick={onOpenListModal}
              className="px-4 py-2.5 bg-white hover:bg-[#EFECE6] text-[#121212] font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-sm"
            >
              <PlusCircle className="w-4 h-4 text-[#D4AF37]" />
              <span>List Property</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              onClick={onOpenFavorites}
              className="relative p-2 bg-white/5 border border-white/15 text-white"
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-red-500 text-red-500' : 'text-white'}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-white/10 text-white border border-white/20 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#121212] border-b border-white/15 px-6 py-6 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-4">
            
            <button
              onClick={() => handleNavClick('properties-section')}
              className="text-left text-sm uppercase tracking-widest text-white/90 font-semibold py-2 border-b border-white/10 flex items-center justify-between"
            >
              <span>Browse All Properties</span>
              <Search className="w-4 h-4 text-[#D4AF37]" />
            </button>

            <div className="grid grid-cols-2 gap-2 py-2">
              <button
                onClick={() => handleStatusTabClick('buy')}
                className="py-2 bg-white/5 border border-white/15 text-white text-xs font-bold uppercase tracking-wider text-center"
              >
                For Sale
              </button>
              <button
                onClick={() => handleStatusTabClick('rent')}
                className="py-2 bg-white/5 border border-white/15 text-white text-xs font-bold uppercase tracking-wider text-center"
              >
                For Rent
              </button>
            </div>

            <button
              onClick={() => handleNavClick('neighborhoods-section')}
              className="text-left text-sm uppercase tracking-widest text-white/90 font-semibold py-2 border-b border-white/10 flex items-center justify-between"
            >
              <span>Neighborhoods</span>
              <MapPin className="w-4 h-4 text-white/50" />
            </button>

            <button
              onClick={() => handleNavClick('agent-section')}
              className="text-left text-sm uppercase tracking-widest text-white/90 font-semibold py-2 border-b border-white/10 flex items-center justify-between"
            >
              <span>About Jordan Hayes</span>
              <User className="w-4 h-4 text-white/50" />
            </button>

            <button
              onClick={() => handleNavClick('contact-section')}
              className="text-left text-sm uppercase tracking-widest text-white/90 font-semibold py-2 border-b border-white/10 flex items-center justify-between"
            >
              <span>Contact Brokerage</span>
              <Phone className="w-4 h-4 text-white/50" />
            </button>

            <div className="pt-4 space-y-3">
              {compareCount > 0 && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCompare();
                  }}
                  className="w-full py-3 bg-[#D4AF37] text-[#121212] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Scale className="w-4 h-4" />
                  <span>Compare Selected ({compareCount})</span>
                </button>
              )}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenListModal();
                }}
                className="w-full py-3 bg-white text-[#121212] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4 text-[#D4AF37]" />
                <span>List Property For Sale / Rent</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </header>
  );
};
