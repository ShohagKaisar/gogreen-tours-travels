'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  Users,
  Sun,
  Heart,
  Share2,
  Check,
  X,
  Calendar,
  ChevronRight,
  Camera,
  X as XIcon,
  Flame,
  TreePine,
  Mountain,
  Waves,
  Compass,
  Shield,
  Utensils,
  Bus,
  Hotel,
  Eye,
  Sparkles,
  BadgeCheck,
  ThumbsUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/store/useAppStore';
import type { TourPackage, Review, ItineraryDay } from '@/types';

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const colors: Record<string, string> = {
    Easy: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Moderate: 'bg-amber-100 text-amber-700 border-amber-200',
    Challenging: 'bg-orange-100 text-orange-700 border-orange-200',
    Hard: 'bg-rose-100 text-rose-700 border-rose-200',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border ${colors[difficulty] || 'bg-gray-100 text-gray-700'}`}>
      {difficulty}
    </span>
  );
}

function RatingStars({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const iconSize = size === 'lg' ? 'h-6 w-6' : size === 'md' ? 'h-5 w-5' : 'h-4 w-4';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${iconSize} ${i <= Math.round(rating) ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`}
        />
      ))}
    </div>
  );
}

function ItineraryTimeline({ itinerary }: { itinerary: ItineraryDay[] }) {
  const dayIcons = [Compass, Camera, Mountain, Waves, TreePine, Sun, Hotel, Bus, Shield, Flame];

  return (
    <div className="space-y-0">
      {itinerary.map((day, idx) => {
        const Icon = dayIcons[idx % dayIcons.length];
        return (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="relative flex gap-4 pb-8 last:pb-0"
          >
            {/* Timeline line */}
            {idx < itinerary.length - 1 && (
              <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-emerald-200" />
            )}
            {/* Day circle */}
            <div className="relative z-10 shrink-0 w-10 h-10 rounded-full bg-emerald-100 border-2 border-emerald-500 flex items-center justify-center">
              <Icon className="h-5 w-5 text-emerald-600" />
            </div>
            {/* Content */}
            <div className="flex-1 pt-1">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">
                  Day {day.day}
                </Badge>
                <h4 className="font-semibold text-foreground">{day.title}</h4>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{day.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function RatingBreakdown({ reviews }: { reviews: Review[] }) {
  const totalReviews = reviews.length;
  if (totalReviews === 0) return null;

  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
    percentage: (reviews.filter((r) => r.rating === star).length / totalReviews) * 100,
  }));

  return (
    <div className="space-y-2">
      {breakdown.map((item) => (
        <div key={item.star} className="flex items-center gap-3 text-sm">
          <span className="w-12 text-right text-muted-foreground flex items-center justify-end gap-1">
            {item.star} <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
          </span>
          <Progress value={item.percentage} className="h-2 flex-1" />
          <span className="w-8 text-muted-foreground">{item.count}</span>
        </div>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const initials = review.user?.name
    ? review.user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'AN';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border rounded-xl p-5"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={review.user?.avatar || undefined} />
            <AvatarFallback className="bg-emerald-100 text-emerald-700 text-sm">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-foreground text-sm">
                {review.user?.name || 'Anonymous'}
              </span>
              {review.isVerified && (
                <BadgeCheck className="h-4 w-4 text-emerald-500" />
              )}
            </div>
            <span className="text-xs text-muted-foreground">
              {new Date(review.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>
        <RatingStars rating={review.rating} />
      </div>
      {review.title && (
        <h4 className="font-semibold text-foreground text-sm mb-1">{review.title}</h4>
      )}
      <p className="text-muted-foreground text-sm leading-relaxed">{review.comment}</p>
    </motion.div>
  );
}

export default function TourDetailPage() {
  const { selectedTour, navigate, setSelectedTour, goBack } = useAppStore();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const tourIdRef = useRef<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [showSticky, setShowSticky] = useState(false);

  const tour = selectedTour;

  useEffect(() => {
    const handleScroll = () => {
      setShowSticky(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (tour && tour.id !== tourIdRef.current) {
      tourIdRef.current = tour.id;
      fetch(`/api/reviews?tourId=${tour.id}&limit=20`)
        .then((res) => res.json())
        .then((data) => {
          setReviews(data.reviews || []);
          setReviewsLoading(false);
        })
        .catch(() => setReviewsLoading(false));
    }
  }, [tour]);

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-rose-50 flex items-center justify-center">
            <XIcon className="h-10 w-10 text-rose-400" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Tour Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The tour you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Button onClick={() => navigate('tours')} className="bg-emerald-600 hover:bg-emerald-700">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Browse All Tours
          </Button>
        </motion.div>
      </div>
    );
  }

  const effectiveDiscount = tour.seasonalOffer && tour.seasonalDiscount
    ? Math.max(tour.discount, tour.seasonalDiscount)
    : tour.discount;
  const discountedPrice = tour.pricePerPerson * (1 - effectiveDiscount / 100);
  const savings = tour.pricePerPerson - discountedPrice;

  const tourImages: string[] = tour.images?.length
    ? typeof tour.images === 'string'
      ? JSON.parse(tour.images)
      : tour.images
    : [tour.image || '/images/tour-sundarbans.jpg'];

  const itinerary: ItineraryDay[] = tour.itinerary?.length
    ? typeof tour.itinerary === 'string'
      ? JSON.parse(tour.itinerary)
      : tour.itinerary
    : [];

  const highlights: string[] = tour.highlights?.length
    ? typeof tour.highlights === 'string'
      ? JSON.parse(tour.highlights)
      : tour.highlights
    : [];

  const includes: string[] = tour.includes?.length
    ? typeof tour.includes === 'string'
      ? JSON.parse(tour.includes)
      : tour.includes
    : [];

  const excludes: string[] = tour.excludes?.length
    ? typeof tour.excludes === 'string'
      ? JSON.parse(tour.excludes)
      : tour.excludes
    : [];

  const avgRating = reviews.length > 0
    ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
    : tour.rating;

  const handleBookNow = () => {
    navigate('booking');
  };

  const handleRelatedTourClick = (relatedTour: TourPackage) => {
    setSelectedTour(relatedTour);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <div className="relative h-[50vh] min-h-[400px]">
        <img
          src={tour.image || '/images/tour-sundarbans.jpg'}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

        {/* Top Actions */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <Button
            variant="secondary"
            onClick={goBack}
            className="bg-white/90 backdrop-blur-sm hover:bg-white gap-2 shadow-lg"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
              }}
              className="bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg"
            >
              <Share2 className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              onClick={() => setIsFavorite(!isFavorite)}
              className="bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg"
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute bottom-0 left-0 right-0 p-6 md:p-8"
        >
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge className="bg-emerald-500/90 text-white backdrop-blur-sm">{tour.category}</Badge>
              {tour.seasonalOffer && (
                <Badge className="bg-orange-500/90 text-white backdrop-blur-sm gap-1">
                  <Sparkles className="h-3 w-3" />
                  Seasonal Offer
                </Badge>
              )}
              {effectiveDiscount > 0 && (
                <Badge className="bg-rose-500/90 text-white backdrop-blur-sm">-{effectiveDiscount}% OFF</Badge>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">{tour.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-white/90">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {tour.location}, {tour.country}
              </span>
              <span className="flex items-center gap-1.5">
                <RatingStars rating={avgRating} />
                <span className="text-white font-semibold">{avgRating.toFixed(1)}</span>
                <span className="text-white/70">({tour.reviewCount || reviews.length} reviews)</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Quick Info Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-emerald-200 bg-emerald-50/50 shadow-sm mb-8">
            <CardContent className="p-4 md:p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="font-semibold text-foreground">{tour.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Mountain className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Difficulty</p>
                    <DifficultyBadge difficulty={tour.difficulty} />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-sky-100 flex items-center justify-center">
                    <Users className="h-5 w-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Group Size</p>
                    <p className="font-semibold text-foreground">Max {tour.maxTravelers}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Sun className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Best Season</p>
                    <p className="font-semibold text-foreground">Year Round</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Price + Book Now Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-6 md:p-8 text-white mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <div className="flex items-baseline gap-3 mb-1">
              {effectiveDiscount > 0 ? (
                <>
                  <span className="text-4xl font-bold">৳{Math.round(discountedPrice).toLocaleString()}</span>
                  <span className="text-xl text-white/60 line-through">৳{Math.round(tour.pricePerPerson).toLocaleString()}</span>
                </>
              ) : (
                <span className="text-4xl font-bold">৳{Math.round(tour.pricePerPerson).toLocaleString()}</span>
              )}
              <span className="text-white/80">/ person</span>
            </div>
            {tour.groupPrice && (
              <p className="text-sm text-emerald-200 flex items-center gap-1">
                <Users className="h-4 w-4" />
                Group price: ৳{Math.round(tour.groupPrice).toLocaleString()}/person (5+ travelers)
              </p>
            )}
            {effectiveDiscount > 0 && (
              <p className="text-sm text-emerald-200 mt-1 flex items-center gap-1">
                <ThumbsUp className="h-4 w-4" />
                You save ৳{Math.round(savings).toLocaleString()} per person
              </p>
            )}
            <p className="text-xs text-white/60 mt-1">{tour.bookedCount} people have booked this tour</p>
          </div>
          <Button
            size="lg"
            onClick={handleBookNow}
            className="bg-white text-emerald-700 hover:bg-emerald-50 font-bold text-lg px-8 h-14 shadow-lg"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Book Now
          </Button>
        </motion.div>

        {/* Tabbed Content */}
        <Tabs defaultValue="overview" className="mb-12">
          <TabsList className="w-full justify-start flex-wrap h-auto gap-1 bg-transparent p-0 mb-6 border-b rounded-none">
            {['overview', 'itinerary', 'included', 'map'].map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white rounded-lg px-5 py-2.5 text-sm font-medium capitalize transition-all"
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">About This Tour</h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{tour.description}</p>
              </div>

              {highlights.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Tour Highlights</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {highlights.map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50/50"
                      >
                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        </div>
                        <span className="text-sm text-foreground">{h}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </TabsContent>

          {/* Itinerary */}
          <TabsContent value="itinerary">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-xl font-bold text-foreground mb-6">Day-by-Day Itinerary</h3>
              {itinerary.length > 0 ? (
                <ItineraryTimeline itinerary={itinerary} />
              ) : (
                <p className="text-muted-foreground">Detailed itinerary coming soon. Contact us for more information.</p>
              )}
            </motion.div>
          </TabsContent>

          {/* Included/Excluded */}
          <TabsContent value="included">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="grid md:grid-cols-2 gap-8">
                {/* Included */}
                <div className="bg-emerald-50/50 rounded-xl p-6 border border-emerald-100">
                  <h3 className="text-lg font-bold text-emerald-700 mb-4 flex items-center gap-2">
                    <Check className="h-5 w-5" />
                    What&apos;s Included
                  </h3>
                  {includes.length > 0 ? (
                    <ul className="space-y-3">
                      {includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="h-3 w-3 text-emerald-700" />
                          </div>
                          <span className="text-sm text-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground">Contact us for details</p>
                  )}
                </div>

                {/* Excluded */}
                <div className="bg-rose-50/50 rounded-xl p-6 border border-rose-100">
                  <h3 className="text-lg font-bold text-rose-700 mb-4 flex items-center gap-2">
                    <X className="h-5 w-5" />
                    What&apos;s Excluded
                  </h3>
                  {excludes.length > 0 ? (
                    <ul className="space-y-3">
                      {excludes.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-rose-200 flex items-center justify-center shrink-0 mt-0.5">
                            <X className="h-3 w-3 text-rose-700" />
                          </div>
                          <span className="text-sm text-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground">Contact us for details</p>
                  )}
                </div>
              </div>
            </motion.div>
          </TabsContent>

          {/* Map */}
          <TabsContent value="map">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-xl font-bold text-foreground mb-4">Tour Map</h3>
              <div className="relative w-full h-[400px] bg-gradient-to-br from-emerald-100 to-sky-100 rounded-xl flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-10 left-10 w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
                  <div className="absolute top-20 right-20 w-2 h-2 bg-sky-500 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                  <div className="absolute bottom-20 left-1/3 w-3 h-3 bg-emerald-500 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }} />
                  <div className="absolute bottom-10 right-10 w-2 h-2 bg-amber-500 rounded-full animate-pulse" style={{ animationDelay: '0.9s' }} />
                </div>
                <div className="text-center z-10">
                  <MapPin className="h-12 w-12 text-emerald-500 mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground text-lg">{tour.location}</h4>
                  <p className="text-muted-foreground text-sm mt-1">{tour.country}</p>
                  <p className="text-xs text-muted-foreground mt-2">Interactive map coming soon</p>
                </div>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>

        {/* Image Gallery */}
        {tourImages.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-12"
          >
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Camera className="h-5 w-5 text-emerald-600" />
              Photo Gallery
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {tourImages.slice(0, 8).map((img, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative rounded-xl overflow-hidden cursor-pointer ${
                    idx === 0 ? 'col-span-2 row-span-2' : ''
                  }`}
                  onClick={() => {
                    setLightboxIndex(idx);
                    setLightboxOpen(true);
                  }}
                >
                  <img
                    src={img}
                    alt={`${tour.title} - Photo ${idx + 1}`}
                    className="w-full h-full object-cover min-h-[150px]"
                  />
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors flex items-center justify-center">
                    <Eye className="h-6 w-6 text-white opacity-0 hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Lightbox */}
            <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
              <DialogContent className="max-w-4xl p-0 bg-black/90 border-0">
                <DialogTitle className="sr-only">Image Gallery</DialogTitle>
                <div className="relative">
                  <img
                    src={tourImages[lightboxIndex]}
                    alt={`${tour.title} - Photo ${lightboxIndex + 1}`}
                    className="w-full max-h-[80vh] object-contain"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setLightboxOpen(false)}
                    className="absolute top-2 right-2 text-white hover:bg-white/20"
                  >
                    <XIcon className="h-6 w-6" />
                  </Button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {tourImages.slice(0, 8).map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setLightboxIndex(idx)}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${
                          idx === lightboxIndex ? 'bg-white' : 'bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>
        )}

        {/* Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-12"
        >
          <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Star className="h-5 w-5 text-amber-500" />
            Traveler Reviews
          </h3>

          {reviewsLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-32 w-full rounded-xl" />
              ))}
            </div>
          ) : reviews.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Rating Summary */}
              <div className="bg-card border rounded-xl p-6 text-center">
                <div className="text-5xl font-bold text-foreground mb-2">{avgRating.toFixed(1)}</div>
                <RatingStars rating={avgRating} size="md" />
                <p className="text-sm text-muted-foreground mt-2">
                  Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                </p>
                <Separator className="my-4" />
                <RatingBreakdown reviews={reviews} />
              </div>

              {/* Review Cards */}
              <div className="lg:col-span-2 space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 bg-card border rounded-xl">
              <Star className="h-12 w-12 text-amber-300 mx-auto mb-3" />
              <h4 className="font-semibold text-foreground mb-1">No reviews yet</h4>
              <p className="text-muted-foreground text-sm">Be the first to review this tour!</p>
            </div>
          )}
        </motion.div>

        {/* Related Tours - Placeholder */}
        <RelatedToursSection currentTourId={tour.id} currentCategory={tour.category} />
      </div>

      {/* Sticky Book Now CTA */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t shadow-lg px-4 py-3"
          >
            <div className="max-w-5xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={tour.image || '/images/tour-sundarbans.jpg'}
                  alt={tour.title}
                  className="h-12 w-12 rounded-lg object-cover hidden sm:block"
                />
                <div>
                  <p className="font-semibold text-foreground text-sm sm:text-base truncate max-w-[200px] sm:max-w-[400px]">
                    {tour.title}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-emerald-600">
                      ৳{Math.round(discountedPrice).toLocaleString()}
                    </span>
                    <span className="text-xs text-muted-foreground">/ person</span>
                  </div>
                </div>
              </div>
              <Button
                onClick={handleBookNow}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6"
              >
                Book Now
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RelatedToursSection({ currentTourId, currentCategory }: { currentTourId: string; currentCategory: string }) {
  const [relatedTours, setRelatedTours] = useState<TourPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const { setSelectedTour } = useAppStore();

  useEffect(() => {
    fetch(`/api/tours?category=${currentCategory}`)
      .then((res) => res.json())
      .then((data) => {
        setRelatedTours((data.tours || []).filter((t: TourPackage) => t.id !== currentTourId).slice(0, 3));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [currentTourId, currentCategory]);

  if (loading) {
    return (
      <div>
        <h3 className="text-xl font-bold text-foreground mb-6">You May Also Like</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-72 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (relatedTours.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground">You May Also Like</h3>
        <Button
          variant="link"
          onClick={() => useAppStore.getState().navigate('tours')}
          className="text-emerald-600 gap-1 p-0"
        >
          View All <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {relatedTours.map((tour) => {
          const effDisc = tour.seasonalOffer && tour.seasonalDiscount
            ? Math.max(tour.discount, tour.seasonalDiscount)
            : tour.discount;
          const discPrice = tour.pricePerPerson * (1 - effDisc / 100);

          return (
            <Card
              key={tour.id}
              className="card-hover overflow-hidden border-0 shadow-md cursor-pointer"
              onClick={() => handleRelatedTourClickLocal(tour, setSelectedTour)}
            >
              <div className="relative h-40 overflow-hidden">
                <img src={tour.image || '/images/tour-sundarbans.jpg'} alt={tour.title} className="w-full h-full object-cover" />
                {effDisc > 0 && (
                  <Badge className="absolute top-2 right-2 bg-rose-500 text-white text-xs">-{effDisc}%</Badge>
                )}
              </div>
              <CardContent className="p-4">
                <h4 className="font-semibold text-foreground text-sm line-clamp-2 mb-2">{tour.title}</h4>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                  <MapPin className="h-3 w-3" />
                  {tour.location}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-600">৳{Math.round(discPrice).toLocaleString()}</span>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                    {tour.rating?.toFixed(1)}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </motion.div>
  );
}

function handleRelatedTourClickLocal(tour: TourPackage, setSelectedTour: (tour: TourPackage | null) => void) {
  setSelectedTour(tour);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
