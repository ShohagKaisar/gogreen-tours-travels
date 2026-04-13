'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, Users, MapPin, ChevronDown, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAppStore } from '@/store/useAppStore';

const destinations = [
  "Cox's Bazar",
  'Sundarbans',
  'Sylhet',
  'Rangamati',
  "Saint Martin's",
  'Bandarban',
  'Sajek Valley',
  'Paharpur',
];

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.15,
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function HeroSection() {
  const [selectedDestination, setSelectedDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState('1');
  const { setSearchFilters, navigate } = useAppStore();

  const handleSearch = () => {
    setSearchFilters({
      query: selectedDestination || '',
    });
    navigate('tours');
  };

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-coxs-bazar.jpg"
          alt="Beautiful Bangladesh landscape"
          className="h-full w-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Animated Floating Clouds */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-[15%] left-[-10%] text-white/10"
          animate={{ x: [0, 1200, 2400] }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        >
          <CloudIcon className="h-20 w-20 md:h-28 md:w-28" />
        </motion.div>
        <motion.div
          className="absolute top-[25%] left-[-5%] text-white/[0.07]"
          animate={{ x: [0, 1200, 2400] }}
          transition={{ duration: 55, repeat: Infinity, ease: 'linear', delay: 10 }}
        >
          <CloudIcon className="h-16 w-16 md:h-24 md:w-24" />
        </motion.div>
        <motion.div
          className="absolute top-[10%] left-[5%] text-white/[0.05]"
          animate={{ x: [0, 1200, 2400] }}
          transition={{ duration: 65, repeat: Infinity, ease: 'linear', delay: 20 }}
        >
          <CloudIcon className="h-14 w-14 md:h-20 md:w-20" />
        </motion.div>

        {/* Floating Birds */}
        <motion.div
          className="absolute top-[30%] left-[-8%]"
          animate={{ x: [0, 1400, 2800] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          <BirdIcon />
        </motion.div>
        <motion.div
          className="absolute top-[22%] left-[-3%]"
          animate={{ x: [0, 1400, 2800] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear', delay: 5 }}
        >
          <BirdIcon className="scale-75" />
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        {/* Green Badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="mb-6"
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-white">
            <Compass className="h-4 w-4" />
            Your Adventure Starts Here
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Explore Bangladesh&apos;s{' '}
          <span className="relative">
            <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 bg-clip-text text-transparent">
              Hidden Paradise
            </span>
            <motion.span
              className="absolute -bottom-2 left-0 h-1 rounded-full bg-gradient-to-r from-amber-300 to-yellow-200"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: 1.5, duration: 0.8 }}
            />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg md:text-xl"
        >
          Discover breathtaking landscapes, vibrant culture, and unforgettable
          adventures with Go Green Tours & Travels
        </motion.p>

        {/* Search Bar */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="mt-10 w-full max-w-4xl"
        >
          <div className="glass rounded-2xl p-3 md:p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-2">
              {/* Destination */}
              <div className="flex flex-1 items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5">
                <MapPin className="h-5 w-5 shrink-0 text-white/70" />
                <Select value={selectedDestination} onValueChange={setSelectedDestination}>
                  <SelectTrigger className="h-auto w-full border-0 bg-transparent p-0 text-sm text-white shadow-none focus:ring-0 [&>span]:text-white [&>svg]:hidden">
                    <SelectValue placeholder="Select Destination" />
                  </SelectTrigger>
                  <SelectContent>
                    {destinations.map((dest) => (
                      <SelectItem key={dest} value={dest}>
                        {dest}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date */}
              <div className="flex flex-1 items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5">
                <Calendar className="h-5 w-5 shrink-0 text-white/70" />
                <Input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="h-auto w-full border-0 bg-transparent p-0 text-sm text-white shadow-none placeholder:text-white/50 focus-visible:ring-0 [&::-webkit-calendar-picker-indicator]:invert"
                  placeholder="Travel Date"
                />
              </div>

              {/* Travelers */}
              <div className="flex flex-1 items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5">
                <Users className="h-5 w-5 shrink-0 text-white/70" />
                <Select value={travelers} onValueChange={setTravelers}>
                  <SelectTrigger className="h-auto w-full border-0 bg-transparent p-0 text-sm text-white shadow-none focus:ring-0 [&>span]:text-white [&>svg]:hidden">
                    <SelectValue placeholder="Travelers" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <SelectItem key={num} value={String(num)}>
                        {num} {num === 1 ? 'Traveler' : 'Travelers'}
                      </SelectItem>
                    ))}
                    <SelectItem value="10+">10+ Travelers</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Search Button */}
              <Button
                size="lg"
                onClick={handleSearch}
                className="flex h-12 w-full items-center gap-2 bg-white px-8 text-base font-semibold text-emerald-700 shadow-lg hover:bg-white/90 md:w-auto"
              >
                <Search className="h-5 w-5" />
                Search
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/70"
        >
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            5000+ Happy Travelers
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            200+ Tour Packages
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            50+ Destinations
          </span>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs font-medium tracking-widest text-white/60 uppercase">
            Scroll Down
          </span>
          <ChevronDown className="h-6 w-6 text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* Custom SVG Cloud Icon */
function CloudIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 60"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M82.5 47.5H17.5C7.8 47.5 0 39.7 0 30S7.8 12.5 17.5 12.5c1.7 0 3.3.2 4.9.7C26.1 5.1 33.7 0 42.5 0c13.5 0 24.6 10.2 26.1 23.3C78.2 24.5 85.3 30.8 87 39c.3 1.5.5 3 .5 4.5 0 2.1-1.9 4-4 4z" />
    </svg>
  );
}

/* Custom SVG Bird Icon */
function BirdIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="40"
      height="20"
      viewBox="0 0 40 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 10C5 5 10 5 15 8C17 6 20 4 23 5C25 3 28 2 30 4C32 2 35 3 37 5L40 4"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M0 10C5 15 10 15 15 12C17 14 20 16 23 15C25 17 28 18 30 16C32 18 35 17 37 15L40 16"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
