import React, { useState, useMemo, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSearch } from './components/HeroSearch';
import { FilterBar } from './components/FilterBar';
import { PropertyCard } from './components/PropertyCard';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { ListPropertyModal } from './components/ListPropertyModal';
import { CompareModal } from './components/CompareModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { NeighborhoodsSection } from './components/NeighborhoodsSection';
import { AgentSection } from './components/AgentSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ToastNotification } from './components/ToastNotification';

import { MOCK_PROPERTIES } from './data/mockProperties';
import { FilterState, Property, PropertyStatus, TourRequest } from './types';

const INITIAL_FILTERS: FilterState = {
  status: 'all',
  location: '',
  propertyType: 'all',
  minPrice: 0,
  maxPrice: 20000000,
  beds: 'any',
  baths: 'any',
  amenities: [],
  sortBy: 'featured',
  searchQuery: ''
};

export const App: React.FC = () => {
  // Live properties list
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);

  // Filters State
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Favorites & Compare State
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('jh_saved_favorites');
    return saved ? JSON.parse(saved) : ['prop-101'];
  });

  const [comparedIds, setComparedIds] = useState<string[]>([]);

  // Modals & Drawers State
  const [selectedPropertyDetail, setSelectedPropertyDetail] = useState<Property | null>(null);
  const [detailModalTab, setDetailModalTab] = useState<'overview' | 'calculator' | 'tour'>('overview');
  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isFavoritesDrawerOpen, setIsFavoritesDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist favorites
  useEffect(() => {
    localStorage.setItem('jh_saved_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Toggle Favorite
  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast("Property removed from saved portfolio.");
        return prev.filter(f => f !== id);
      } else {
        showToast("Property saved to your portfolio!");
        return [...prev, id];
      }
    });
  };

  // Toggle Compare
  const handleToggleCompare = (id: string) => {
    setComparedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter(c => c !== id);
      }
      if (prev.length >= 3) {
        showToast("Maximum 3 properties can be compared simultaneously.");
        return prev;
      }
      showToast("Added to property comparison.");
      return [...prev, id];
    });
  };

  // Add newly listed property from Seller Modal
  const handleAddProperty = (newProp: Property) => {
    setProperties(prev => [newProp, ...prev]);
    showToast(`Property "${newProp.title}" published to live marketplace!`);
  };

  // Filter Update Handler
  const handleFilterChange = (updated: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...updated }));
  };

  // Reset Filters
  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  // Hero Search Execute
  const handleHeroSearch = (params: {
    status: PropertyStatus;
    location: string;
    propertyType: string;
    budget: string;
  }) => {
    let minP = 0;
    let maxP = 20000000;

    if (params.budget === 'under-2m') maxP = 2000000;
    else if (params.budget === '2m-4m') { minP = 2000000; maxP = 4000000; }
    else if (params.budget === '4m-6m') { minP = 4000000; maxP = 6000000; }
    else if (params.budget === '6m-plus') { minP = 6000000; }

    setFilters(prev => ({
      ...prev,
      status: params.status,
      location: params.location,
      propertyType: params.propertyType,
      minPrice: minP,
      maxPrice: maxP
    }));

    handleNavigateToSection('properties-section');
  };

  // City click from Neighborhoods
  const handleSelectCity = (city: string) => {
    setFilters(prev => ({
      ...prev,
      location: city
    }));
    handleNavigateToSection('properties-section');
    showToast(`Filtered properties for ${city}`);
  };

  // Navigate to section
  const handleNavigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Show toast helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Computed Filtered Properties
  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      // Status filter
      if (filters.status !== 'all' && prop.status !== filters.status) {
        return false;
      }

      // Property Type filter
      if (filters.propertyType !== 'all' && prop.propertyType !== filters.propertyType) {
        return false;
      }

      // Location filter
      if (filters.location) {
        const query = filters.location.toLowerCase();
        const matchesLoc =
          prop.city.toLowerCase().includes(query) ||
          prop.address.toLowerCase().includes(query) ||
          prop.state.toLowerCase().includes(query) ||
          prop.zipCode.toLowerCase().includes(query);
        if (!matchesLoc) return false;
      }

      // Keyword Search Query
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matchesQ =
          prop.title.toLowerCase().includes(q) ||
          prop.city.toLowerCase().includes(q) ||
          prop.address.toLowerCase().includes(q) ||
          prop.description.toLowerCase().includes(q);
        if (!matchesQ) return false;
      }

      // Price filter
      if (prop.price < filters.minPrice || prop.price > filters.maxPrice) {
        return false;
      }

      // Beds filter
      if (filters.beds !== 'any' && prop.beds < Number(filters.beds)) {
        return false;
      }

      // Baths filter
      if (filters.baths !== 'any' && prop.baths < Number(filters.baths)) {
        return false;
      }

      // Amenities filter
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every(am =>
          prop.amenities.includes(am)
        );
        if (!hasAllAmenities) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      if (filters.sortBy === 'sqft-desc') return b.sqft - a.sqft;
      // Default: featured first
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [properties, filters]);

  // Saved Favorite Objects
  const favoriteProperties = useMemo(() => {
    return properties.filter(p => favorites.includes(p.id));
  }, [properties, favorites]);

  // Compared Property Objects
  const comparedProperties = useMemo(() => {
    return properties.filter(p => comparedIds.includes(p.id));
  }, [properties, comparedIds]);

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#121212] flex flex-col font-sans selection:bg-[#121212] selection:text-white">
      
      {/* Navbar */}
      <Navbar
        favoritesCount={favorites.length}
        compareCount={comparedIds.length}
        onOpenFavorites={() => setIsFavoritesDrawerOpen(true)}
        onOpenCompare={() => setIsCompareModalOpen(true)}
        onOpenListModal={() => setIsListModalOpen(true)}
        onNavigateToSection={handleNavigateToSection}
        activeStatusFilter={filters.status}
        onSelectStatusFilter={(st) => setFilters(prev => ({ ...prev, status: st }))}
      />

      {/* Hero Search Section */}
      <HeroSearch
        onSearch={handleHeroSearch}
        onOpenListModal={() => setIsListModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* Properties Listings Section */}
        <section id="properties-section" className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Filter Controls Bar */}
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              resultsCount={filteredProperties.length}
            />

            {/* Properties Cards Grid / List */}
            {filteredProperties.length === 0 ? (
              <div className="bg-white border border-[#121212]/10 p-16 text-center space-y-4 shadow-sm my-8">
                <div className="text-2xl font-serif text-[#121212]">
                  No Matching Residences Found
                </div>
                <p className="text-xs text-[#121212]/60 max-w-md mx-auto">
                  We couldn't find properties matching your exact criteria. Try adjusting your price budget, location, or amenities filter.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-[#121212] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#121212] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className={
                viewMode === 'grid'
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                  : "space-y-6"
              }>
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    isFavorite={favorites.includes(property.id)}
                    isCompared={comparedIds.includes(property.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onToggleCompare={handleToggleCompare}
                    onViewDetails={(p) => {
                      setSelectedPropertyDetail(p);
                      setDetailModalTab('overview');
                    }}
                    onScheduleTour={(p) => {
                      setSelectedPropertyDetail(p);
                      setDetailModalTab('tour');
                    }}
                    viewMode={viewMode}
                  />
                ))}
              </div>
            )}

          </div>
        </section>

        {/* Neighborhood Guides */}
        <NeighborhoodsSection onSelectCity={handleSelectCity} />

        {/* About Jordan Hayes Broker Profile */}
        <AgentSection onContactClick={() => handleNavigateToSection('contact-section')} />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Contact Advisory Section */}
        <ContactSection onShowToast={showToast} />

      </main>

      {/* Footer */}
      <Footer onNavigateToSection={handleNavigateToSection} />

      {/* Property Detail View Modal */}
      <PropertyDetailModal
        property={selectedPropertyDetail}
        isOpen={!!selectedPropertyDetail}
        onClose={() => setSelectedPropertyDetail(null)}
        isFavorite={selectedPropertyDetail ? favorites.includes(selectedPropertyDetail.id) : false}
        isCompared={selectedPropertyDetail ? comparedIds.includes(selectedPropertyDetail.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onToggleCompare={handleToggleCompare}
        onSubmitTourRequest={(tour: TourRequest) => {
          showToast(`Tour requested for ${tour.propertyTitle} on ${tour.date}!`);
        }}
        initialTab={detailModalTab}
      />

      {/* List Property / Seller Modal */}
      <ListPropertyModal
        isOpen={isListModalOpen}
        onClose={() => setIsListModalOpen(false)}
        onAddProperty={handleAddProperty}
      />

      {/* Side-by-side Property Comparison Modal */}
      <CompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        comparedProperties={comparedProperties}
        onRemoveFromCompare={(id) => handleToggleCompare(id)}
        onClearAll={() => setComparedIds([])}
        onViewDetails={(p) => {
          setIsCompareModalOpen(false);
          setSelectedPropertyDetail(p);
          setDetailModalTab('overview');
        }}
      />

      {/* Saved Favorites Drawer */}
      <FavoritesDrawer
        isOpen={isFavoritesDrawerOpen}
        onClose={() => setIsFavoritesDrawerOpen(false)}
        favorites={favoriteProperties}
        onRemoveFavorite={handleToggleFavorite}
        onViewDetails={(p) => {
          setSelectedPropertyDetail(p);
          setDetailModalTab('overview');
        }}
        onScheduleTour={(p) => {
          setSelectedPropertyDetail(p);
          setDetailModalTab('tour');
        }}
      />

      {/* Notification Toast */}
      <ToastNotification
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

    </div>
  );
};

export default App;
