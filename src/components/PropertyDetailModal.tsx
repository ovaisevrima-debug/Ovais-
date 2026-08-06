import React, { useState } from 'react';
import { X, Heart, Scale, Share2, MapPin, Bed, Bath, Maximize, Calendar, DollarSign, Calculator, Check, Phone, Mail, Award, Clock, User, ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Property, TourRequest } from '../types';
import { formatCurrency, formatNumber, calculateMortgage } from '../utils/formatters';

interface PropertyDetailModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  isCompared: boolean;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onSubmitTourRequest: (tour: TourRequest) => void;
  initialTab?: 'overview' | 'calculator' | 'tour';
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  isOpen,
  onClose,
  isFavorite,
  isCompared,
  onToggleFavorite,
  onToggleCompare,
  onSubmitTourRequest,
  initialTab = 'overview'
}) => {
  if (!isOpen || !property) return null;

  const [activeTab, setActiveTab] = useState<'overview' | 'calculator' | 'tour'>(initialTab);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  // Mortgage Calculator state
  const [homePrice, setHomePrice] = useState(property.price);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  // Tour Booking state
  const [tourType, setTourType] = useState<'in-person' | 'video'>('in-person');
  const [tourDate, setTourDate] = useState('2026-08-10');
  const [tourTime, setTourTime] = useState('10:00 AM');
  const [tourName, setTourName] = useState('');
  const [tourEmail, setTourEmail] = useState('');
  const [tourPhone, setTourPhone] = useState('');
  const [tourMessage, setTourMessage] = useState('');
  const [tourSubmitted, setTourSubmitted] = useState(false);

  const mortgage = calculateMortgage(homePrice, downPaymentPercent, interestRate, loanTerm);

  const handleTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tourName || !tourEmail || !tourPhone) return;

    onSubmitTourRequest({
      propertyId: property.id,
      propertyTitle: property.title,
      tourType,
      date: tourDate,
      time: tourTime,
      name: tourName,
      email: tourEmail,
      phone: tourPhone,
      message: tourMessage
    });

    setTourSubmitted(true);
  };

  const nextGalleryImage = () => {
    setSelectedImageIdx((prev) => (prev + 1) % property.images.length);
  };

  const prevGalleryImage = () => {
    setSelectedImageIdx((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 lg:p-6 animate-in fade-in duration-200">
      
      <div className="bg-white w-full max-w-6xl max-h-[92vh] overflow-y-auto border border-[#121212]/20 shadow-2xl relative flex flex-col">
        
        {/* Modal Header Bar */}
        <div className="sticky top-0 z-30 bg-[#121212] text-white px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                {property.propertyType}
              </span>
              <span className="text-xs text-white/50">•</span>
              <span className="text-xs text-white/80 font-mono">
                {property.city}, {property.state}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif text-white font-medium truncate max-w-xl">
              {property.title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onToggleFavorite(property.id)}
              className={`p-2 transition-colors border border-white/20 ${
                isFavorite ? 'bg-red-600 text-white border-red-600' : 'bg-white/10 text-white hover:bg-white hover:text-[#121212]'
              }`}
              title="Save to Favorites"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
            </button>

            <button
              onClick={() => onToggleCompare(property.id)}
              className={`p-2 transition-colors border ${
                isCompared ? 'bg-[#D4AF37] text-[#121212] border-[#D4AF37]' : 'bg-white/10 text-white border-white/20 hover:bg-white hover:text-[#121212]'
              }`}
              title="Compare Property"
            >
              <Scale className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 bg-white/10 text-white hover:bg-red-600 transition-colors border border-white/20 ml-2"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body Grid */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Left Column (Gallery & Tabbed Content) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Gallery Frame */}
            <div className="space-y-3">
              <div className="relative aspect-[16/10] bg-[#121212] overflow-hidden group">
                <img
                  src={property.images[selectedImageIdx] || property.images[0]}
                  alt={property.title}
                  className="w-full h-full object-cover transition-all duration-300"
                />

                {property.images.length > 1 && (
                  <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={prevGalleryImage}
                      className="p-2 bg-black/70 text-white hover:bg-black transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextGalleryImage}
                      className="p-2 bg-black/70 text-white hover:bg-black transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}

                <div className="absolute bottom-3 right-3 bg-black/80 text-white px-3 py-1 text-[11px] font-mono tracking-widest">
                  Photo {selectedImageIdx + 1} of {property.images.length}
                </div>
              </div>

              {/* Thumbnails Row */}
              {property.images.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {property.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`relative w-20 h-14 shrink-0 overflow-hidden border-2 transition-all ${
                        selectedImageIdx === idx ? 'border-[#D4AF37] opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex border-b border-[#121212]/15">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-5 py-3 text-xs font-bold uppercase tracking-widest transition-all border-b-2 -mb-px ${
                  activeTab === 'overview'
                    ? 'border-[#121212] text-[#121212]'
                    : 'border-transparent text-[#121212]/50 hover:text-[#121212]'
                }`}
              >
                Overview & Features
              </button>
              <button
                onClick={() => setActiveTab('calculator')}
                className={`px-5 py-3 text-xs font-bold uppercase tracking-widest transition-all border-b-2 -mb-px flex items-center gap-1.5 ${
                  activeTab === 'calculator'
                    ? 'border-[#121212] text-[#121212]'
                    : 'border-transparent text-[#121212]/50 hover:text-[#121212]'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Mortgage Calculator</span>
              </button>
              <button
                onClick={() => setActiveTab('tour')}
                className={`px-5 py-3 text-xs font-bold uppercase tracking-widest transition-all border-b-2 -mb-px flex items-center gap-1.5 ${
                  activeTab === 'tour'
                    ? 'border-[#121212] text-[#121212]'
                    : 'border-transparent text-[#121212]/50 hover:text-[#121212]'
                }`}
              >
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Schedule Tour</span>
              </button>
            </div>

            {/* Tab 1: Overview & Specs */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                
                {/* Price & Address Summary */}
                <div className="p-5 bg-[#F9F8F6] border border-[#121212]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-3xl font-serif text-[#121212] font-semibold">
                      {formatCurrency(property.price)}
                      {property.pricePeriod && <span className="text-sm font-sans text-[#121212]/60">{property.pricePeriod}</span>}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[#121212]/70 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{property.address}, {property.city}, {property.state} {property.zipCode}</span>
                    </div>
                  </div>

                  <div className="text-left sm:text-right text-xs font-mono text-[#121212]/60">
                    <div>Est. Mortgage: <strong>{formatCurrency(mortgage.totalMonthly)}/mo</strong></div>
                    <div>Price / sqft: <strong>${property.pricePerSqft}</strong></div>
                  </div>
                </div>

                {/* Key Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 border border-[#121212]/10 text-center">
                  <div className="p-3 bg-[#F9F8F6]">
                    <Bed className="w-5 h-5 text-[#D4AF37] mx-auto mb-1" />
                    <div className="text-xl font-serif font-semibold text-[#121212]">{property.beds}</div>
                    <div className="text-[10px] uppercase font-bold tracking-widest text-[#121212]/50">Bedrooms</div>
                  </div>
                  <div className="p-3 bg-[#F9F8F6]">
                    <Bath className="w-5 h-5 text-[#D4AF37] mx-auto mb-1" />
                    <div className="text-xl font-serif font-semibold text-[#121212]">{property.baths}</div>
                    <div className="text-[10px] uppercase font-bold tracking-widest text-[#121212]/50">Bathrooms</div>
                  </div>
                  <div className="p-3 bg-[#F9F8F6]">
                    <Maximize className="w-5 h-5 text-[#D4AF37] mx-auto mb-1" />
                    <div className="text-xl font-serif font-semibold text-[#121212]">{formatNumber(property.sqft)}</div>
                    <div className="text-[10px] uppercase font-bold tracking-widest text-[#121212]/50">Living Sqft</div>
                  </div>
                  <div className="p-3 bg-[#F9F8F6]">
                    <Calendar className="w-5 h-5 text-[#D4AF37] mx-auto mb-1" />
                    <div className="text-xl font-serif font-semibold text-[#121212]">{property.yearBuilt}</div>
                    <div className="text-[10px] uppercase font-bold tracking-widest text-[#121212]/50">Year Built</div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-[#121212] mb-2">
                    Property Description
                  </h3>
                  <p className="text-xs sm:text-sm text-[#121212]/80 leading-relaxed font-normal">
                    {property.description}
                  </p>
                </div>

                {/* Amenities & Features */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-[#121212] mb-3">
                    Key Features & Amenities
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {property.amenities.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2.5 bg-[#F9F8F6] border border-[#121212]/10 text-xs text-[#121212] font-medium">
                        <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Tab 2: Mortgage Calculator */}
            {activeTab === 'calculator' && (
              <div className="space-y-6 animate-in fade-in duration-200 bg-[#F9F8F6] p-6 border border-[#121212]/10">
                <div className="border-b border-[#121212]/10 pb-4">
                  <h3 className="text-xl font-serif text-[#121212] mb-1">
                    Monthly Payment Calculator
                  </h3>
                  <p className="text-xs text-[#121212]/60">
                    Estimate your monthly mortgage loan payments based on home price, down payment, and current interest rates.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                      Home Price ($)
                    </label>
                    <input
                      type="number"
                      value={homePrice}
                      onChange={(e) => setHomePrice(Number(e.target.value))}
                      className="w-full bg-white border border-[#121212]/20 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                      Down Payment ({downPaymentPercent}%) — {formatCurrency((homePrice * downPaymentPercent) / 100)}
                    </label>
                    <input
                      type="range"
                      min="5"
                      max="50"
                      step="5"
                      value={downPaymentPercent}
                      onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                      className="w-full accent-[#121212] cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                      Interest Rate ({interestRate}%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full bg-white border border-[#121212]/20 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                      Loan Term
                    </label>
                    <select
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(Number(e.target.value))}
                      className="w-full bg-white border border-[#121212]/20 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                    >
                      <option value={30}>30-Year Fixed Loan</option>
                      <option value={15}>15-Year Fixed Loan</option>
                    </select>
                  </div>
                </div>

                {/* Calculation Breakdown Box */}
                <div className="bg-[#121212] text-white p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">
                      Estimated Total Monthly Payment
                    </span>
                    <span className="text-2xl font-serif text-[#D4AF37]">
                      {formatCurrency(mortgage.totalMonthly)}/mo
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div>
                      <span className="text-white/60 block text-[10px] uppercase font-bold tracking-wider">Principal & Interest</span>
                      <span className="font-semibold">{formatCurrency(mortgage.monthlyPrincipalAndInterest)}</span>
                    </div>
                    <div>
                      <span className="text-white/60 block text-[10px] uppercase font-bold tracking-wider">Property Taxes</span>
                      <span className="font-semibold">{formatCurrency(mortgage.monthlyPropertyTax)}</span>
                    </div>
                    <div>
                      <span className="text-white/60 block text-[10px] uppercase font-bold tracking-wider">Home Insurance</span>
                      <span className="font-semibold">{formatCurrency(mortgage.monthlyInsurance)}</span>
                    </div>
                    <div>
                      <span className="text-white/60 block text-[10px] uppercase font-bold tracking-wider">Est. HOA Dues</span>
                      <span className="font-semibold">{formatCurrency(mortgage.hoaMonthly)}</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Tab 3: Tour Booking */}
            {activeTab === 'tour' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {tourSubmitted ? (
                  <div className="bg-[#F9F8F6] border border-[#121212]/10 p-8 text-center space-y-4">
                    <div className="w-12 h-12 bg-[#121212] text-[#D4AF37] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-serif text-[#121212]">
                      Tour Request Confirmed!
                    </h3>
                    <p className="text-xs text-[#121212]/70 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-[#121212]">{tourName}</strong>. Jordan Hayes has received your {tourType} tour request for <strong>{property.title}</strong> on <strong>{tourDate}</strong> at <strong>{tourTime}</strong>. You will receive a calendar invitation shortly.
                    </p>
                    <button
                      onClick={() => setTourSubmitted(false)}
                      className="px-6 py-2.5 bg-[#121212] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] transition-colors"
                    >
                      Schedule Another Time
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleTourSubmit} className="space-y-4 bg-[#F9F8F6] p-6 border border-[#121212]/10">
                    <h3 className="text-lg font-serif text-[#121212] mb-1">
                      Schedule a Private Tour
                    </h3>
                    <p className="text-xs text-[#121212]/60 mb-4">
                      Book an exclusive in-person walkthrough or live HD video tour with Jordan Hayes.
                    </p>

                    {/* Tour Type Selector */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <button
                        type="button"
                        onClick={() => setTourType('in-person')}
                        className={`py-2.5 text-xs font-bold uppercase tracking-widest border transition-all ${
                          tourType === 'in-person'
                            ? 'bg-[#121212] text-white border-[#121212]'
                            : 'bg-white text-[#121212]/70 border-[#121212]/20 hover:border-[#121212]'
                        }`}
                      >
                        In-Person Walkthrough
                      </button>
                      <button
                        type="button"
                        onClick={() => setTourType('video')}
                        className={`py-2.5 text-xs font-bold uppercase tracking-widest border transition-all ${
                          tourType === 'video'
                            ? 'bg-[#121212] text-white border-[#121212]'
                            : 'bg-white text-[#121212]/70 border-[#121212]/20 hover:border-[#121212]'
                        }`}
                      >
                        Live Video Tour
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          value={tourDate}
                          onChange={(e) => setTourDate(e.target.value)}
                          className="w-full bg-white border border-[#121212]/20 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                          Preferred Time Slot
                        </label>
                        <select
                          value={tourTime}
                          onChange={(e) => setTourTime(e.target.value)}
                          className="w-full bg-white border border-[#121212]/20 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                        >
                          <option value="09:00 AM">09:00 AM</option>
                          <option value="10:00 AM">10:00 AM</option>
                          <option value="01:00 PM">01:00 PM</option>
                          <option value="03:00 PM">03:00 PM</option>
                          <option value="05:30 PM">05:30 PM</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Alex Morgan"
                          value={tourName}
                          onChange={(e) => setTourName(e.target.value)}
                          className="w-full bg-white border border-[#121212]/20 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          placeholder="alex@company.com"
                          value={tourEmail}
                          onChange={(e) => setTourEmail(e.target.value)}
                          className="w-full bg-white border border-[#121212]/20 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        placeholder="(415) 555-0192"
                        value={tourPhone}
                        onChange={(e) => setTourPhone(e.target.value)}
                        className="w-full bg-white border border-[#121212]/20 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                        Special Requests or Questions
                      </label>
                      <textarea
                        rows={2}
                        placeholder="I would like to inquire about HOA dues and parking options..."
                        value={tourMessage}
                        onChange={(e) => setTourMessage(e.target.value)}
                        className="w-full bg-white border border-[#121212]/20 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#121212] hover:bg-[#D4AF37] text-white hover:text-[#121212] font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Confirm Tour Reservation</span>
                    </button>
                  </form>
                )}
              </div>
            )}

          </div>

          {/* Right Sidebar: Agent Contact Card */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Jordan Hayes Agent Box */}
            <div className="bg-[#121212] text-white p-6 border border-white/10 space-y-6 shadow-xl">
              
              <div className="flex items-center gap-4 border-b border-white/15 pb-4">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="w-16 h-16 object-cover border-2 border-[#D4AF37] grayscale"
                />
                <div>
                  <h4 className="font-serif text-lg text-white font-medium">
                    {property.agent.name}
                  </h4>
                  <div className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">
                    {property.agent.title}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-white/70 mt-1">
                    <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Rating: {property.agent.rating} ★ ({property.agent.reviewsCount} reviews)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="w-full py-2.5 bg-white text-[#121212] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#D4AF37] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {property.agent.phone}</span>
                </a>

                <a
                  href={`mailto:${property.agent.email}?subject=Inquiry for ${property.title}`}
                  className="w-full py-2.5 bg-white/10 border border-white/20 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Principal Broker</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/15 text-[11px] text-white/60 space-y-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  <span>Verified Off-Market Pocket Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D4AF37]" />
                  <span>Response Time: &lt; 30 minutes</span>
                </div>
              </div>

            </div>

            {/* Quick Actions Card */}
            <div className="bg-[#F9F8F6] p-5 border border-[#121212]/10 space-y-3 text-xs">
              <h4 className="font-bold uppercase tracking-widest text-[#121212]/70 text-[10px]">
                Marketplace Guarantee
              </h4>
              <p className="text-[#121212]/70 leading-relaxed text-xs">
                All properties listed with Jordan Hayes Real Estate Group undergo architectural inspection and title verification.
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
