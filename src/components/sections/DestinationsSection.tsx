'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/store/useAppStore';

interface Destination {
  name: string;
  image: string;
  tourCount: number;
  description: string;
  category: string;
}

const destinations: Destination[] = [
  {
    name: "Cox's Bazar",
    image: '/images/tour-coxs-bazar.jpg',
    tourCount: 12,
    description: 'World\'s longest natural sea beach',
    category: "Cox's Bazar",
  },
  {
    name: 'Sundarbans',
    image: '/images/tour-sundarbans.jpg',
    tourCount: 8,
    description: 'Home of the Royal Bengal Tiger',
    category: 'Sundarbans',
  },
  {
    name: 'Sylhet',
    image: '/images/tour-sylhet.jpg',
    tourCount: 10,
    description: 'Land of tea gardens and hills',
    category: 'Sylhet',
  },
  {
    name: 'Rangamati',
    image: '/images/tour-rangamati.jpg',
    tourCount: 7,
    description: 'Lake district of Bangladesh',
    category: 'Rangamati',
  },
  {
    name: "Saint Martin's",
    image: '/images/tour-saint-martin.jpg',
    tourCount: 6,
    description: "Bangladesh's only coral island",
    category: "Saint Martin's",
  },
  {
    name: 'Bandarban',
    image: '/images/tour-bandarban.jpg',
    tourCount: 9,
    description: 'Gateway to the Chittagong Hill Tracts',
    category: 'Bandarban',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function DestinationsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { setSearchFilters, navigate } = useAppStore();

  const handleExplore = (category: string) => {
    setSearchFilters({ category });
    navigate('tours');
  };

  return (
    <section ref={ref} className="relative bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm font-medium">
            <MapPin className="mr-1.5 h-3.5 w-3.5" />
            Destinations
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Popular{' '}
            <span className="gradient-text">Destinations</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg">
            Explore Bangladesh&apos;s most breathtaking locations
          </p>
        </motion.div>

        {/* Destinations Grid */}
        <motion.div
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {destinations.map((dest) => (
            <motion.div
              key={dest.name}
              variants={cardVariants}
              className="card-hover group relative cursor-pointer overflow-hidden rounded-2xl"
              onClick={() => handleExplore(dest.category)}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                {/* Tour Count Badge */}
                <div className="absolute top-4 right-4">
                  <Badge className="bg-white/90 text-emerald-700 backdrop-blur-sm hover:bg-white/90">
                    {dest.tourCount} Tours
                  </Badge>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
                  <h3 className="text-xl font-bold text-white md:text-2xl">
                    {dest.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/75">
                    {dest.description}
                  </p>

                  {/* Hover CTA */}
                  <motion.div
                    className="mt-4 flex items-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    initial={false}
                  >
                    <Button
                      size="sm"
                      className="gap-2 bg-white text-emerald-700 hover:bg-white/90"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleExplore(dest.category);
                      }}
                    >
                      Explore
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
