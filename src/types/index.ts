export type PageView = 
  | 'home'
  | 'tours'
  | 'tour-detail'
  | 'booking'
  | 'booking-confirmation'
  | 'gallery'
  | 'blog'
  | 'blog-detail'
  | 'faq'
  | 'login'
  | 'register'
  | 'dashboard'
  | 'admin'
  | 'contact';

export interface TourPackage {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDesc: string | null;
  location: string;
  country: string;
  duration: string;
  durationDays: number;
  category: string;
  difficulty: string;
  maxTravelers: number;
  pricePerPerson: number;
  groupPrice: number | null;
  discount: number;
  featured: boolean;
  popular: boolean;
  seasonalOffer: boolean;
  seasonalDiscount: number | null;
  image: string | null;
  images: string;
  videoUrl: string | null;
  mapEmbedUrl: string | null;
  includes: string;
  excludes: string;
  itinerary: string;
  highlights: string;
  rating: number;
  reviewCount: number;
  bookedCount: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  bookings?: any[];
  reviews?: Review[];
}

export interface Booking {
  id: string;
  bookingCode: string;
  userId: string | null;
  tourPackageId: string;
  fullName: string;
  email: string;
  phone: string;
  travelersCount: number;
  travelDate: string | null;
  totalPrice: number;
  discountApplied: number;
  status: string;
  paymentMethod: string | null;
  paymentStatus: string;
  specialNotes: string | null;
  createdAt: string;
  tourPackage?: TourPackage;
}

export interface Review {
  id: string;
  userId: string | null;
  tourPackageId: string;
  rating: number;
  title: string | null;
  comment: string;
  isVerified: boolean;
  isApproved: boolean;
  createdAt: string;
  user?: {
    name: string | null;
    avatar: string | null;
  } | null;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  image: string | null;
  author: string;
  category: string | null;
  tags: string;
  published: boolean;
  viewCount: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  avatar: string | null;
  role: string;
  isVerified: boolean;
}

export interface SearchFilters {
  query?: string;
  category?: string;
  priceMin?: number;
  priceMax?: number;
  duration?: string;
  sortBy?: 'price_asc' | 'price_desc' | 'rating' | 'popular';
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}
