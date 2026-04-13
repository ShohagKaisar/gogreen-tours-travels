'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Clock,
  Star,
  Filter,
  X,
  ChevronDown,
  ChevronUp,
  Users,
  SlidersHorizontal,
  Flame,
  Mountain,
  TreePine,
  Landmark,
  Palmtree,
  TrendingUp,
  ArrowUpDown,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/store/useAppStore';
import type { TourPackage, SearchFilters } from '@/types';

const CATEGORIES = [
  { value: 'Beach', label: 'Beach', icon: Palmtree },
  { value: 'Adventure', label: 'Adventure', icon: Mountain },
  { value: 'Cultural', label: 'Cultural', icon: Landmark },
  { value: 'Nature', label: 'Nature', icon: TreePine },
  { value: 'Heritage', label: 'Heritage', icon: Landmark },
];

const DURATION_OPTIONS = [
  { value: '2', label: '1-2 Days' },
  { value: '3', label: '3 Days' },
  { value: '5', label: '4-5 Days' },
  { value: '6', label: '6+ Days' },
];

const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular', icon: TrendingUp },
  { value: 'rating', label: 'Top Rated', icon: Star },
  { value: 'price_asc', label: 'Price: Low to High', icon: ArrowUpDown },
  { value: 'price_desc', label: 'Price: High to Low', icon: ArrowUpDown },
];

const ITEMS_PER_PAGE = 6;

function getCategoryIcon(category: string) {
  const cat = CATEGORIES.find((c) => c.value === category);
  return cat ? cat.icon : MapPin;
}

