'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import type { Review } from '@/types';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rating
              ? 'fill-amber-400 text-amber-400'
              : 'fill-muted text-muted'
          }`}
        />
      ))}
    </div>
  );
}

function TestimonialSkeleton() {
  return (
    <div className="w-[320px] shrink-0 px-3 md:w-[400px]">
      <Card className="rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div>
            <Skeleton className="h-5 w-28 rounded" />
            <Skeleton className="mt-1 h-4 w-16 rounded" />
          </div>
        </div>
        <Skeleton className="mt-4 h-4 w-20 rounded" />
        <Skeleton className="mt-3 h-4 w-full rounded" />
        <Skeleton className="mt-2 h-4 w-3/4 rounded" />
      </Card>
    </div>
  );
}

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch('/api/reviews?limit=6');
        const data = await res.json();
        setReviews(data.reviews || []);
      } catch (err) {
        console.error('Failed to fetch reviews:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, []);

  const checkScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    checkScroll();
    container.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);
    return () => {
      container.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll, loading]);

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const cardWidth = container.querySelector('[data-card]')?.offsetWidth || 400;
    const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  // Auto-scroll
  useEffect(() => {
    if (loading || reviews.length === 0) return;
    const interval = setInterval(() => {
      const container = scrollContainerRef.current;
      if (!container) return;
      if (
        container.scrollLeft >=
        container.scrollWidth - container.clientWidth - 10
      ) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scroll('right');
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [loading, reviews.length]);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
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
            <Quote className="mr-1.5 h-3.5 w-3.5" />
            Testimonials
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            What Our{' '}
            <span className="gradient-text">Travelers Say</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg">
            Real experiences from verified travelers
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative mt-14">
          {/* Navigation Arrows */}
          {canScrollLeft && (
            <Button
              variant="outline"
              size="icon"
              className="absolute -left-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-background shadow-lg md:flex"
              onClick={() => scroll('left')}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          )}
          {canScrollRight && (
            <Button
              variant="outline"
              size="icon"
              className="absolute -right-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-background shadow-lg md:flex"
              onClick={() => scroll('right')}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          )}

          {/* Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-5 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory"
          >
            {loading ? (
              <>
                <TestimonialSkeleton />
                <TestimonialSkeleton />
                <TestimonialSkeleton />
              </>
            ) : reviews.length === 0 ? (
              <div className="flex w-full items-center justify-center py-12">
                <p className="text-muted-foreground text-lg">
                  No reviews yet. Be the first to share your experience!
                </p>
              </div>
            ) : (
              reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  className="w-[300px] shrink-0 snap-start px-1 sm:w-[350px] md:w-[400px]"
                  initial={{ opacity: 0, x: 40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.5,
                  }}
                >
                  <Card
                    data-card
                    className="h-full rounded-2xl border-0 bg-gradient-to-br from-white to-white/80 p-6 shadow-md backdrop-blur-sm transition-shadow duration-300 hover:shadow-lg"
                  >
                    {/* Quote Icon */}
                    <Quote className="mb-3 h-8 w-8 text-emerald-200" />

                    {/* Comment */}
                    <p className="text-sm leading-relaxed text-foreground/80 line-clamp-4">
                      &ldquo;{review.comment}&rdquo;
                    </p>

                    {/* Review Title */}
                    {review.title && (
                      <p className="mt-3 text-sm font-semibold text-foreground">
                        {review.title}
                      </p>
                    )}

                    {/* Rating */}
                    <div className="mt-3">
                      <StarRating rating={review.rating} />
                    </div>

                    {/* User Info */}
                    <div className="mt-5 flex items-center gap-3 border-t pt-4">
                      <Avatar className="h-11 w-11">
                        {review.user?.avatar ? (
                          <AvatarImage
                            src={review.user.avatar}
                            alt={review.user.name || ''}
                          />
                        ) : null}
                        <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-sky-400 text-sm font-semibold text-white">
                          {getInitials(review.user?.name || 'Traveler')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">
                          {review.user?.name || 'Anonymous Traveler'}
                        </p>
                        <div className="flex items-center gap-2">
                          {review.isVerified && (
                            <span className="flex items-center gap-1 text-xs text-emerald-600">
                              <CheckCircle className="h-3 w-3" />
                              Verified Traveler
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))
            )}
          </div>

          {/* Mobile Navigation */}
          <div className="mt-4 flex items-center justify-center gap-3 md:hidden">
            <Button
              variant="outline"
              size="sm"
              disabled={!canScrollLeft}
              onClick={() => scroll('left')}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-xs text-muted-foreground">Swipe or tap</span>
            <Button
              variant="outline"
              size="sm"
              disabled={!canScrollRight}
              onClick={() => scroll('right')}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
