'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  HelpCircle, Search, MessageCircle, Phone, ChevronRight,
  CreditCard, Shield, Globe, MapPin, Clock, Users, FileText,
  Heart, AlertTriangle, Umbrella, CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useAppStore } from '@/store/useAppStore';

const faqCategories = ['All', 'Booking & Payment', 'Tours & Packages', 'Travel Info', 'Safety', 'General'] as const;
type FAQCategory = typeof faqCategories[number];

interface FAQItem {
  question: string;
  answer: string;
  category: FAQCategory;
  icon: React.ReactNode;
}

const faqItems: FAQItem[] = [
  {
    question: 'How do I book a tour?',
    answer: 'Booking a tour is easy! Simply browse our tour packages, select the one that interests you, click "Book Now", fill in your details including travel date and number of travelers, and complete the booking. You\'ll receive a confirmation email with your booking details within minutes.',
    category: 'Booking & Payment',
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept multiple payment methods including credit/debit cards (Visa, MasterCard), bKash, Nagad, Rocket, bank transfer, and cash payment at our office. For international payments, we accept PayPal and wire transfers.',
    category: 'Booking & Payment',
    icon: <CreditCard className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'Free cancellation is available up to 7 days before the travel date for a full refund. Cancellations made 3-7 days before receive a 50% refund. Cancellations within 3 days of travel are non-refundable. In case of extreme weather conditions, we offer full rescheduling or refund options.',
    category: 'Booking & Payment',
    icon: <AlertTriangle className="w-5 h-5 text-amber-500" />,
  },
  {
    question: 'Do you offer group discounts?',
    answer: 'Yes! We offer attractive group discounts for parties of 5 or more. Groups of 5-9 travelers receive 10% off, groups of 10-15 receive 15% off, and groups of 16+ receive custom pricing. Contact us directly for special corporate or educational group rates.',
    category: 'Tours & Packages',
    icon: <Users className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'What\'s included in the tour packages?',
    answer: 'Our standard packages include accommodation, transportation, meals as specified in the itinerary, guided tours with professional guides, entry fees to attractions, and applicable taxes. Specific inclusions vary by package and are clearly listed on each tour detail page.',
    category: 'Tours & Packages',
    icon: <Globe className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'Can I request a custom tour?',
    answer: 'Absolutely! We specialize in creating custom tour packages tailored to your preferences, budget, and schedule. Whether it\'s a romantic getaway, family vacation, corporate retreat, or photography expedition, our team will design the perfect itinerary for you. Contact us with your requirements.',
    category: 'Tours & Packages',
    icon: <MapPin className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'What is the best time to visit Bangladesh?',
    answer: 'The best time to visit Bangladesh is from October to March during the winter season. The weather is pleasant with cool temperatures and low humidity. March-May is hot and humid, while June-September is monsoon season with heavy rainfall. Each season offers unique experiences — monsoon season showcases lush green landscapes.',
    category: 'Travel Info',
    icon: <Clock className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'What documents do I need for traveling in Bangladesh?',
    answer: 'Foreign visitors need a valid passport with at least 6 months validity and a visa. Visas can be obtained from Bangladeshi embassies/consulates or on arrival at major airports for many nationalities. For domestic travel, Bangladeshi citizens need a valid national ID or passport.',
    category: 'Travel Info',
    icon: <FileText className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'Do I need travel insurance?',
    answer: 'While not mandatory, we strongly recommend travel insurance for all trips. It provides coverage for medical emergencies, trip cancellation, lost luggage, and other unforeseen events. We can help arrange comprehensive travel insurance at competitive rates when you book with us.',
    category: 'Travel Info',
    icon: <Umbrella className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'What health & safety measures do you have?',
    answer: 'We prioritize your safety with licensed and experienced guides, first-aid kits on all tours, sanitized transportation, vetted accommodation partners, 24/7 emergency support line, and comprehensive safety briefings before each activity. We follow all government health guidelines and protocols.',
    category: 'Safety',
    icon: <Shield className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'Is Bangladesh safe for tourists?',
    answer: 'Bangladesh is generally safe for tourists. The people are known for their hospitality and warmth. As with any travel destination, we recommend standard precautions: keep valuables secure, be aware of your surroundings, follow your guide\'s instructions, and avoid isolated areas at night. Our guided tours ensure maximum safety.',
    category: 'Safety',
    icon: <Heart className="w-5 h-5 text-rose-500" />,
  },
  {
    question: 'Can I modify my booking after confirmation?',
    answer: 'Yes, booking modifications are possible up to 3 days before the travel date. You can change the travel date, number of travelers, or even switch to a different tour package (subject to availability and price difference). Modifications may incur a small processing fee. Contact our support team for assistance.',
    category: 'Booking & Payment',
    icon: <FileText className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'Do you provide airport pickup and drop-off?',
    answer: 'Yes, we offer airport pickup and drop-off services for all our tour packages. This service is complimentary for our premium packages and available at an additional cost for standard packages. We provide comfortable, air-conditioned vehicles driven by professional, English-speaking drivers.',
    category: 'Travel Info',
    icon: <Globe className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'What should I pack for my trip?',
    answer: 'Essentials include comfortable walking shoes, lightweight clothing, sunscreen, insect repellent, a hat, a reusable water bottle, and any personal medications. For hill tract areas, bring a light jacket. During monsoon season, a rain jacket and waterproof bag are essential. We provide a detailed packing list upon booking.',
    category: 'General',
    icon: <HelpCircle className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'How can I contact support during my trip?',
    answer: 'We provide 24/7 customer support during your entire trip. You can reach us via our hotline number, WhatsApp, email, or through our mobile app. Your tour guide also carries a phone and can contact our support center at any time. Emergency contact details are provided on your booking confirmation.',
    category: 'General',
    icon: <Phone className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'Are your tours suitable for children?',
    answer: 'Many of our tours are family-friendly! We have specific family packages with kid-friendly activities and accommodations. Tours marked as "Family Friendly" on our website are suitable for children aged 4 and above. We can also customize itineraries to accommodate families with younger children.',
    category: 'Tours & Packages',
    icon: <Users className="w-5 h-5 text-emerald-600" />,
  },
  {
    question: 'What is your refund processing time?',
    answer: 'Refunds are processed within 5-7 business days for credit/debit card payments and 3-5 business days for mobile banking. Bank transfers may take up to 10 business days. You will receive email notifications at each step of the refund process. Refund amount will be credited to your original payment method.',
    category: 'Booking & Payment',
    icon: <CreditCard className="w-5 h-5 text-emerald-600" />,
  },
];

