import { Property, Neighborhood, Review, AgentInfo } from '../types';

export const PRIMARY_AGENT: AgentInfo = {
  name: "Jordan Hayes",
  title: "Principal Broker & Managing Director",
  phone: "(415) 890-3421",
  email: "jordan.hayes@hayesrealty.com",
  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
  rating: 4.98,
  reviewsCount: 142
};

export const MOCK_PROPERTIES: Property[] = [
  {
    id: "prop-101",
    title: "The Grand Crest Modern Villa",
    price: 3850000,
    status: "buy",
    propertyType: "Modern Villa",
    address: "2840 Pacific Avenue",
    city: "San Francisco",
    state: "CA",
    zipCode: "94115",
    beds: 5,
    baths: 5.5,
    sqft: 5200,
    lotSize: "0.45 Acres",
    yearBuilt: 2023,
    pricePerSqft: 740,
    featured: true,
    isNew: true,
    description: "Designed by renowned architects, The Grand Crest offers breathtaking panoramic views of the Golden Gate Bridge and Bay. Featuring floor-to-ceiling glass walls, a custom Italian kitchen with Gaggenau appliances, an infinity edge pool, temperature-controlled wine cellar, and integrated smart-home automation.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Infinity Pool",
      "Smart Home Automation",
      "Wine Cellar",
      "Golden Gate Views",
      "Ev Charging",
      "Radiant Heating",
      "Chef's Kitchen",
      "Private Security"
    ],
    agent: PRIMARY_AGENT,
    virtualTourUrl: "https://my.matterport.com/show/?m=example"
  },
  {
    id: "prop-102",
    title: "Tribeca Sky Penthouse & Private Terrace",
    price: 6450000,
    status: "buy",
    propertyType: "Penthouse",
    address: "165 Hudson Street, PH-B",
    city: "New York",
    state: "NY",
    zipCode: "10013",
    beds: 4,
    baths: 4.5,
    sqft: 4400,
    lotSize: "2,100 sqft Terrace",
    yearBuilt: 2021,
    pricePerSqft: 1465,
    featured: true,
    description: "A rare architectural masterpiece in historic Tribeca. This full-floor residence boasts 14-foot timber-beamed ceilings, 360-degree skyline views, a private wrap-around landscaped garden terrace with outdoor fireplace, and 24-hour white-glove concierge services.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Private Elevator",
      "Wrap-around Terrace",
      "Doorman & Concierge",
      "Fireplace",
      "Storage Unit",
      "Fitness Center",
      "Skyline Views"
    ],
    agent: PRIMARY_AGENT
  },
  {
    id: "prop-103",
    title: "Silicon Hills Waterfront Contemporary",
    price: 12500,
    pricePeriod: "/month",
    status: "rent",
    propertyType: "Waterfront Estate",
    address: "3802 Lake Austin Blvd",
    city: "Austin",
    state: "TX",
    zipCode: "78703",
    beds: 4,
    baths: 4,
    sqft: 3850,
    lotSize: "0.65 Acres",
    yearBuilt: 2022,
    pricePerSqft: 3,
    featured: true,
    isNew: true,
    description: "Luxury living on Lake Austin with private boat dock and slip. Featuring seamless indoor-outdoor living spaces, floor-to-ceiling glass, solar panel system with Tesla Powerwall storage, zero-edge heated lap pool, and lush manicured grounds.",
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Private Boat Dock",
      "Heated Pool & Spa",
      "Solar & Tesla Powerwall",
      "Outdoor Kitchen",
      "Fire Pit",
      "Lake Access"
    ],
    agent: PRIMARY_AGENT
  },
  {
    id: "prop-104",
    title: "Venice Canals Architectural Townhouse",
    price: 2450000,
    status: "buy",
    propertyType: "Townhouse",
    address: "418 Dell Avenue",
    city: "Los Angeles",
    state: "CA",
    zipCode: "90291",
    beds: 3,
    baths: 3,
    sqft: 2600,
    yearBuilt: 2020,
    pricePerSqft: 942,
    featured: false,
    description: "Nestled along the serene Venice Canals, this modern multi-level townhouse features a private rooftop deck with ocean breeze, solar power, custom white oak cabinetry, and direct canal walkway access.",
    images: [
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Rooftop Deck",
      "Canal Views",
      "2-Car Garage",
      "Electric Vehicle Charger",
      "Custom Oak Millwork"
    ],
    agent: PRIMARY_AGENT
  },
  {
    id: "prop-105",
    title: "Biscayne Bay Glass Tower Condo",
    price: 8500,
    pricePeriod: "/month",
    status: "rent",
    propertyType: "Luxury Condo",
    address: "1000 Biscayne Blvd, Unit 3201",
    city: "Miami",
    state: "FL",
    zipCode: "33132",
    beds: 2,
    baths: 2.5,
    sqft: 1950,
    yearBuilt: 2021,
    pricePerSqft: 4,
    featured: false,
    description: "Unparalleled views of Biscayne Bay and Miami Beach skyline. Designed by Zaha Hadid Architects, this high-floor luxury residence features deep balconies, Sub-Zero appliances, private helipad access, and resort-style amenities.",
    images: [
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Helipad Access",
      "Sky Lounge & Bar",
      "Valet Parking",
      "24hr Security",
      "Resort Pool",
      "Spa & Wellness Center"
    ],
    agent: PRIMARY_AGENT
  },
  {
    id: "prop-106",
    title: "Bellevue Waterfront Sanctuary",
    price: 4950000,
    status: "buy",
    propertyType: "Waterfront Estate",
    address: "9200 SE Shoreland Drive",
    city: "Seattle",
    state: "WA",
    zipCode: "98004",
    beds: 5,
    baths: 6,
    sqft: 6100,
    lotSize: "0.85 Acres",
    yearBuilt: 2022,
    pricePerSqft: 811,
    featured: true,
    description: "Lake Washington waterfront paradise. Exceptional craftsmanship featuring cedar beams, custom stone hearths, floor-to-ceiling glass, deep water dock with boat lift, and mountain views of Mount Rainier.",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Private Dock & Boat Lift",
      "Mountain & Lake Views",
      "Wine Tasting Room",
      "Heated Patio",
      "3-Car Garage"
    ],
    agent: PRIMARY_AGENT
  },
  {
    id: "prop-107",
    title: "SoHo Historic Loft & Gallery",
    price: 1850000,
    status: "sold",
    propertyType: "Luxury Condo",
    address: "482 Broome Street, #3A",
    city: "New York",
    state: "NY",
    zipCode: "10013",
    beds: 2,
    baths: 2,
    sqft: 2100,
    yearBuilt: 1910,
    pricePerSqft: 880,
    featured: false,
    description: "Authentic cast-iron SoHo loft featuring original Corinthian columns, exposed brick walls, soaring 13ft ceilings, and oversized key-operated elevator opening directly into residence.",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Cast Iron Columns",
      "Exposed Brick",
      "Direct Elevator Entry",
      "High Ceilings",
      "Pet Friendly"
    ],
    agent: PRIMARY_AGENT
  },
  {
    id: "prop-108",
    title: "Pacific Heights Historic Manor",
    price: 5200000,
    status: "buy",
    propertyType: "Single Family",
    address: "2100 Vallejo Street",
    city: "San Francisco",
    state: "CA",
    zipCode: "94123",
    beds: 6,
    baths: 5,
    sqft: 5800,
    yearBuilt: 1928,
    pricePerSqft: 896,
    featured: false,
    description: "Exquisite classic Victorian manor meticulously modernized. Offers grand formal living spaces, formal dining room, landscaped rear garden courtyard, wine room, and top-floor Bay view lounge.",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Bay Views",
      "Landscaped Garden",
      "Wine Room",
      "Original Architectural Molding",
      "Garage Parking"
    ],
    agent: PRIMARY_AGENT
  }
];

