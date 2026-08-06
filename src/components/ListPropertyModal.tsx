import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, ArrowLeft, Upload, Building2, MapPin, DollarSign, Home, Sparkles, Image as ImageIcon } from 'lucide-react';
import { ListPropertyForm, Property, PropertyStatus, PropertyType } from '../types';
import { PRIMARY_AGENT } from '../data/mockProperties';
import { formatCurrency } from '../utils/formatters';

interface ListPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProperty: (newProperty: Property) => void;
}

const PRESET_IMAGE_URLS = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80"
];

export const ListPropertyModal: React.FC<ListPropertyModalProps> = ({
  isOpen,
  onClose,
  onAddProperty
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<ListPropertyForm>({
    title: '',
    status: 'buy',
    propertyType: 'Single Family',
    price: 2500000,
    address: '',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94115',
    beds: 4,
    baths: 3.5,
    sqft: 3400,
    yearBuilt: 2024,
    description: '',
    amenities: ['Smart Home Automation', 'Chef\'s Kitchen', 'Garage Parking'],
    imageUrl: PRESET_IMAGE_URLS[0],
    ownerName: '',
    ownerEmail: '',
    ownerPhone: ''
  });

  const [publishedProperty, setPublishedProperty] = useState<Property | null>(null);

  const handleNextStep = () => {
    if (step === 1 && (!formData.title || !formData.price)) return;
    if (step === 2 && (!formData.address || !formData.city)) return;
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const toggleAmenity = (amenity: string) => {
    const current = formData.amenities;
    if (current.includes(amenity)) {
      setFormData({ ...formData, amenities: current.filter(a => a !== amenity) });
    } else {
      setFormData({ ...formData, amenities: [...current, amenity] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newProperty: Property = {
      id: `prop-custom-${Date.now()}`,
      title: formData.title || 'Architectural Luxury Residence',
      price: Number(formData.price),
      pricePeriod: formData.status === 'rent' ? '/month' : undefined,
      status: formData.status,
      propertyType: formData.propertyType as PropertyType,
      address: formData.address || '100 Luxury Way',
      city: formData.city || 'San Francisco',
      state: formData.state || 'CA',
      zipCode: formData.zipCode || '94115',
      beds: Number(formData.beds),
      baths: Number(formData.baths),
      sqft: Number(formData.sqft),
      yearBuilt: Number(formData.yearBuilt),
      pricePerSqft: Math.round(Number(formData.price) / Number(formData.sqft)),
      featured: true,
      isNew: true,
      description: formData.description || 'Newly listed luxury home managed by Jordan Hayes Real Estate Group.',
      images: [formData.imageUrl, PRESET_IMAGE_URLS[1]],
      amenities: formData.amenities.length > 0 ? formData.amenities : ['Smart Home', 'Gourmet Kitchen'],
      agent: PRIMARY_AGENT
    };

    onAddProperty(newProperty);
    setPublishedProperty(newProperty);
    setStep(5); // Success confirmation step
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      
      <div className="bg-white w-full max-w-3xl border border-[#121212]/20 shadow-2xl relative flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-[#121212] text-white px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
              Seller Portal & Homeowner Services
            </span>
            <h2 className="text-xl font-serif text-white font-medium">
              List Your Property With Jordan Hayes
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-white/10 text-white hover:bg-red-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Bar */}
        {step < 5 && (
          <div className="bg-[#F9F8F6] border-b border-[#121212]/10 px-6 py-3 flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-widest text-[#121212]/70 text-[10px]">
              Step {step} of 4: {
                step === 1 ? 'Basic Info & Pricing' :
                step === 2 ? 'Location & Specs' :
                step === 3 ? 'Description & Features' : 'Photos & Owner Details'
              }
            </span>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`w-6 h-1.5 transition-all ${
                    s === step ? 'bg-[#D4AF37]' : s < step ? 'bg-[#121212]' : 'bg-[#121212]/20'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Modal Form Body */}
        <div className="p-6">
          
          {/* Step 1: Basic Info & Price */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif text-[#121212] mb-1">
                Step 1: Listing Intent & Type
              </h3>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1.5">
                  Listing Status *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: 'buy' })}
                    className={`py-3 text-xs font-bold uppercase tracking-widest border transition-all ${
                      formData.status === 'buy'
                        ? 'bg-[#121212] text-white border-[#121212]'
                        : 'bg-[#F9F8F6] text-[#121212] border-[#121212]/20'
                    }`}
                  >
                    List For Sale
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: 'rent' })}
                    className={`py-3 text-xs font-bold uppercase tracking-widest border transition-all ${
                      formData.status === 'rent'
                        ? 'bg-[#121212] text-white border-[#121212]'
                        : 'bg-[#F9F8F6] text-[#121212] border-[#121212]/20'
                    }`}
                  >
                    List For Rent
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                  Listing Title *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Pacific Heights Architectural Masterpiece"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2.5 text-xs font-medium focus:outline-none focus:border-[#121212]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    Property Architecture *
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as any })}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2.5 text-xs font-medium focus:outline-none focus:border-[#121212]"
                  >
                    <option value="Single Family">Single Family</option>
                    <option value="Luxury Condo">Luxury Condo</option>
                    <option value="Modern Villa">Modern Villa</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Waterfront Estate">Waterfront Estate</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    Asking Price ($) {formData.status === 'rent' && '/month'} *
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Location & Specs */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif text-[#121212] mb-1">
                Step 2: Location & Property Specifications
              </h3>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                  Street Address *
                </label>
                <input
                  type="text"
                  placeholder="e.g. 2400 Broadway Street"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2.5 text-xs font-medium focus:outline-none focus:border-[#121212]"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    value={formData.zipCode}
                    onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3 pt-2">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    Beds
                  </label>
                  <input
                    type="number"
                    value={formData.beds}
                    onChange={(e) => setFormData({ ...formData, beds: Number(e.target.value) })}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    Baths
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={formData.baths}
                    onChange={(e) => setFormData({ ...formData, baths: Number(e.target.value) })}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    Sqft
                  </label>
                  <input
                    type="number"
                    value={formData.sqft}
                    onChange={(e) => setFormData({ ...formData, sqft: Number(e.target.value) })}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    Year Built
                  </label>
                  <input
                    type="number"
                    value={formData.yearBuilt}
                    onChange={(e) => setFormData({ ...formData, yearBuilt: Number(e.target.value) })}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>

            </div>
          )}

          {/* Step 3: Description & Amenities */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif text-[#121212] mb-1">
                Step 3: Property Narrative & Amenities
              </h3>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe the highlight architectural features, natural light, views, and finishes..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-[#F9F8F6] border border-[#121212]/20 p-3 text-xs font-medium focus:outline-none focus:border-[#121212]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-2">
                  Select Features
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Infinity Pool",
                    "Smart Home Automation",
                    "Wine Cellar",
                    "Golden Gate Views",
                    "EV Charging",
                    "Radiant Heating",
                    "Chef's Kitchen",
                    "Private Security"
                  ].map((am) => (
                    <button
                      key={am}
                      type="button"
                      onClick={() => toggleAmenity(am)}
                      className={`p-2.5 text-left text-xs font-bold transition-all border flex items-center justify-between ${
                        formData.amenities.includes(am)
                          ? 'bg-[#121212] text-white border-[#121212]'
                          : 'bg-[#F9F8F6] text-[#121212]/70 border-[#121212]/20'
                      }`}
                    >
                      <span>{am}</span>
                      {formData.amenities.includes(am) && <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Photo & Owner Info */}
          {step === 4 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif text-[#121212] mb-1">
                Step 4: Media & Homeowner Information
              </h3>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                  Select Primary Image Preset or Enter Custom Photo URL
                </label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2 text-xs font-mono mb-2"
                />

                <div className="grid grid-cols-4 gap-2">
                  {PRESET_IMAGE_URLS.map((url, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormData({ ...formData, imageUrl: url })}
                      className={`relative aspect-video overflow-hidden border-2 transition-all ${
                        formData.imageUrl === url ? 'border-[#D4AF37]' : 'border-transparent opacity-60'
                      }`}
                    >
                      <img src={url} alt={`Preset ${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    Homeowner Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    Owner Email *
                  </label>
                  <input
                    type="email"
                    placeholder="email@domain.com"
                    value={formData.ownerEmail}
                    onChange={(e) => setFormData({ ...formData, ownerEmail: e.target.value })}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Published Success State */}
          {step === 5 && publishedProperty && (
            <div className="text-center py-8 space-y-4 animate-in fade-in duration-300">
              <div className="w-16 h-16 bg-[#121212] text-[#D4AF37] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              
              <h3 className="text-3xl font-serif text-[#121212]">
                Property Published Successfully!
              </h3>

              <p className="text-xs sm:text-sm text-[#121212]/70 max-w-md mx-auto leading-relaxed">
                Your listing <strong className="text-[#121212]">{publishedProperty.title}</strong> ({formatCurrency(publishedProperty.price)}) has been added to the live marketplace with a NEW badge under Principal Broker Jordan Hayes.
              </p>

              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-[#121212] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#121212] transition-colors"
                >
                  Return To Marketplace
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        {step < 5 && (
          <div className="bg-[#F9F8F6] border-t border-[#121212]/10 px-6 py-4 flex items-center justify-between">
            {step > 1 ? (
              <button
                onClick={handlePrevStep}
                className="px-4 py-2 border border-[#121212]/20 text-[#121212] font-bold text-xs uppercase tracking-widest flex items-center gap-1 hover:bg-[#121212] hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : <div />}

            {step < 4 ? (
              <button
                onClick={handleNextStep}
                className="px-6 py-2.5 bg-[#121212] text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-[#D4AF37] hover:text-[#121212] transition-colors"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-2.5 bg-[#D4AF37] text-[#121212] font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-[#121212] hover:text-white transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Publish Listing Now</span>
              </button>
            )}
          </div>
        )}

      </div>

    </div>
  );
};
