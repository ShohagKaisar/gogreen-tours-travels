'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, BadgeDollarSign, Phone, Shield, Users, Globe, Compass, Calendar } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
  isInView: boolean;
}

function FeatureCard({ icon, title, description, index, isInView }: FeatureCardProps) {
  return (
    <motion.div
      className="card-hover group relative overflow-hidden rounded-2xl border bg-background p-6 text-center md:p-8"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.15,
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {/* Subtle gradient background on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-sky-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-sky-500 text-white shadow-lg shadow-emerald-500/20">
          {icon}
        </div>
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

interface CounterItemProps {
  target: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
  isInView: boolean;
  delay: number;
}

function CounterItem({ target, suffix, label, icon, isInView, delay }: CounterItemProps) {
  const [count, setCount] = useState(0);

  const animateCount = useCallback(() => {
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  useEffect(() => {
    if (isInView) {
      const timeout = setTimeout(() => {
        const cleanup = animateCount();
        return cleanup;
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [isInView, animateCount, delay]);

  return (
    <motion.div
      className="flex flex-col items-center gap-2 text-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.5 }}
    >
      <div className="text-muted-foreground">{icon}</div>
      <p className="text-3xl font-bold md:text-4xl">
        <span className="gradient-text">
          {count.toLocaleString()}{suffix}
        </span>
      </p>
      <span className="text-sm text-muted-foreground">{label}</span>
    </motion.div>
  );
}

export default function WhyChooseUsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: <MapPin className="h-7 w-7" />,
      title: 'Expert Guides',
      description: 'Certified local guides who know every hidden gem and secret trail in Bangladesh.',
    },
    {
      icon: <BadgeDollarSign className="h-7 w-7" />,
      title: 'Best Price Guarantee',
      description: 'We match any competitor\'s price. Get the best deal without compromising quality.',
    },
    {
      icon: <Phone className="h-7 w-7" />,
      title: '24/7 Support',
      description: 'Round the clock customer assistance. We\'re always here when you need us.',
    },
    {
      icon: <Shield className="h-7 w-7" />,
      title: 'Secure Booking',
      description: '100% safe and secure booking process with flexible cancellation policies.',
    },
  ];

  const counters = [
    { target: 5000, suffix: '+', label: 'Happy Travelers', icon: <Users className="h-5 w-5" /> },
    { target: 200, suffix: '+', label: 'Tour Packages', icon: <Compass className="h-5 w-5" /> },
    { target: 50, suffix: '+', label: 'Destinations', icon: <Globe className="h-5 w-5" /> },
    { target: 8, suffix: '+', label: 'Years Experience', icon: <Calendar className="h-5 w-5" /> },
  ];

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
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Why Choose{' '}
            <span className="gradient-text">Go Green Tours?</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg">
            Your trusted travel partner since 2015
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Divider */}
        <div className="section-divider mx-auto mt-20 max-w-xl" />

        {/* Counter Section */}
        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
          {counters.map((counter, index) => (
            <CounterItem
              key={counter.label}
              target={counter.target}
              suffix={counter.suffix}
              label={counter.label}
              icon={counter.icon}
              isInView={isInView}
              delay={200 + index * 150}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
