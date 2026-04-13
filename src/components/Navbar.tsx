'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Search,
  User,
  Menu,
  X,
  Phone,
  Leaf,
  Home,
  Compass,
  ImageIcon,
  BookOpen,
  HelpCircle,
  Mail,
  ChevronRight,
} from 'lucide-react';
import type { PageView } from '@/types';

const navLinks: { label: string; page: PageView; icon: React.ReactNode }[] = [
  { label: 'Home', page: 'home', icon: <Home className="size-4" /> },
  { label: 'Tours', page: 'tours', icon: <Compass className="size-4" /> },
  { label: 'Gallery', page: 'gallery', icon: <ImageIcon className="size-4" /> },
  { label: 'Blog', page: 'blog', icon: <BookOpen className="size-4" /> },
  { label: 'FAQ', page: 'faq', icon: <HelpCircle className="size-4" /> },
  { label: 'Contact', page: 'contact', icon: <Mail className="size-4" /> },
];

export default function Navbar() {
  const {
    currentPage,
    navigate,
    mobileMenuOpen,
    setMobileMenuOpen,
    searchFilters,
    setSearchFilters,
  } = useAppStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Focus search input when search opens
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  const handleNavigate = useCallback(
    (page: PageView) => {
      navigate(page);
      setMobileMenuOpen(false);
      setIsSearchOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [navigate, setMobileMenuOpen]
  );

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (searchQuery.trim()) {
        setSearchFilters({ query: searchQuery.trim() });
        handleNavigate('tours');
        setSearchQuery('');
      }
    },
    [searchQuery, setSearchFilters, handleNavigate]
  );

  const isTransparent = !isScrolled && currentPage === 'home';

  return (
    <>
      {/* ===== Top bar ===== */}
      {!isScrolled && (
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`fixed top-0 left-0 right-0 z-[51] transition-all duration-300 ${
            isTransparent
              ? 'bg-emerald-800/90 backdrop-blur-sm text-white'
              : 'bg-emerald-700 text-white'
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 flex items-center justify-between h-9 text-xs">
            <div className="flex items-center gap-1.5">
              <Phone className="size-3" />
              <span>+880 1700-000000</span>
              <span className="hidden sm:inline ml-2 text-emerald-200">|</span>
              <span className="hidden sm:inline ml-2">info@gogreentours.com</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline">Eco-Friendly Adventures</span>
              <Leaf className="size-3 text-emerald-300" />
            </div>
          </div>
        </motion.div>
      )}

      {/* ===== Main Navbar ===== */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
        className={`fixed top-0 sm:top-9 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-emerald-900/5 border-b border-emerald-100'
            : isTransparent
            ? 'bg-transparent'
            : 'bg-white/90 backdrop-blur-md shadow-sm'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <button
              onClick={() => handleNavigate('home')}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <div className="relative size-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-shadow duration-300">
                <Leaf className="size-5 text-white" />
                <div className="absolute -top-0.5 -right-0.5 size-3 bg-amber-400 rounded-full border-2 border-white" />
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-lg font-bold tracking-tight leading-none transition-colors duration-300 ${
                    isScrolled || !isTransparent
                      ? 'text-emerald-800'
                      : 'text-white'
                  }`}
                >
                  Go Green
                </span>
                <span
                  className={`text-[10px] font-medium uppercase tracking-[0.2em] leading-none mt-0.5 transition-colors duration-300 ${
                    isScrolled || !isTransparent
                      ? 'text-emerald-600'
                      : 'text-emerald-200'
                  }`}
                >
                  Tours & Travels
                </span>
              </div>
            </button>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <button
                    key={link.page}
                    onClick={() => handleNavigate(link.page)}
                    className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-300 group ${
                      isScrolled || !isTransparent
                        ? isActive
                          ? 'text-emerald-700'
                          : 'text-gray-600 hover:text-emerald-700'
                        : isActive
                        ? 'text-white'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-1.5">
                      {link.label}
                    </span>
                    {/* Active indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute inset-0 bg-emerald-500/10 rounded-lg"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    {/* Hover underline */}
                    {!isActive && (
                      <span
                        className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 bg-emerald-500 rounded-full transition-all duration-300 scale-x-0 group-hover:scale-x-100 ${
                          isScrolled || !isTransparent
                            ? 'w-6'
                            : 'w-6 bg-white/80'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(true)}
                className={`rounded-full transition-all duration-300 ${
                  isScrolled || !isTransparent
                    ? 'hover:bg-emerald-50 text-gray-600 hover:text-emerald-700'
                    : 'hover:bg-white/10 text-white/80 hover:text-white'
                }`}
              >
                <Search className="size-[18px]" />
              </Button>

              {/* User */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleNavigate('login')}
                className={`rounded-full transition-all duration-300 ${
                  isScrolled || !isTransparent
                    ? 'hover:bg-emerald-50 text-gray-600 hover:text-emerald-700'
                    : 'hover:bg-white/10 text-white/80 hover:text-white'
                }`}
              >
                <User className="size-[18px]" />
              </Button>

              {/* WhatsApp CTA */}
              <Button
                onClick={() =>
                  window.open('https://wa.me/8801700000000', '_blank')
                }
                className={`hidden sm:flex rounded-full px-4 gap-2 transition-all duration-300 ${
                  isScrolled || !isTransparent
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40'
                    : 'bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm border border-white/20'
                }`}
              >
                <Phone className="size-4" />
                <span className="text-sm font-medium">WhatsApp</span>
              </Button>

              {/* Mobile Hamburger */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(true)}
                className={`lg:hidden rounded-full transition-all duration-300 ${
                  isScrolled || !isTransparent
                    ? 'hover:bg-emerald-50 text-gray-600'
                    : 'hover:bg-white/10 text-white'
                }`}
              >
                <Menu className="size-5" />
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ===== Search Overlay ===== */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[15vh]"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -30, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -30, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <form onSubmit={handleSearch} className="flex items-center">
                <div className="flex-1 flex items-center px-5 py-4">
                  <Search className="size-5 text-emerald-600 shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search destinations, tours, experiences..."
                    className="flex-1 ml-3 text-lg text-gray-800 placeholder:text-gray-400 bg-transparent outline-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="m-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-6"
                >
                  Search
                </Button>
              </form>
              <div className="border-t border-gray-100 px-5 py-3">
                <p className="text-xs text-gray-400">
                  Try: &quot;Cox&apos;s Bazar&quot;, &quot;Sundarbans&quot;, &quot;Adventure tours&quot;
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== Mobile Menu ===== */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[55] bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl flex flex-col"
            >
              {/* Mobile Header */}
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="size-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <Leaf className="size-4 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-bold text-emerald-800 leading-none">
                      Go Green
                    </span>
                    <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-emerald-600 leading-none mt-0.5">
                      Tours & Travels
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="size-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  <X className="size-4 text-gray-600" />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="px-5 pt-4">
                <form onSubmit={handleSearch}>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                    <Input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search tours..."
                      className="pl-9 pr-4 h-11 rounded-xl border-gray-200 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/20"
                    />
                  </div>
                </form>
              </div>

              {/* Mobile Nav Links */}
              <div className="flex-1 overflow-y-auto py-4 px-3">
                <div className="space-y-1">
                  {navLinks.map((link, index) => {
                    const isActive = currentPage === link.page;
                    return (
                      <motion.button
                        key={link.page}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{
                          delay: 0.1 + index * 0.05,
                          duration: 0.3,
                        }}
                        onClick={() => handleNavigate(link.page)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`size-8 rounded-lg flex items-center justify-center ${
                              isActive
                                ? 'bg-emerald-100 text-emerald-600'
                                : 'bg-gray-100 text-gray-400'
                            }`}
                          >
                            {link.icon}
                          </span>
                          {link.label}
                        </span>
                        <ChevronRight className="size-4 text-gray-300" />
                      </motion.button>
                    );
                  })}
                </div>

                {/* Mobile Extra Links */}
                <div className="mt-6 pt-4 border-t border-gray-100 space-y-1">
                  <motion.button
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.3 }}
                    onClick={() => handleNavigate('login')}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all"
                  >
                    <span className="size-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400">
                      <User className="size-4" />
                    </span>
                    Login / Register
                  </motion.button>
                </div>
              </div>

              {/* Mobile Footer */}
              <div className="p-5 border-t border-gray-100 space-y-3">
                <Button
                  onClick={() =>
                    window.open('https://wa.me/8801700000000', '_blank')
                  }
                  className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white h-12 gap-2"
                >
                  <Phone className="size-4" />
                  <span className="font-medium">WhatsApp Us</span>
                </Button>
                <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400">
                  <Leaf className="size-3 text-emerald-500" />
                  <span>Eco-Friendly Adventures</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
