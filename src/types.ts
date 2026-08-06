export type PropertyStatus = 'buy' | 'rent' | 'sold';

export type PropertyType = 
  | 'Single Family' 
  | 'Luxury Condo' 
  | 'Modern Villa' 
  | 'Penthouse' 
  | 'Townhouse' 
  | 'Waterfront Estate';

export interface AgentInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
  image: string;
  rating: number;
  reviewsCount: number;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  pricePeriod?: string; // e.g. '/month'
  status: PropertyStatus;
  propertyType: PropertyType;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  beds: number;
  baths: number;
  sqft: number;
  lotSize?: string;
  yearBuilt: number;
  pricePerSqft: number;
  featured: boolean;
  isNew?: boolean;
  description: string;
  images: string[];
  amenities: string[];
  agent: AgentInfo;
  virtualTourUrl?: string;
}

export interface FilterState {
  status: 'all' | PropertyStatus;
  location: string;
  propertyType: string;
  minPrice: number;
  maxPrice: number;
  beds: number | 'any';
  baths: number | 'any';
  amenities: string[];
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'sqft-desc';
  searchQuery: string;
}

export interface Neighborhood {
  id: string;
  name: string;
  city: string;
  avgPrice: string;
  propertyCount: number;
  image: string;
  tagline: string;
}

export interface TourRequest {
  propertyId: string;
  propertyTitle: string;
  tourType: 'in-person' | 'video';
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  message?: string;
}

export interface ListPropertyForm {
  title: string;
  status: PropertyStatus;
  propertyType: PropertyType;
  price: number;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  beds: number;
  baths: number;
  sqft: number;
  yearBuilt: number;
  description: string;
  amenities: string[];
  imageUrl: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  location: string;
  rating: number;
  date: string;
  content: string;
  avatar: string;
}
