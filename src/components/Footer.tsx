'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Leaf,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  ChevronRight,
  Send,
  Heart,
  Globe,
  Shield,
} from 'lucide-react';
import type { PageView } from '@/types';

const quickLinks: { label: string; page: PageView }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'home' },
  { label: 'Tours', page: 'tours' },
  { label: 'Blog', page: 'blog' },
  { label: 'Contact', page: 'contact' },
];

const destinations = [
  "Cox's Bazar",
  'Sundarbans',
  'Sylhet',
  'Rangamati',
  "Saint Martin's",
  'Bandarban',
];

const socialLinks = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
];

const footerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function Footer() {
  const { navigate } = useAppStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleNavigate = useCallback(
    (page: PageView) => {
      navigate(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [navigate]
  );

  const handleSubscribe = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!email.trim() || isSubscribing) return;

      setIsSubscribing(true);
      try {
        const res = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email.trim() }),
        });
        if (res.ok) {
          setSubscribed(true);
          setEmail('');
          setTimeout(() => setSubscribed(false), 4000);
        }
      } catch {
        // silently fail
      } finally {
        setIsSubscribing(false);
      }
    },
    [email, isSubscribing]
  );

  return (
    <footer className="relative bg-gradient-to-b from-emerald-900 via-emerald-950 to-gray-950 text-white overflow-hidden">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[60px] sm:h-[80px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V100H0V40Z"
            fill="currentColor"
            className="text-emerald-900"
          />
        </svg>
      </div>

      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-400/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        variants={footerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-8"
      >
        {/* ===== Main Footer Grid ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16">
          {/* Column 1: Brand & Info */}
          <motion.div variants={itemVariants} className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-5">
              <div className="size-11 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Leaf className="size-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white leading-none">
                  Go Green
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-300 leading-none mt-0.5">
                  Tours & Travels
                </span>
              </div>
            </div>
            <p className="text-emerald-200/70 text-sm leading-relaxed mb-6 max-w-xs">
              Discover Bangladesh&apos;s hidden gems with eco-friendly tours.
              We create unforgettable travel experiences while preserving
              nature&apos;s beauty for future generations.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="size-9 rounded-lg bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/30 flex items-center justify-center text-emerald-300/60 hover:text-emerald-300 transition-all duration-300"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300 mb-5 flex items-center gap-2">
              <div className="w-6 h-0.5 bg-emerald-500 rounded-full" />
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavigate(link.page)}
                    className="group flex items-center gap-2 text-sm text-emerald-200/70 hover:text-white transition-colors duration-200"
                  >
                    <ChevronRight className="size-3 text-emerald-500/50 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all duration-200" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Popular Destinations */}
          <motion.div variants={itemVariants}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300 mb-5 flex items-center gap-2">
              <div className="w-6 h-0.5 bg-emerald-500 rounded-full" />
              Top Destinations
            </h3>
            <ul className="space-y-2.5">
              {destinations.map((dest) => (
                <li key={dest}>
                  <button
                    onClick={() => {
                      navigate('tours');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group flex items-center gap-2 text-sm text-emerald-200/70 hover:text-white transition-colors duration-200"
                  >
                    <Globe className="size-3 text-emerald-500/50 group-hover:text-emerald-400 transition-colors duration-200" />
                    {dest}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Newsletter & Contact */}
          <motion.div variants={itemVariants}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300 mb-5 flex items-center gap-2">
              <div className="w-6 h-0.5 bg-emerald-500 rounded-full" />
              Stay Connected
            </h3>

            {/* Newsletter */}
            <div className="mb-6">
              <p className="text-sm text-emerald-200/70 mb-3">
                Get exclusive deals and travel tips.
              </p>
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="h-10 pl-3 pr-3 rounded-lg bg-white/5 border-white/10 text-white placeholder:text-emerald-300/40 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20 text-sm"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={!email.trim() || isSubscribing || subscribed}
                  className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white h-10 gap-2 text-sm font-medium disabled:opacity-60 transition-all duration-300"
                >
                  {subscribed ? (
                    <>
                      <Heart className="size-4 text-rose-300" />
                      Subscribed!
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-2.5 text-sm">
                <MapPin className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-emerald-200/70">
                  Gulshan-2, Dhaka, Bangladesh
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Phone className="size-4 text-emerald-400 shrink-0" />
                <span className="text-emerald-200/70">+880 1700-000000</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Mail className="size-4 text-emerald-400 shrink-0" />
                <span className="text-emerald-200/70">
                  info@gogreentours.com
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Clock className="size-4 text-emerald-400 shrink-0" />
                <span className="text-emerald-200/70">
                  Sat - Thu: 9:00 AM - 8:00 PM
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ===== Trust Badges ===== */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-6 py-8 mb-8 border-t border-white/5"
        >
          {[
            { icon: Shield, text: 'Secure Booking' },
            { icon: Leaf, text: 'Eco Certified' },
            { icon: Heart, text: 'Trusted by 5000+' },
            { icon: Globe, text: '50+ Destinations' },
          ].map((badge) => (
            <div
              key={badge.text}
              className="flex items-center gap-2 text-emerald-300/50 text-xs"
            >
              <badge.icon className="size-4" />
              <span>{badge.text}</span>
            </div>
          ))}
        </motion.div>

        {/* ===== Bottom Bar ===== */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5"
        >
          <p className="text-xs text-emerald-300/40 flex items-center gap-1">
            &copy; 2026 Go Green Tours & Travels. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <button className="text-emerald-300/40 hover:text-emerald-300/70 transition-colors">
              Privacy Policy
            </button>
            <span className="text-emerald-300/20">|</span>
            <button className="text-emerald-300/40 hover:text-emerald-300/70 transition-colors">
              Terms & Conditions
            </button>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
