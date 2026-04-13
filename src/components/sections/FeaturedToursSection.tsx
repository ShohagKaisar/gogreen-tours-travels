'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Star,
  Clock,
  MapPin,
  Users,
  Flame,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useAppStore } from '@/store/useAppStore';
import type { TourPackage } from '@/types';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function TourCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <Skeleton className="aspect-[16/10] w-full" />
      <div className="p-5">
        <Skeleton className="mb-2 h-5 w-20 rounded-full" />
        <Skeleton className="mb-2 h-6 w-3/4" />
        <Skeleton className="mb-4 h-4 w-1/2" />
        <div className="flex items-center gap-4">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="mt-4 flex items-center justify-between border-t pt-4">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-9 w-24 rounded-md" />
        </div>
      </div>
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-3.5 w-3.5 ${
            star <= Math.round(rating)
              ? 'fill-amber-400 text-amber-400'
              : 'fill-muted text-muted'
          }`}
        />
      ))}
    </div>
  );
}

export default function FeaturedToursSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [tours, setTours] = useState<TourPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const { setSelectedTour, navigate } = useAppStore();

  useEffect(() => {
    async function fetchFeaturedTours() {
      try {
        const res = await fetch('/api/tours?featured=true');
        const data = await res.json();
        setTours(data.tours || []);
      } catch (err) {
        console.error('Failed to fetch featured tours:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchFeaturedTours();
  }, []);

  const handleBookNow = (tour: TourPackage) => {
    setSelectedTour(tour);
    navigate('booking');
  };

  const handleViewTour = (tour: TourPackage) => {
    setSelectedTour(tour);
    navigate('tour-detail');
  };

  const getDiscountedPrice = (price: number, discount: number) => {
    return price - price * (discount / 100);
  };

  return (
    <section ref={ref} className="relative bg-muted/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm font-medium">
            <Sparkles className="mr-1.5 h-3.5 w-3.5" />
            Featured Packages
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Featured{' '}
            <span className="gradient-text">Tour Packages</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg">
            Handpicked experiences for the discerning traveler
          </p>
        </motion.div>

        {/* Tours Grid / Loading */}
        {loading ? (
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <TourCardSkeleton key={i} />
            ))}
          </div>
        ) : tours.length === 0 ? (
          <motion.div
            className="mt-14 rounded-2xl border border-dashed bg-background p-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-muted-foreground text-lg">
              No featured tours available at the moment.
            </p>
          </motion.div>
        ) : (
          <>
            {/* Desktop Grid */}
            <motion.div
              className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {tours.map((tour) => {
                const discountedPrice = getDiscountedPrice(
                  tour.pricePerPerson,
                  tour.discount
                );
                const seatsLeft = tour.maxTravelers - tour.bookedCount;

                return (
                  <motion.div key={tour.id} variants={cardVariants}>
                    <Card className="group overflow-hidden rounded-2xl p-0 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {/* Image */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={tour.image || '/images/tour-coxs-bazar.jpg'}
                          alt={tour.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                          <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
                            {tour.category}
                          </Badge>
                          {tour.discount > 0 && (
                            <Badge className="bg-rose-500 text-white hover:bg-rose-500">
                              <Flame className="mr-1 h-3 w-3" />
                              {Math.round(tour.discount)}% OFF
                            </Badge>
                          )}
                        </div>

                        {/* Seats left urgency */}
                        {seatsLeft <= 5 && seatsLeft > 0 && (
                          <Badge className="absolute top-3 right-3 border-amber-400 bg-amber-50 text-amber-700 hover:bg-amber-50">
                            Only {seatsLeft} seats left!
                          </Badge>
                        )}
                      </div>

                      <CardContent className="p-5">
                        {/* Title & Location */}
                        <h3
                          className="cursor-pointer text-lg font-semibold leading-snug transition-colors hover:text-emerald-600"
                          onClick={() => handleViewTour(tour)}
                        >
                          {tour.title}
                        </h3>
                        <div className="mt-1.5 flex items-center gap-1 text-muted-foreground text-sm">
                          <MapPin className="h-3.5 w-3.5" />
                          {tour.location}, {tour.country}
                        </div>

                        {/* Rating */}
                        <div className="mt-3 flex items-center gap-2">
                          <StarRating rating={tour.rating} />
                          <span className="text-sm text-muted-foreground">
                            {tour.rating.toFixed(1)}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            ({tour.reviewCount || 0})
                          </span>
                        </div>

                        {/* Duration & Group */}
                        <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {tour.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3.5 w-3.5" />
                            Max {tour.maxTravelers}
                          </span>
                        </div>

                        {/* Price & Book */}
                        <div className="mt-4 flex items-center justify-between border-t pt-4">
                          <div>
                            {tour.discount > 0 && (
                              <span className="text-sm text-muted-foreground line-through">
                                ৳{Math.round(tour.pricePerPerson).toLocaleString()}
                              </span>
                            )}
                            <p className="text-xl font-bold text-emerald-600">
                              ৳{Math.round(discountedPrice).toLocaleString()}
                              <span className="text-sm font-normal text-muted-foreground">
                                /person
                              </span>
                            </p>
                          </div>
                          <Button
                            size="sm"
                            className="gap-1.5"
                            onClick={() => handleBookNow(tour)}
                          >
                            Book Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Mobile Carousel */}
            <div className="mt-14 flex gap-4 overflow-x-auto pb-4 md:hidden no-scrollbar snap-x snap-mandatory">
              {tours.map((tour) => {
                const discountedPrice = getDiscountedPrice(
                  tour.pricePerPerson,
                  tour.discount
                );
                const seatsLeft = tour.maxTravelers - tour.bookedCount;

                return (
                  <div
                    key={tour.id}
                    className="w-[280px] shrink-0 snap-start"
                  >
                    <Card className="overflow-hidden rounded-2xl p-0">
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={tour.image || '/images/tour-coxs-bazar.jpg'}
                          alt={tour.title}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                          <Badge className="bg-emerald-600 text-white hover:bg-emerald-600 text-xs">
                            {tour.category}
                          </Badge>
                          {tour.discount > 0 && (
                            <Badge className="bg-rose-500 text-white hover:bg-rose-500 text-xs">
                              {Math.round(tour.discount)}% OFF
                            </Badge>
                          )}
                        </div>
                        {seatsLeft <= 5 && seatsLeft > 0 && (
                          <Badge className="absolute top-3 right-3 border-amber-400 bg-amber-50 text-amber-700 hover:bg-amber-50 text-xs">
                            {seatsLeft} left!
                          </Badge>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <h3 className="text-base font-semibold leading-snug">{tour.title}</h3>
                        <div className="mt-1 flex items-center gap-1 text-muted-foreground text-xs">
                          <MapPin className="h-3 w-3" />
                          {tour.location}
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <StarRating rating={tour.rating} />
                          <span className="text-xs text-muted-foreground">
                            {tour.rating.toFixed(1)}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {tour.duration}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t pt-3">
                          <div>
                            {tour.discount > 0 && (
                              <span className="text-xs text-muted-foreground line-through">
                                ৳{Math.round(tour.pricePerPerson).toLocaleString()}
                              </span>
                            )}
                            <p className="text-lg font-bold text-emerald-600">
                              ৳{Math.round(discountedPrice).toLocaleString()}
                              <span className="text-xs font-normal text-muted-foreground">/p</span>
                            </p>
                          </div>
                          <Button
                            size="sm"
                            className="gap-1 text-xs"
                            onClick={() => handleBookNow(tour)}
                          >
                            Book
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* View All Button */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Button
            variant="outline"
            size="lg"
            className="gap-2 px-8"
            onClick={() => navigate('tours')}
          >
            View All Tours
            <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
