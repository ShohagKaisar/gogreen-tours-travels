'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Clock,
  Users,
  Calendar,
  Shield,
  Ban,
  BadgeCheck,
  CreditCard,
  Mail,
  Phone,
  User,
  FileText,
  Minus,
  Plus,
  Check,
  AlertCircle,
  Loader2,
  Sparkles,
  Tag,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/store/useAppStore';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  travelersCount?: string;
  travelDate?: string;
  terms?: string;
}

export default function BookingPage() {
  const { selectedTour, navigate, goBack, setBookingData, bookingData } = useAppStore();
  const [formData, setFormData] = useState({
    fullName: bookingData.fullName || '',
    email: bookingData.email || '',
    phone: bookingData.phone || '',
    travelersCount: bookingData.travelersCount || 1,
    travelDate: bookingData.travelDate || '',
    specialNotes: bookingData.specialNotes || '',
    termsAccepted: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const tour = selectedTour;

  // Reset form when tour changes
  useEffect(() => {
    if (tour) {
      setFormData((prev) => ({
        ...prev,
        travelersCount: bookingData.travelersCount || prev.travelersCount,
      }));
    }
  }, [tour]);

  // Dynamic pricing calculation
  const pricing = useMemo(() => {
    if (!tour) return { basePrice: 0, effectivePrice: 0, subtotal: 0, discount: 0, total: 0, discountLabel: '' };

    const basePricePerPerson = formData.travelersCount >= 5 && tour.groupPrice
      ? tour.groupPrice
      : tour.pricePerPerson;

    const effectiveDiscount = tour.seasonalOffer && tour.seasonalDiscount
      ? Math.max(tour.discount, tour.seasonalDiscount)
      : tour.discount;

    const subtotal = basePricePerPerson * formData.travelersCount;
    const discountAmount = subtotal * (effectiveDiscount / 100);
    const total = subtotal - discountAmount;

    let discountLabel = '';
    if (formData.travelersCount >= 5 && tour.groupPrice) {
      discountLabel = 'Group Discount Applied (5+ travelers)';
    }
    if (tour.seasonalOffer && tour.seasonalDiscount) {
      discountLabel = discountLabel
        ? `${discountLabel} + Seasonal Offer`
        : 'Seasonal Offer Applied';
    }
    if (effectiveDiscount > 0 && !discountLabel) {
      discountLabel = 'Discount Applied';
    }

    return {
      basePrice: tour.pricePerPerson,
      effectivePrice: basePricePerPerson,
      subtotal,
      discount: discountAmount,
      total,
      discountLabel,
      effectiveDiscount,
    };
  }, [tour, formData.travelersCount]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (formData.travelersCount < 1) {
      newErrors.travelersCount = 'At least 1 traveler is required';
    }

    if (!formData.travelDate) {
      newErrors.travelDate = 'Please select a travel date';
    } else {
      const selectedDate = new Date(formData.travelDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.travelDate = 'Travel date must be in the future';
      }
    }

    if (!formData.termsAccepted) {
      newErrors.terms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tour || !validateForm()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tourPackageId: tour.id,
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          travelersCount: formData.travelersCount,
          travelDate: formData.travelDate,
          specialNotes: formData.specialNotes.trim() || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Booking failed');
      }

      setBookingData({
        tourId: tour.id,
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        travelersCount: formData.travelersCount,
        travelDate: formData.travelDate,
        specialNotes: formData.specialNotes.trim(),
        totalPrice: data.booking.totalPrice,
        bookingCode: data.booking.bookingCode,
      });

      navigate('booking-confirmation');
    } catch (err: any) {
      setErrors({ fullName: err.message || 'Something went wrong' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleTravelersChange = (delta: number) => {
    const newCount = Math.min(20, Math.max(1, formData.travelersCount + delta));
    setFormData((prev) => ({ ...prev, travelersCount: newCount }));
    if (errors.travelersCount) {
      setErrors((prev) => ({ ...prev, travelersCount: undefined }));
    }
  };

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <AlertCircle className="h-12 w-12 text-rose-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">No tour selected</h2>
          <p className="text-muted-foreground mb-4">Please select a tour to book.</p>
          <Button onClick={() => navigate('tours')} className="bg-emerald-600 hover:bg-emerald-700">
            Browse Tours
          </Button>
        </motion.div>
      </div>
    );
  }

  const effectiveDiscount = tour.seasonalOffer && tour.seasonalDiscount
    ? Math.max(tour.discount, tour.seasonalDiscount)
    : tour.discount;
  const discountedPricePerPerson = tour.pricePerPerson * (1 - effectiveDiscount / 100);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <Button variant="ghost" onClick={goBack} className="gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to {tour.title}
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Book Your Tour</h1>
          <p className="text-muted-foreground mb-8">Fill in your details to complete the booking</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Tour Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <Card className="sticky top-24 border shadow-md overflow-hidden">
              <div className="relative h-44">
                <img
                  src={tour.image || '/images/tour-sundarbans.jpg'}
                  alt={tour.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {effectiveDiscount > 0 && (
                  <Badge className="absolute top-3 right-3 bg-rose-500 text-white">-{effectiveDiscount}% OFF</Badge>
                )}
              </div>
              <CardContent className="p-5 space-y-4">
                <div>
                  <h3 className="font-bold text-lg text-foreground line-clamp-2">{tour.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <MapPin className="h-4 w-4 text-emerald-500" />
                    {tour.location}, {tour.country}
                  </div>
                </div>

                <Separator />

                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium text-foreground">{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Travelers:</span>
                    <span className="font-medium text-foreground">{formData.travelersCount}</span>
                  </div>
                  {formData.travelDate && (
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium text-foreground">
                        {new Date(formData.travelDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                  )}
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Per person</span>
                    <span className="text-foreground">
                      ৳{Math.round(pricing.effectivePrice).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      x {formData.travelersCount} {formData.travelersCount === 1 ? 'traveler' : 'travelers'}
                    </span>
                    <span className="text-foreground">৳{Math.round(pricing.subtotal).toLocaleString()}</span>
                  </div>
                  {pricing.discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-emerald-600 flex items-center gap-1">
                        <Tag className="h-3 w-3" />
                        Discount
                      </span>
                      <span className="text-emerald-600 font-medium">
                        -৳{Math.round(pricing.discount).toLocaleString()}
                      </span>
                    </div>
                  )}
                  {pricing.discountLabel && (
                    <p className="text-xs text-emerald-600 flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      {pricing.discountLabel}
                    </p>
                  )}
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-emerald-600">
                      ৳{Math.round(pricing.total).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card className="border shadow-sm">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* General Error */}
                  {errors.fullName && !formData.fullName && (
                    <div className="bg-rose-50 text-rose-700 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
                      <AlertCircle className="h-4 w-4" />
                      {errors.fullName}
                    </div>
                  )}

                  {/* Full Name */}
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-sm font-medium flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      Full Name <span className="text-rose-500">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      className={errors.fullName ? 'border-rose-300 focus-visible:ring-rose-500' : ''}
                    />
                    {errors.fullName && formData.fullName && (
                      <p className="text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      Email Address <span className="text-rose-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      className={errors.email ? 'border-rose-300 focus-visible:ring-rose-500' : ''}
                    />
                    {errors.email && (
                      <p className="text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      Phone Number <span className="text-rose-500">*</span>
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded">
                        +880
                      </span>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="1XXX-XXXXXX"
                        value={formData.phone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^0-9-]/g, '');
                          setFormData((prev) => ({ ...prev, phone: val }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        className={`pl-16 ${errors.phone ? 'border-rose-300 focus-visible:ring-rose-500' : ''}`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Travelers Count */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      Number of Travelers <span className="text-rose-500">*</span>
                    </Label>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border rounded-lg overflow-hidden">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => handleTravelersChange(-1)}
                          disabled={formData.travelersCount <= 1}
                          className="h-10 w-10"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-12 text-center font-semibold text-lg">{formData.travelersCount}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => handleTravelersChange(1)}
                          disabled={formData.travelersCount >= 20}
                          className="h-10 w-10"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex-1">
                        {formData.travelersCount >= 5 && tour.groupPrice && (
                          <div className="bg-emerald-50 text-emerald-700 px-3 py-2 rounded-lg text-xs flex items-center gap-1.5">
                            <Sparkles className="h-3.5 w-3.5" />
                            Group price activated! ৳{Math.round(tour.groupPrice).toLocaleString()}/person
                          </div>
                        )}
                        {formData.travelersCount < 5 && tour.groupPrice && (
                          <p className="text-xs text-muted-foreground">
                            Add {5 - formData.travelersCount} more travelers for group discount
                          </p>
                        )}
                      </div>
                    </div>
                    {errors.travelersCount && (
                      <p className="text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.travelersCount}
                      </p>
                    )}
                  </div>

                  {/* Travel Date */}
                  <div className="space-y-2">
                    <Label htmlFor="travelDate" className="text-sm font-medium flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      Preferred Travel Date <span className="text-rose-500">*</span>
                    </Label>
                    <Input
                      id="travelDate"
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.travelDate}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, travelDate: e.target.value }));
                        if (errors.travelDate) setErrors((prev) => ({ ...prev, travelDate: undefined }));
                      }}
                      className={errors.travelDate ? 'border-rose-300 focus-visible:ring-rose-500' : ''}
                    />
                    {errors.travelDate && (
                      <p className="text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.travelDate}
                      </p>
                    )}
                  </div>

                  {/* Special Notes */}
                  <div className="space-y-2">
                    <Label htmlFor="specialNotes" className="text-sm font-medium flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      Special Notes <span className="text-muted-foreground text-xs">(optional)</span>
                    </Label>
                    <Textarea
                      id="specialNotes"
                      placeholder="Any dietary requirements, accessibility needs, or special requests..."
                      value={formData.specialNotes}
                      onChange={(e) => setFormData((prev) => ({ ...prev, specialNotes: e.target.value }))}
                      rows={3}
                      className="resize-none"
                    />
                  </div>

                  <Separator />

                  {/* Terms */}
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="terms"
                        checked={formData.termsAccepted}
                        onCheckedChange={(checked) => {
                          setFormData((prev) => ({ ...prev, termsAccepted: !!checked }));
                          if (errors.terms) setErrors((prev) => ({ ...prev, terms: undefined }));
                        }}
                        className="mt-0.5"
                      />
                      <Label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                        I agree to the{' '}
                        <span className="text-emerald-600 font-medium cursor-pointer hover:underline">
                          Terms & Conditions
                        </span>{' '}
                        and{' '}
                        <span className="text-emerald-600 font-medium cursor-pointer hover:underline">
                          Cancellation Policy
                        </span>
                        . I understand that a 48-hour free cancellation period applies.
                      </Label>
                    </div>
                    {errors.terms && (
                      <p className="text-xs text-rose-500 flex items-center gap-1 ml-7">
                        <AlertCircle className="h-3 w-3" />
                        {errors.terms}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg shadow-lg shadow-emerald-600/20"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Processing Booking...
                      </>
                    ) : (
                      <>
                        <Check className="h-5 w-5 mr-2" />
                        Confirm Booking — ৳{Math.round(pricing.total).toLocaleString()}
                      </>
                    )}
                  </Button>
                </form>

                {/* Trust Indicators */}
                <div className="grid grid-cols-3 gap-3 mt-8">
                  <div className="text-center p-3 rounded-lg bg-muted/50">
                    <Shield className="h-5 w-5 text-emerald-600 mx-auto mb-1.5" />
                    <p className="text-xs font-medium text-foreground">Secure Payment</p>
                    <p className="text-[10px] text-muted-foreground">256-bit SSL</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted/50">
                    <Ban className="h-5 w-5 text-sky-600 mx-auto mb-1.5" />
                    <p className="text-xs font-medium text-foreground">Free Cancellation</p>
                    <p className="text-[10px] text-muted-foreground">48 hours</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted/50">
                    <BadgeCheck className="h-5 w-5 text-amber-600 mx-auto mb-1.5" />
                    <p className="text-xs font-medium text-foreground">Best Price</p>
                    <p className="text-[10px] text-muted-foreground">Guaranteed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
