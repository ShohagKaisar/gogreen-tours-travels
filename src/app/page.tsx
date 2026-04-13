'use client';

import { useEffect, useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Gift, Plane, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/useAppStore';
import type { PageView } from '@/types';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/components/pages/HomePage';
import ToursPage from '@/components/pages/ToursPage';
import TourDetailPage from '@/components/pages/TourDetailPage';
import BookingPage from '@/components/pages/BookingPage';
import BookingConfirmationPage from '@/components/pages/BookingConfirmationPage';
import GalleryPage from '@/components/pages/GalleryPage';
import BlogPage from '@/components/pages/BlogPage';
import BlogDetailPage from '@/components/pages/BlogDetailPage';
import FAQPage from '@/components/pages/FAQPage';
import ContactPage from '@/components/pages/ContactPage';
import AuthPage from '@/components/pages/AuthPage';
import DashboardPage from '@/components/pages/DashboardPage';
import AdminDashboard from '@/components/pages/AdminDashboard';

// WhatsApp floating button component
function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/8801700000000?text=Hi!%20I'm%20interested%20in%20your%20tour%20packages."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white pl-4 pr-5 py-3 rounded-full shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all duration-300 group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      <span className="text-sm font-semibold hidden sm:inline">Quick Booking</span>
    </motion.a>
  );
}

// Seasonal offer top banner
function SeasonalOfferBanner({ onClose }: { onClose: () => void }) {
  const { navigate } = useAppStore();

  return (
    <div className="relative bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 text-white overflow-hidden">
      <div className="absolute inset-0 animate-shimmer" />
      <div className="relative mx-auto max-w-7xl px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center justify-center gap-3 text-sm w-full">
          <Gift className="w-4 h-4 shrink-0 text-amber-300 animate-pulse" />
          <span className="font-medium">
            <span className="hidden sm:inline">🎉 Summer Special!</span>
            <span className="sm:hidden">🎉 Summer Deal!</span>{' '}
            Get up to <span className="font-bold text-amber-300">20% OFF</span> on select tours.
            Limited time only!
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => { navigate('tours'); onClose(); }}
            className="text-white hover:bg-white/20 hover:text-white p-0 h-auto font-semibold text-sm gap-1 shrink-0"
          >
            Book Now <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
        <button
          onClick={onClose}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/20 transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

// Exit-intent popup
function ExitIntentPopup({ onClose }: { onClose: () => void }) {
  const { navigate } = useAppStore();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.8, y: 30, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden"
      >
        {/* Decorative top */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-8 pt-8 pb-12 text-center text-white relative">
          <div className="absolute top-4 right-4">
            <button onClick={onClose} className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Gift className="w-16 h-16 mx-auto mb-3 text-amber-300" />
          </motion.div>
          <h3 className="text-2xl font-bold">Wait! Don&apos;t Leave Yet!</h3>
          <p className="text-white/80 text-sm mt-1">We have a special gift for you</p>
        </div>

        {/* Content */}
        <div className="px-8 py-8 -mt-6 bg-white rounded-t-3xl">
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-5 mb-6 text-center border border-emerald-100">
            <Sparkles className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
            <p className="text-3xl font-bold gradient-text mb-1">15% OFF</p>
            <p className="text-sm text-muted-foreground">Your exclusive discount code</p>
            <div className="mt-3 inline-flex items-center gap-2 bg-white px-4 py-2 rounded-lg border-2 border-dashed border-emerald-300">
              <span className="font-mono font-bold text-emerald-700 text-lg tracking-wider">GOGREEN15</span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground text-center mb-5">
            Use this code at checkout for any tour package. Valid for the next 24 hours only!
          </p>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 rounded-xl"
              onClick={onClose}
            >
              Maybe Later
            </Button>
            <Button
              className="flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 gap-2"
              onClick={() => { navigate('tours'); onClose(); }}
            >
              <Plane className="w-4 h-4" />
              Browse Tours
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const pageComponents: Record<PageView, React.ComponentType> = {
  home: HomePage,
  tours: ToursPage,
  'tour-detail': TourDetailPage,
  booking: BookingPage,
  'booking-confirmation': BookingConfirmationPage,
  gallery: GalleryPage,
  blog: BlogPage,
  'blog-detail': BlogDetailPage,
  faq: FAQPage,
  contact: ContactPage,
  login: AuthPage,
  register: AuthPage,
  dashboard: DashboardPage,
  admin: AdminDashboard,
};

export default function App() {
  const currentPage = useAppStore((s) => s.currentPage);
  const [showBanner, setShowBanner] = useState(true);
  const [showExitPopup, setShowExitPopup] = useState(false);
  const exitPopupShown = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Exit intent detection (desktop only)
  const handleMouseLeave = useCallback((e: MouseEvent) => {
    if (e.clientY <= 0 && !exitPopupShown[0]) {
      setShowExitPopup(true);
      exitPopupShown[1](true);
    }
  }, [exitPopupShown]);

  useEffect(() => {
    // Only show exit popup on desktop for home and tours pages
    if (currentPage === 'home' || currentPage === 'tours') {
      document.addEventListener('mouseleave', handleMouseLeave);
      return () => document.removeEventListener('mouseleave', handleMouseLeave);
    }
  }, [currentPage, handleMouseLeave]);

  const PageComponent = pageComponents[currentPage];
  const isFullPage = ['login', 'register'].includes(currentPage);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Seasonal Offer Banner */}
      <AnimatePresence>
        {showBanner && !isFullPage && currentPage === 'home' && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <SeasonalOfferBanner onClose={() => setShowBanner(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {PageComponent ? <PageComponent /> : (
              <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-2xl font-bold gradient-text mb-2">Go Green Tours & Travels</h1>
                  <p className="text-muted-foreground">Page not found</p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      {!isFullPage && <Footer />}
      <WhatsAppButton />

      {/* Exit Intent Popup */}
      <AnimatePresence>
        {showExitPopup && (
          <ExitIntentPopup onClose={() => setShowExitPopup(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
