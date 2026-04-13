'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MapPin, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/store/useAppStore';

const galleryCategories = ['All', 'Beach', 'Nature', 'Adventure', 'Culture', 'Food'] as const;
type GalleryCategory = typeof galleryCategories[number];

interface GalleryItem {
  id: number;
  src: string;
  title: string;
  category: GalleryCategory;
  location: string;
  height: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, src: '/images/tour-saint-martin.jpg', title: 'Saint Martin Island', category: 'Beach', location: 'Cox\'s Bazar', height: 'h-80' },
  { id: 2, src: '/images/tour-sundarbans.jpg', title: 'Sundarbans Mangrove Forest', category: 'Nature', location: 'Khulna', height: 'h-64' },
  { id: 3, src: '/images/tour-rangamati.jpg', title: 'Rangamati Lake', category: 'Nature', location: 'Chittagong Hill Tracts', height: 'h-96' },
  { id: 4, src: '/images/gallery-adventure.jpg', title: 'Hiking Adventure', category: 'Adventure', location: 'Bandarban', height: 'h-72' },
  { id: 5, src: '/images/gallery-food.jpg', title: 'Traditional Bengali Cuisine', category: 'Food', location: 'Old Dhaka', height: 'h-64' },
  { id: 6, src: '/images/tour-sajek.jpg', title: 'Sajek Valley', category: 'Nature', location: 'Rangamati', height: 'h-80' },
  { id: 7, src: '/images/tour-bandarban.jpg', title: 'Bandarban Hills', category: 'Adventure', location: 'Bandarban', height: 'h-96' },
  { id: 8, src: '/images/gallery-river.jpg', title: 'River Cruise', category: 'Culture', location: 'Sylhet', height: 'h-64' },
  { id: 9, src: '/images/gallery-hotel.jpg', title: 'Luxury Resort', category: 'Culture', location: 'Cox\'s Bazar', height: 'h-72' },
  { id: 10, src: '/images/tour-sylhet.jpg', title: 'Tea Gardens of Sylhet', category: 'Nature', location: 'Sylhet', height: 'h-80' },
  { id: 11, src: '/images/tour-paharpur.jpg', title: 'Ancient Buddhist Monastery', category: 'Culture', location: 'Naogaon', height: 'h-64' },
  { id: 12, src: '/images/gallery-banner.jpg', title: 'Scenic Bangladesh', category: 'Nature', location: 'Various', height: 'h-96' },
  { id: 13, src: '/images/tour-coxs-bazar.jpg', title: 'Cox\'s Bazar Sea Beach', category: 'Beach', location: 'Cox\'s Bazar', height: 'h-72' },
  { id: 14, src: '/images/hero-coxs-bazar.jpg', title: 'Golden Beach Sunset', category: 'Beach', location: 'Cox\'s Bazar', height: 'h-64' },
];

export default function GalleryPage() {
  const navigate = useAppStore((s) => s.navigate);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  const currentItem = filteredItems[currentIndex];

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="relative bg-gradient-to-br from-emerald-700 via-emerald-600 to-sky-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("/images/gallery-banner.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        </div>
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-sky-400/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30">
              <Camera className="w-3.5 h-3.5 mr-1.5" />
              Explore Bangladesh
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Photo Gallery</h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              Discover the breathtaking beauty of Bangladesh through our curated collection of travel photographs
            </p>
          </motion.div>
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 flex items-center justify-center gap-2 text-sm text-white/70"
          >
            <button onClick={() => navigate('home')} className="hover:text-white transition-colors">Home</button>
            <span>/</span>
            <span className="text-white font-medium">Gallery</span>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 -mt-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-xl shadow-lg border p-2 flex flex-wrap justify-center gap-2"
        >
          {galleryCategories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className={
                activeCategory === cat
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg'
                  : 'text-muted-foreground hover:text-foreground rounded-lg'
              }
            >
              {cat}
            </Button>
          ))}
        </motion.div>
      </section>

      {/* Gallery Grid - Masonry Style */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="break-inside-avoid group cursor-pointer relative overflow-hidden rounded-xl shadow-md"
                onClick={() => openLightbox(index)}
              >
                <div className={`relative ${item.height}`}>
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <Badge className="bg-emerald-600 text-white mb-2 text-xs">{item.category}</Badge>
                      <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                      <div className="flex items-center gap-1 text-white/80 text-sm mt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                        <ZoomIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <Camera className="w-16 h-16 mx-auto text-muted-foreground/40 mb-4" />
            <p className="text-muted-foreground text-lg">No photos found in this category</p>
          </div>
        )}
      </section>

      {/* Lightbox */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-5xl w-full p-0 bg-black/95 border-white/10">
          <DialogTitle className="sr-only">{currentItem?.title}</DialogTitle>
          <div className="relative flex items-center justify-center min-h-[60vh] max-h-[85vh]">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-50 text-white hover:bg-white/20 rounded-full"
              onClick={closeLightbox}
            >
              <X className="w-6 h-6" />
            </Button>

            {/* Prev Button */}
            {filteredItems.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 z-50 text-white hover:bg-white/20 rounded-full"
                onClick={goToPrev}
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
            )}

            {/* Image */}
            <AnimatePresence mode="wait">
              {currentItem && (
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-[60vh] max-h-[80vh]"
                >
                  <Image
                    src={currentItem.src}
                    alt={currentItem.title}
                    fill
                    className="object-contain"
                    sizes="90vw"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Next Button */}
            {filteredItems.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 z-50 text-white hover:bg-white/20 rounded-full"
                onClick={goToNext}
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            )}

            {/* Info Bar */}
            {currentItem && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <Badge className="bg-emerald-600 text-white mb-2">{currentItem.category}</Badge>
                    <h3 className="text-white font-semibold text-xl">{currentItem.title}</h3>
                    <div className="flex items-center gap-1 text-white/70 text-sm mt-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {currentItem.location}
                    </div>
                  </div>
                  <div className="text-white/60 text-sm">
                    {currentIndex + 1} / {filteredItems.length}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-emerald-600 to-sky-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold mb-4">Inspired? Start Planning Your Trip!</h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Let us help you create unforgettable memories. Browse our tour packages and book your dream vacation today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-emerald-700 hover:bg-white/90 font-semibold rounded-lg"
                onClick={() => navigate('tours')}
              >
                View Tour Packages
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 rounded-lg"
                onClick={() => navigate('contact')}
              >
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