export default function FAQPage() {
  const navigate = useAppStore((s) => s.navigate);
  const [activeCategory, setActiveCategory] = useState<FAQCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFAQs = useMemo(() => {
    return faqItems.filter((faq) => {
      const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
      const matchesSearch = !searchQuery.trim() ||
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, React.ReactNode> = {
      'Booking & Payment': <CreditCard className="w-4 h-4" />,
      'Tours & Packages': <Globe className="w-4 h-4" />,
      'Travel Info': <MapPin className="w-4 h-4" />,
      'Safety': <Shield className="w-4 h-4" />,
      'General': <HelpCircle className="w-4 h-4" />,
    };
    return icons[category] || <HelpCircle className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="relative bg-gradient-to-br from-emerald-700 via-emerald-600 to-sky-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("/images/gallery-banner.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        </div>
        <div className="absolute top-10 left-20 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-sky-400/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30">
              <HelpCircle className="w-3.5 h-3.5 mr-1.5" />
              Help Center
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              Find answers to common questions about our tours, booking process, and travel information
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 flex items-center justify-center gap-2 text-sm text-white/70"
          >
            <button onClick={() => navigate('home')} className="hover:text-white transition-colors">Home</button>
            <span>/</span>
            <span className="text-white font-medium">FAQ</span>
          </motion.div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="max-w-3xl mx-auto px-4 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-xl shadow-lg border p-2"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 text-base rounded-lg border-0 shadow-none focus-visible:ring-0 h-12"
            />
          </div>
        </motion.div>
      </section>

      {/* Category Filters */}
      <section className="max-w-4xl mx-auto px-4 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2"
        >
          {faqCategories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className={
                activeCategory === cat
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg gap-1.5'
                  : 'rounded-lg gap-1.5'
              }
            >
              {getCategoryIcon(cat)}
              {cat}
            </Button>
          ))}
        </motion.div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {filteredFAQs.length > 0 ? (
            <div className="space-y-3">
              {filteredFAQs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="border shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value={`item-${index}`} className="border-0">
                        <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/50 transition-colors [&[data-state=open]]:bg-emerald-50/50 [&[data-state=open]]:text-emerald-700">
                          <div className="flex items-center gap-3 text-left">
                            <div className="flex-shrink-0">{faq.icon}</div>
                            <span className="font-medium">{faq.question}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-5">
                          <div className="pl-9">
                            <Badge variant="secondary" className="mb-3 text-xs">{faq.category}</Badge>
                            <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <HelpCircle className="w-16 h-16 mx-auto text-muted-foreground/40 mb-4" />
              <p className="text-muted-foreground text-lg">No matching questions found</p>
              <p className="text-muted-foreground/70 text-sm mt-1">Try adjusting your search or category filter</p>
            </div>
          )}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { number: '500+', label: 'Happy Travelers' },
            { number: '50+', label: 'Tour Packages' },
            { number: '15+', label: 'Destinations' },
            { number: '4.9', label: 'Average Rating' },
          ].map((stat) => (
            <Card key={stat.label} className="text-center p-6 border shadow-sm">
              <div className="text-2xl md:text-3xl font-bold text-emerald-600">{stat.number}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </Card>
          ))}
        </motion.div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="bg-gradient-to-r from-emerald-600 to-sky-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-80" />
            <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Our travel experts are here to help! Reach out to us and we&apos;ll get back to you within 24 hours.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-emerald-700 hover:bg-white/90 font-semibold rounded-lg gap-2"
                onClick={() => navigate('contact')}
              >
                <MessageCircle className="w-4 h-4" />
                Contact Us
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 rounded-lg gap-2"
                onClick={() => window.open('tel:+8801700000000')}
              >
                <Phone className="w-4 h-4" />
                Call: +880 1700-000000
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