export const MOCK_NEIGHBORHOODS: Neighborhood[] = [
  {
    id: "neigh-1",
    name: "Pacific Heights",
    city: "San Francisco, CA",
    avgPrice: "$3.4M",
    propertyCount: 48,
    image: "https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?auto=format&fit=crop&w=800&q=80",
    tagline: "Historic elegance & iconic Golden Gate views"
  },
  {
    id: "neigh-2",
    name: "Tribeca & SoHo",
    city: "New York, NY",
    avgPrice: "$4.8M",
    propertyCount: 62,
    image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=800&q=80",
    tagline: "Cast-iron lofts & world-class dining"
  },
  {
    id: "neigh-3",
    name: "Silicon Hills & Lake Austin",
    city: "Austin, TX",
    avgPrice: "$2.1M",
    propertyCount: 35,
    image: "https://images.unsplash.com/photo-1531218150217-54595bc2b934?auto=format&fit=crop&w=800&q=80",
    tagline: "Waterfront modern estates & tech hubs"
  },
  {
    id: "neigh-4",
    name: "Biscayne Bay & Beach",
    city: "Miami, FL",
    avgPrice: "$2.9M",
    propertyCount: 51,
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80",
    tagline: "Resort high-rises & coastal luxury"
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Evelyn & Marcus Vance",
    role: "Home Buyers",
    location: "Pacific Heights, SF",
    rating: 5,
    date: "July 2026",
    content: "Jordan Hayes and her team made finding our dream Golden Gate view property effortless. Jordan's market insights, negotiation skill, and relentless work ethic secured us an off-market deal under asking price!",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "rev-2",
    author: "Jonathan Sterling",
    role: "SaaS Founder & Seller",
    location: "Tribeca, NY",
    rating: 5,
    date: "June 2026",
    content: "We hired Jordan to sell our Tribeca penthouse. Within 12 days, Jordan staged the property, brought multiple qualified international buyers, and closed at 8% above our listing price.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "rev-3",
    author: "Dr. Sarah Lin",
    role: "Real Estate Investor",
    location: "Austin, TX",
    rating: 5,
    date: "May 2026",
    content: "Jordan has been my trusted broker for 3 multi-million dollar luxury investments across San Francisco and Austin. Her attention to architectural detail and financial ROI is unmatched.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
  }
];
