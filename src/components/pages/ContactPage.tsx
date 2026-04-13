'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageCircle,
  Facebook, Instagram, Twitter, Youtube, ArrowRight, Headphones,
  Sparkles, Building2, Globe,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAppStore } from '@/store/useAppStore';
import { useToast } from '@/hooks/use-toast';

const subjectOptions = [
  { value: 'tour-booking', label: 'Tour Booking Inquiry' },
  { value: 'custom-tour', label: 'Custom Tour Request' },
  { value: 'group-booking', label: 'Group Booking' },
  { value: 'feedback', label: 'Feedback & Suggestions' },
  { value: 'complaint', label: 'Complaint' },
  { value: 'partnership', label: 'Partnership Opportunity' },
  { value: 'other', label: 'Other' },
];

const contactInfo = [
  {
    icon: <MapPin className="w-5 h-5 text-emerald-600" />,
    title: 'Visit Us',
    lines: ['45 Gulshan Avenue, Block C', 'Gulshan-2, Dhaka 1212', 'Bangladesh'],
  },
  {
    icon: <Phone className="w-5 h-5 text-emerald-600" />,
    title: 'Call Us',
    lines: ['+880 1700-000000', '+880 1800-000000', 'Mon-Sat: 9AM - 8PM'],
  },
  {
    icon: <Mail className="w-5 h-5 text-emerald-600" />,
    title: 'Email Us',
    lines: ['info@gogreentours.com', 'support@gogreentours.com', 'We reply within 24 hours'],
  },
  {
    icon: <Clock className="w-5 h-5 text-emerald-600" />,
    title: 'Business Hours',
    lines: ['Saturday - Thursday: 9AM - 8PM', 'Friday: 10AM - 5PM', 'Online support: 24/7'],
  },
];

const socialLinks = [
  { icon: <Facebook className="w-5 h-5" />, label: 'Facebook', href: '#' },
  { icon: <Instagram className="w-5 h-5" />, label: 'Instagram', href: '#' },
  { icon: <Twitter className="w-5 h-5" />, label: 'Twitter', href: '#' },
  { icon: <Youtube className="w-5 h-5" />, label: 'YouTube', href: '#' },
];

export default function ContactPage() {
  const navigate = useAppStore((s) => s.navigate);
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const updateForm = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast({ title: 'Error', description: 'Please fill in all required fields.', variant: 'destructive' });
      return;
    }
    try {
      setLoading(true);
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        toast({ title: 'Success!', description: 'Your message has been sent successfully.' });
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
        setTimeout(() => setSuccess(false), 5000);
      } else {
        toast({ title: 'Error', description: data.error || 'Something went wrong.', variant: 'destructive' });
      }
    } catch {
      toast({ title: 'Error', description: 'Failed to send message. Please try again.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="relative bg-gradient-to-br from-emerald-700 via-emerald-600 to-sky-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("/images/gallery-banner.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        </div>
        <div className="absolute top-10 right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-sky-400/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30">
              <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
              Contact Us
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Get In Touch</h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              Have a question or want to plan your dream trip? We&apos;re here to help every step of the way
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
            <span className="text-white font-medium">Contact</span>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-5xl mx-auto px-4 -mt-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid sm:grid-cols-2 gap-3"
        >
          <Card className="bg-emerald-50 border-emerald-200 p-4">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-100 rounded-full p-2">
                <Clock className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <p className="font-semibold text-emerald-800 text-sm">We Respond Within 24 Hours</p>
                <p className="text-xs text-emerald-600">Average response time: 2 hours</p>
              </div>
            </div>
          </Card>
          <Card className="bg-sky-50 border-sky-200 p-4">
            <div className="flex items-center gap-3">
              <div className="bg-sky-100 rounded-full p-2">
                <Headphones className="w-5 h-5 text-sky-700" />
              </div>
              <div>
                <p className="font-semibold text-sky-800 text-sm">Free Consultation</p>
                <p className="text-xs text-sky-600">Expert travel advice at no cost</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Form - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <Card className="border shadow-sm overflow-hidden">
              <CardContent className="p-6 md:p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">Send Us a Message</h2>
                  <p className="text-muted-foreground mt-1">Fill out the form below and we&apos;ll get back to you shortly</p>
                </div>

                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-emerald-800">Message Sent Successfully!</p>
                      <p className="text-sm text-emerald-600">We&apos;ll respond to your inquiry within 24 hours.</p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={(e) => updateForm('name', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={(e) => updateForm('email', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+880 1700-000000"
                        value={form.phone}
                        onChange={(e) => updateForm('phone', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Select value={form.subject} onValueChange={(v) => updateForm('subject', v)} required>
                        <SelectTrigger id="subject">
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                        <SelectContent>
                          {subjectOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your travel plans or questions..."
                      rows={5}
                      value={form.message}
                      onChange={(e) => updateForm('message', e.target.value)}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg gap-2"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info - Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact Cards */}
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Card className="border shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex gap-4">
                      <div className="bg-emerald-50 rounded-xl p-3 flex-shrink-0">
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{info.title}</h3>
                        {info.lines.map((line, i) => (
                          <p key={i} className="text-sm text-muted-foreground mt-0.5">{line}</p>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <Card className="border shadow-sm overflow-hidden">
                <div className="relative h-48 bg-gradient-to-br from-emerald-100 to-sky-100 flex items-center justify-center">
                  <div className="text-center">
                    <Building2 className="w-10 h-10 mx-auto text-emerald-600 mb-2" />
                    <p className="font-semibold text-emerald-800">Our Office</p>
                    <p className="text-sm text-emerald-600">45 Gulshan Avenue, Dhaka</p>
                  </div>
                  <div className="absolute bottom-2 right-2">
                    <Badge variant="secondary" className="text-xs bg-white/80">Google Maps</Badge>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
            >
              <Card className="border shadow-sm">
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-3">Follow Us</h3>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <Button
                        key={social.label}
                        variant="outline"
                        size="icon"
                        className="rounded-full h-10 w-10 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition-colors"
                        title={social.label}
                      >
                        {social.icon}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