function getDifficultyColor(difficulty: string) {
  switch (difficulty.toLowerCase()) {
    case 'easy':
      return 'bg-emerald-100 text-emerald-700';
    case 'moderate':
      return 'bg-amber-100 text-amber-700';
    case 'challenging':
      return 'bg-orange-100 text-orange-700';
    case 'hard':
      return 'bg-rose-100 text-rose-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
}

function TourCardSkeleton() {
  return (
    <Card className="overflow-hidden border-0 shadow-md">
      <Skeleton className="h-52 w-full" />
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <Skeleton className="h-6 w-3/4" />
        <div className="flex items-center gap-1">
          <Skeleton className="h-4 w-4" />
          <Skeleton className="h-4 w-24" />
        </div>
        <div className="flex items-center justify-between pt-2">
          <div className="space-y-1">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton className="h-10 w-28 rounded-lg" />
        </div>
      </CardContent>
    </Card>
  );
}

function FilterSidebar({
  filters,
  setFilters,
  onClearFilters,
  activeFilterCount,
}: {
  filters: SearchFilters;
  setFilters: (f: Partial<SearchFilters>) => void;
  onClearFilters: () => void;
  activeFilterCount: number;
}) {
  const [showPrice, setShowPrice] = useState(true);
  const [showDuration, setShowDuration] = useState(true);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-emerald-600" />
          <h3 className="font-semibold text-lg">Filters</h3>
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
              {activeFilterCount}
            </Badge>
          )}
        </div>
        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={onClearFilters} className="text-rose-500 hover:text-rose-600 hover:bg-rose-50">
            Clear All
          </Button>
        )}
      </div>

      <Separator />

      {/* Category */}
      <div>
        <h4 className="font-medium mb-3 text-sm uppercase tracking-wide text-muted-foreground">Category</h4>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`cat-${cat.value}`}
                  checked={filters.category === cat.value}
                  onCheckedChange={(checked) => {
                    setFilters({ category: checked ? cat.value : '' });
                  }}
                />
                <Label htmlFor={`cat-${cat.value}`} className="flex items-center gap-2 cursor-pointer text-sm">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  {cat.label}
                </Label>
              </div>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <button
          onClick={() => setShowPrice(!showPrice)}
          className="flex items-center justify-between w-full font-medium mb-3 text-sm uppercase tracking-wide text-muted-foreground"
        >
          Price Range
          {showPrice ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {showPrice && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">৳</span>
                <Input
                  type="number"
                  placeholder="Min"
                  value={filters.priceMin ?? ''}
                  onChange={(e) =>
                    setFilters({ priceMin: e.target.value ? Number(e.target.value) : undefined })
                  }
                  className="pl-7"
                />
              </div>
              <span className="text-muted-foreground">-</span>
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">৳</span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={filters.priceMax ?? ''}
                  onChange={(e) =>
                    setFilters({ priceMax: e.target.value ? Number(e.target.value) : undefined })
                  }
                  className="pl-7"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <Separator />

      {/* Duration */}
      <div>
        <button
          onClick={() => setShowDuration(!showDuration)}
          className="flex items-center justify-between w-full font-medium mb-3 text-sm uppercase tracking-wide text-muted-foreground"
        >
          Duration
          {showDuration ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {showDuration && (
          <div className="space-y-2">
            {DURATION_OPTIONS.map((opt) => (
              <div key={opt.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`dur-${opt.value}`}
                  checked={filters.duration === opt.value}
                  onCheckedChange={(checked) => {
                    setFilters({ duration: checked ? opt.value : '' });
                  }}
                />
                <Label htmlFor={`dur-${opt.value}`} className="cursor-pointer text-sm flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  {opt.label}
                </Label>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ToursPage() {
  const { navigate, setSelectedTour, searchFilters, setSearchFilters, resetFilters } = useAppStore();
  const [tours, setTours] = useState<TourPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchFilters.query || '');

  const fetchTours = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchFilters.query) params.set('query', searchFilters.query);
      if (searchFilters.category && searchFilters.category !== 'all') params.set('category', searchFilters.category);
      if (searchFilters.priceMin) params.set('priceMin', String(searchFilters.priceMin));
      if (searchFilters.priceMax) params.set('priceMax', String(searchFilters.priceMax));
      if (searchFilters.duration) params.set('duration', searchFilters.duration);
      if (searchFilters.sortBy) params.set('sortBy', searchFilters.sortBy);

      const res = await fetch(`/api/tours?${params.toString()}`);
      const data = await res.json();
      setTours(data.tours || []);
      setVisibleCount(ITEMS_PER_PAGE);
    } catch (err) {
      console.error('Failed to fetch tours:', err);
    } finally {
      setLoading(false);
    }
  }, [searchFilters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTours();
    }, 300);
    return () => clearTimeout(timer);
  }, [fetchTours]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFilters({ query: searchInput });
  };

  const handleFilterChange = (updates: Partial<SearchFilters>) => {
    setSearchFilters(updates);
    setMobileFiltersOpen(false);
  };

  const handleClearFilters = () => {
    resetFilters();
    setSearchInput('');
  };

  const visibleTours = useMemo(() => tours.slice(0, visibleCount), [tours, visibleCount]);
  const hasMore = visibleCount < tours.length;

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchFilters.category) count++;
    if (searchFilters.priceMin) count++;
    if (searchFilters.priceMax) count++;
    if (searchFilters.duration) count++;
    return count;
  }, [searchFilters]);

  const handleViewDetails = (tour: TourPackage) => {
    setSelectedTour(tour);
    navigate('tour-detail');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="relative bg-gradient-to-br from-emerald-600 via-emerald-700 to-sky-700 text-white py-16 px-4">
        <div className="absolute inset-0 bg-[url('/images/hero-coxs-bazar.jpg')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 via-emerald-800/70 to-sky-900/80" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-7xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Explore Our <span className="text-emerald-300">Tours</span>
          </h1>
          <p className="text-emerald-100 text-lg max-w-2xl mx-auto mb-2">
            Discover unforgettable adventures across Bangladesh and beyond
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-emerald-200">
            <button onClick={() => navigate('home')} className="hover:text-white transition-colors">
              Home
            </button>
            <span>/</span>
            <span className="text-white">Tours</span>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-8"
        >
          <form onSubmit={handleSearch} className="flex gap-3 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search tours, destinations, activities..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (!e.target.value) {
                    setSearchFilters({ query: '' });
                  }
                }}
                className="pl-10 h-12 text-base shadow-md border-0 focus-visible:ring-2 focus-visible:ring-emerald-500"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    setSearchFilters({ query: '' });
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Button type="submit" className="h-12 px-6 bg-emerald-600 hover:bg-emerald-700 shadow-md">
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </form>
        </motion.div>

        {/* Sort Bar + Mobile Filter Trigger */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6"
        >
          <div className="flex items-center gap-3">
            {/* Mobile Filter Sheet */}
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden gap-2">
                  <Filter className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <Badge className="bg-emerald-600 text-white ml-1">{activeFilterCount}</Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <SlidersHorizontal className="h-5 w-5 text-emerald-600" />
                    Filters
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterSidebar
                    filters={searchFilters}
                    setFilters={handleFilterChange}
                    onClearFilters={() => {
                      handleClearFilters();
                      setMobileFiltersOpen(false);
                    }}
                    activeFilterCount={activeFilterCount}
                  />
                </div>
              </SheetContent>
            </Sheet>

            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{tours.length}</span>{' '}
              {tours.length === 1 ? 'tour' : 'tours'}
              {searchFilters.query && (
                <span>
                  {' '}
                  for &ldquo;<span className="text-emerald-600">{searchFilters.query}</span>&rdquo;
                </span>
              )}
            </p>
          </div>

          <Select
            value={searchFilters.sortBy || 'popular'}
            onValueChange={(value) => setSearchFilters({ sortBy: value as SearchFilters['sortBy'] })}
          >
            <SelectTrigger className="w-[200px]">
              <ArrowUpDown className="h-4 w-4 mr-2 text-muted-foreground" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                return (
                  <SelectItem key={opt.value} value={opt.value}>
                    <span className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {opt.label}
                    </span>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </motion.div>

        {/* Main Content */}
        <div className="flex gap-8">
          {/* Desktop Filter Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hidden lg:block w-64 shrink-0"
          >
            <div className="sticky top-24 bg-card rounded-xl border shadow-sm p-5">
              <FilterSidebar
                filters={searchFilters}
                setFilters={handleFilterChange}
                onClearFilters={handleClearFilters}
                activeFilterCount={activeFilterCount}
              />
            </div>
          </motion.aside>

          {/* Tour Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <TourCardSkeleton key={i} />
                ))}
              </div>
            ) : tours.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20"
              >
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-emerald-50 flex items-center justify-center">
                  <Search className="h-10 w-10 text-emerald-300" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">No tours found</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  We couldn&apos;t find any tours matching your criteria. Try adjusting your filters or search terms.
                </p>
                <Button onClick={handleClearFilters} variant="outline" className="gap-2">
                  <X className="h-4 w-4" />
                  Clear All Filters
                </Button>
              </motion.div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  <AnimatePresence mode="popLayout">
                    {visibleTours.map((tour, index) => {
                      const CatIcon = getCategoryIcon(tour.category);
                      const effectiveDiscount = tour.seasonalOffer && tour.seasonalDiscount
                        ? Math.max(tour.discount, tour.seasonalDiscount)
                        : tour.discount;
                      const discountedPrice = tour.pricePerPerson * (1 - effectiveDiscount / 100);
                      const seatsLeft = tour.maxTravelers - tour.bookedCount;

                      return (
                        <motion.div
                          key={tour.id}
                          layout
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -30 }}
                          transition={{ duration: 0.4, delay: index * 0.05 }}
                        >
                          <Card className="card-hover overflow-hidden border-0 shadow-md group cursor-pointer h-full flex flex-col">
                            {/* Image */}
                            <div className="relative h-52 overflow-hidden">
                              <img
                                src={tour.image || `/images/tour-sundarbans.jpg`}
                                alt={tour.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                              {/* Badges */}
                              <div className="absolute top-3 left-3 flex flex-col gap-2">
                                <Badge className="bg-white/90 text-emerald-700 backdrop-blur-sm hover:bg-white/90 gap-1">
                                  <CatIcon className="h-3 w-3" />
                                  {tour.category}
                                </Badge>
                                {tour.seasonalOffer && (
                                  <Badge className="bg-orange-500 text-white gap-1">
                                    <Sparkles className="h-3 w-3" />
                                    Seasonal Offer
                                  </Badge>
                                )}
                              </div>

                              {/* Discount Badge */}
                              {effectiveDiscount > 0 && (
                                <div className="absolute top-3 right-3">
                                  <Badge className="bg-rose-500 text-white text-xs px-2 py-1">
                                    -{effectiveDiscount}% OFF
                                  </Badge>
                                </div>
                              )}

                              {/* Urgency */}
                              {seatsLeft <= 5 && seatsLeft > 0 && (
                                <div className="absolute bottom-3 left-3">
                                  <Badge className="bg-rose-500/90 text-white text-xs backdrop-blur-sm gap-1 animate-pulse">
                                    <Flame className="h-3 w-3" />
                                    Only {seatsLeft} seats left
                                  </Badge>
                                </div>
                              )}

                              {/* Rating */}
                              <div className="absolute bottom-3 right-3">
                                <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm gap-1">
                                  <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                                  <span className="font-semibold">{tour.rating?.toFixed(1)}</span>
                                  <span className="text-muted-foreground">({tour.reviewCount || tour._count?.reviews || 0})</span>
                                </Badge>
                              </div>
                            </div>

                            {/* Content */}
                            <CardContent className="p-4 flex flex-col flex-1">
                              <h3 className="font-bold text-lg text-foreground mb-1 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                                {tour.title}
                              </h3>

                              <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                                <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                                <span>{tour.location}, {tour.country}</span>
                              </div>

                              <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5 text-emerald-500" />
                                  {tour.duration}
                                </span>
                                <Badge variant="outline" className={`text-xs ${getDifficultyColor(tour.difficulty)} border-0`}>
                                  {tour.difficulty}
                                </Badge>
                              </div>

                              <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
                                <Users className="h-3.5 w-3.5 text-emerald-500" />
                                <span>Max {tour.maxTravelers} travelers</span>
                                <span className="text-xs">({tour.bookedCount} booked)</span>
                              </div>

                              <div className="mt-auto flex items-center justify-between pt-3 border-t">
                                <div>
                                  {effectiveDiscount > 0 ? (
                                    <div className="flex items-center gap-2">
                                      <span className="text-2xl font-bold text-emerald-600">
                                        ৳{Math.round(discountedPrice).toLocaleString()}
                                      </span>
                                      <span className="text-sm text-muted-foreground line-through">
                                        ৳{Math.round(tour.pricePerPerson).toLocaleString()}
                                      </span>
                                    </div>
                                  ) : (
                                    <span className="text-2xl font-bold text-emerald-600">
                                      ৳{Math.round(tour.pricePerPerson).toLocaleString()}
                                    </span>
                                  )}
                                  <p className="text-xs text-muted-foreground">per person</p>
                                </div>
                                <Button
                                  onClick={() => handleViewDetails(tour)}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                                >
                                  View Details
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {/* Load More */}
                {hasMore && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center mt-10"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                      className="gap-2 border-emerald-200 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700"
                    >
                      Load More Tours
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                    <p className="text-sm text-muted-foreground mt-2">
                      Showing {visibleTours.length} of {tours.length} tours
                    </p>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
