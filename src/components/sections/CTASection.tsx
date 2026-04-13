'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  Phone,
  Compass,
  Plane,
  MapPin,
  Mountain,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/useAppStore';

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useAppStore();

  return (
    <section ref={ref} className="relative overflow-hidden py-20 md:py-28">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-emerald-500 to-sky-500" />

      {/* Decorative pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, white 1px, transparent 1px),
                             radial-gradient(circle at 80% 20%, white 1px, transparent 1px),
                             radial-gradient(circle at 60% 80%, white 1px, transparent 1px)`,
            backgroundSize: '60px 60px, 40px 40px, 80px 80px',
          }}
        />
      </div>

      {/* Floating Travel Icons */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-[10%] left-[5%] text-white/15"
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Compass className="h-16 w-16 md:h-24 md:w-24" />
        </motion.div>
        <motion.div
          className="absolute top-[15%] right-[8%] text-white/10"
          animate={{ y: [0, 15, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <Plane className="h-14 w-14 md:h-20 md:w-20" />
        </motion.div>
        <motion.div
          className="absolute bottom-[15%] left-[10%] text-white/10"
          animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        >
          <MapPin className="h-12 w-12 md:h-16 md:w-16" />
        </motion.div>
        <motion.div
          className="absolute bottom-[20%] right-[12%] text-white/[0.08]"
          animate={{ y: [0, -18, 0], rotate: [0, -6, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        >
          <Mountain className="h-14 w-14 md:h-20 md:w-20" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Ready for Your Next{' '}
            <span className="text-amber-300">Adventure?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg md:text-xl">
            Let us plan your dream trip to Bangladesh&apos;s most beautiful
            destinations. From pristine beaches to misty mountains, we&apos;ve
            got you covered.
          </p>
        </motion.div>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Button
            size="lg"
            className="gap-2 bg-white px-8 text-base font-semibold text-emerald-700 shadow-xl hover:bg-white/90"
            onClick={() => navigate('tours')}
          >
            Browse Tours
            <ArrowRight className="h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="gap-2 border-2 border-white/40 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
            onClick={() => navigate('contact')}
          >
            <Phone className="h-5 w-5" />
            Contact Us
          </Button>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-white/70"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            Free cancellation
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            No hidden fees
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            Instant confirmation
          </span>
        </motion.div>
      </div>
    </section>
  );
}
