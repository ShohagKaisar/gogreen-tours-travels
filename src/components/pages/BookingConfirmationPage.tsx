'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  CheckCheck,
  Calendar,
  Users,
  MapPin,
  Mail,
  Phone,
  Printer,
  ArrowLeft,
  Package,
  Download,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/store/useAppStore';

interface ConfettiParticle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
  velocityX: number;
  velocityY: number;
  rotationSpeed: number;
}

function AnimatedCheckmark() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
      className="relative w-24 h-24 mx-auto"
    >
      {/* Outer ring pulse */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: [0.8, 1.4, 1.2], opacity: [0, 0.5, 0] }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute inset-0 rounded-full bg-emerald-400"
      />
      {/* Background circle */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
        className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/30"
      />
      {/* Check icon */}
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.6 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <Check className="h-12 w-12 text-white" strokeWidth={3} />
      </motion.div>
    </motion.div>
  );
}

function ConfettiAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#10b981', '#059669', '#0ea5e9', '#f59e0b', '#f43f5e', '#8b5cf6', '#06b6d4', '#ec4899'];

    const particles: ConfettiParticle[] = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4,
      rotation: Math.random() * 360,
      velocityX: (Math.random() - 0.5) * 15,
      velocityY: Math.random() * -15 - 5,
      rotationSpeed: (Math.random() - 0.5) * 10,
    }));

    let animationFrame: number;
    let startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed > 4000) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const fadeOut = elapsed > 3000 ? (4000 - elapsed) / 1000 : 1;
      ctx.globalAlpha = fadeOut;

      particles.forEach((p) => {
        p.x += p.velocityX;
        p.y += p.velocityY;
        p.velocityY += 0.3; // gravity
        p.velocityX *= 0.99;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ top: 0, left: 0 }}
    />
  );
}

export default function BookingConfirmationPage() {
  const { bookingData, selectedTour, navigate, resetBookingData } = useAppStore();
  const [copied, setCopied] = useState(false);

  const bookingCode = bookingData.bookingCode;
  const tour = selectedTour;

  const handleCopyCode = async () => {
    if (bookingCode) {
      await navigator.clipboard.writeText(bookingCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleBrowseMore = () => {
    resetBookingData();
    navigate('tours');
  };

  const handleViewBookings = () => {
    resetBookingData();
    navigate('dashboard');
  };

  if (!bookingCode) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">No booking confirmation found.</p>
          <Button onClick={() => navigate('tours')} className="bg-emerald-600 hover:bg-emerald-700">
            Browse Tours
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <ConfettiAnimation />

      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <AnimatedCheckmark />

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-foreground mt-8 mb-2"
          >
            Booking Confirmed!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-muted-foreground text-lg"
          >
            Your adventure is all set. Get ready for an amazing experience!
          </motion.p>
        </motion.div>

        {/* Booking Code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mb-8"
        >
          <Card className="border-2 border-emerald-200 bg-emerald-50/50 overflow-hidden">
            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted-foreground mb-2">Your Booking Reference</p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-3xl md:text-4xl font-mono font-bold tracking-wider text-emerald-700">
                  {bookingCode}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleCopyCode}
                  className="h-10 w-10 shrink-0"
                >
                  {copied ? (
                    <CheckCheck className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {copied ? 'Copied to clipboard!' : 'Click to copy booking code'}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Email Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-sky-50 text-sky-700 px-4 py-2 rounded-full text-sm">
            <Mail className="h-4 w-4" />
            Your booking details have been sent to <span className="font-semibold">{bookingData.email}</span>
          </div>
        </motion.div>

        {/* Booking Summary Receipt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          id="receipt"
          className="print:shadow-none print:border"
        >
          <Card className="shadow-md overflow-hidden print:shadow-none">
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-6 py-4 print:bg-emerald-600 print:text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  <h2 className="font-bold text-lg">Booking Receipt</h2>
                </div>
                <Badge className="bg-white/20 text-white border-0">Confirmed</Badge>
              </div>
            </div>

            <CardContent className="p-6 space-y-5">
              {/* Tour Info */}
              <div className="flex items-start gap-4">
                {tour?.image && (
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="h-16 w-16 rounded-lg object-cover print:block hidden"
                  />
                )}
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg">
                    {tour?.title || 'Tour Package'}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-0.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {tour?.location || 'Destination'}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Booking Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Booking Code</p>
                  <p className="font-mono font-semibold text-foreground">{bookingCode}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Travel Date</p>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                    <p className="font-semibold text-foreground">
                      {bookingData.travelDate
                        ? new Date(bookingData.travelDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })
                        : 'TBD'}
                    </p>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Travelers</p>
                  <div className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-emerald-500" />
                    <p className="font-semibold text-foreground">
                      {bookingData.travelersCount} {bookingData.travelersCount === 1 ? 'Person' : 'People'}
                    </p>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Booked By</p>
                  <div className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-emerald-500" />
                    <p className="font-semibold text-foreground">{bookingData.fullName}</p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Total Price */}
              <div className="flex items-center justify-between bg-emerald-50 rounded-xl p-4">
                <span className="font-semibold text-foreground">Total Paid</span>
                <span className="text-2xl font-bold text-emerald-600">
                  ৳{Math.round(bookingData.totalPrice).toLocaleString()}
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Print Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="text-center mt-6 print:hidden"
        >
          <Button variant="outline" onClick={handlePrint} className="gap-2 mr-3">
            <Printer className="h-4 w-4" />
            Print Receipt
          </Button>
          <Button variant="outline" onClick={handlePrint} className="gap-2">
            <Download className="h-4 w-4" />
            Save PDF
          </Button>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="flex flex-col sm:flex-row gap-4 mt-10 print:hidden"
        >
          <Button
            onClick={handleBrowseMore}
            variant="outline"
            className="flex-1 h-12 gap-2 border-emerald-200 hover:bg-emerald-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Browse More Tours
          </Button>
          <Button
            onClick={handleViewBookings}
            className="flex-1 h-12 gap-2 bg-emerald-600 hover:bg-emerald-700"
          >
            View My Bookings
          </Button>
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-center text-xs text-muted-foreground mt-10 print:hidden"
        >
          Need help? Contact us at{' '}
          <span className="text-emerald-600 font-medium">support@gogreentours.com</span> or call{' '}
          <span className="text-emerald-600 font-medium">+880 1XXX-XXXXXX</span>
        </motion.p>
      </div>
    </div>
  );
}
