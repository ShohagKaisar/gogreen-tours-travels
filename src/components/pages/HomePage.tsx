'use client';

import HeroSection from '@/components/sections/HeroSection';
import DestinationsSection from '@/components/sections/DestinationsSection';
import FeaturedToursSection from '@/components/sections/FeaturedToursSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CTASection from '@/components/sections/CTASection';
import NewsletterSection from '@/components/sections/NewsletterSection';

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <DestinationsSection />
      <FeaturedToursSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <CTASection />
      <NewsletterSection />
    </div>
  );
}
