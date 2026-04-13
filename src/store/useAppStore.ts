import { create } from 'zustand';
import type { PageView, TourPackage, SearchFilters } from '@/types';

interface AppState {
  // Navigation
  currentPage: PageView;
  previousPage: PageView | null;
  navigate: (page: PageView) => void;
  goBack: () => void;

  // Selected Tour
  selectedTour: TourPackage | null;
  setSelectedTour: (tour: TourPackage | null) => void;

  // Booking
  bookingData: {
    tourId: string | null;
    fullName: string;
    email: string;
    phone: string;
    travelersCount: number;
    travelDate: string;
    specialNotes: string;
    totalPrice: number;
    bookingCode: string;
  };
  setBookingData: (data: Partial<AppState['bookingData']>) => void;
  resetBookingData: () => void;

  // Search & Filters
  searchFilters: SearchFilters;
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  resetFilters: () => void;

  // Auth
  currentUser: {
    id: string;
    name: string;
    email: string;
    role: string;
  } | null;
  setCurrentUser: (user: AppState['currentUser']) => void;
  logout: () => void;

  // Mobile menu
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;

  // Exit intent popup
  showExitPopup: boolean;
  setShowExitPopup: (show: boolean) => void;
}

const defaultBookingData = {
  tourId: null,
  fullName: '',
  email: '',
  phone: '',
  travelersCount: 1,
  travelDate: '',
  specialNotes: '',
  totalPrice: 0,
  bookingCode: '',
};

const defaultFilters: SearchFilters = {
  query: '',
  category: '',
  priceMin: undefined,
  priceMax: undefined,
  duration: '',
  sortBy: 'popular',
};

export const useAppStore = create<AppState>((set, get) => ({
  // Navigation
  currentPage: 'home',
  previousPage: null,
  navigate: (page) => set((state) => ({ currentPage: page, previousPage: state.currentPage })),
  goBack: () => {
    const { previousPage } = get();
    if (previousPage) {
      set((state) => ({ currentPage: state.previousPage!, previousPage: state.currentPage }));
    }
  },

  // Selected Tour
  selectedTour: null,
  setSelectedTour: (tour) => set({ selectedTour: tour }),

  // Booking
  bookingData: { ...defaultBookingData },
  setBookingData: (data) => set((state) => ({ bookingData: { ...state.bookingData, ...data } })),
  resetBookingData: () => set({ bookingData: { ...defaultBookingData } }),

  // Search & Filters
  searchFilters: { ...defaultFilters },
  setSearchFilters: (filters) => set((state) => ({ searchFilters: { ...state.searchFilters, ...filters } })),
  resetFilters: () => set({ searchFilters: { ...defaultFilters } }),

  // Auth
  currentUser: null,
  setCurrentUser: (user) => set({ currentUser: user }),
  logout: () => set({ currentUser: null, currentPage: 'home' }),

  // Mobile menu
  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),

  // Exit intent
  showExitPopup: false,
  setShowExitPopup: (show) => set({ showExitPopup: show }),
}));
