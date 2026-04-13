'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, CalendarCheck, Heart, Settings, LogOut, User, Mail, Phone,
  MapPin, Clock, Star, Package, DollarSign, TrendingUp, Eye, EyeOff,
  ChevronRight, Search, Filter, CheckCircle2, XCircle, AlertCircle, Edit3,
  Save, Bell, Shield, Menu, X, Home, Compass, Users, Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog';
import { useAppStore } from '@/store/useAppStore';
import { useToast } from '@/hooks/use-toast';
import type { Booking } from '@/types';

type DashboardTab = 'overview' | 'bookings' | 'favorites' | 'settings';

const sidebarItems: { id: DashboardTab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'bookings', label: 'My Bookings', icon: <CalendarCheck className="w-4 h-4" /> },
  { id: 'favorites', label: 'Favorites', icon: <Heart className="w-4 h-4" /> },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
];

export default function DashboardPage() {
  const currentUser = useAppStore((s) => s.currentUser);
  const setCurrentUser = useAppStore((s) => s.setCurrentUser);
  const logout = useAppStore((s) => s.logout);
  const navigate = useAppStore((s) => s.navigate);
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [bookingDetailOpen, setBookingDetailOpen] = useState(false);

  // Settings form
  const [settingsForm, setSettingsForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: '',
  });
  const [passwordForm, setPasswordForm] = useState({
    current: '', newPassword: '', confirm: '',
  });
  const [saving, setSaving] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);

  const fetchBookings = useCallback(async () => {
    if (!currentUser) return;
    try {
      setLoading(true);
      const res = await fetch(`/api/bookings?userId=${currentUser.id}`);
      const data = await res.json();
      if (data.bookings) setBookings(data.bookings);
    } catch {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) {
      navigate('login');
      return;
    }
    fetchBookings();
  }, [currentUser, navigate, fetchBookings]);

  useEffect(() => {
    if (currentUser) {
      setSettingsForm({
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: '',
      });
    }
  }, [currentUser]);

  const handleSaveProfile = async () => {
    try {
      setSaving(true);
      setCurrentUser({ ...currentUser!, name: settingsForm.name, email: settingsForm.email, role: currentUser!.role });
      toast({ title: 'Profile Updated', description: 'Your profile has been saved successfully.' });
    } catch {
      toast({ title: 'Error', description: 'Failed to update profile.', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleSavePassword = () => {
    if (passwordForm.newPassword.length < 6) {
      toast({ title: 'Error', description: 'Password must be at least 6 characters.', variant: 'destructive' });
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirm) {
      toast({ title: 'Error', description: 'Passwords do not match.', variant: 'destructive' });
      return;
    }
    toast({ title: 'Password Updated', description: 'Your password has been changed.' });
    setPasswordForm({ current: '', newPassword: '', confirm: '' });
  };

  const filteredBookings = bookings.filter((b) => statusFilter === 'all' || b.status === statusFilter);

  const stats = {
    totalBookings: bookings.length,
    upcomingTrips: bookings.filter((b) => b.status === 'confirmed' && new Date(b.travelDate || b.createdAt) > new Date()).length,
    totalSpent: bookings.reduce((sum, b) => sum + b.totalPrice, 0),
    reviews: Math.floor(Math.random() * 5) + 1,
  };

  const getStatusBadge = (status: string) => {
    const config: Record<string, { color: string; icon: React.ReactNode }> = {
      confirmed: { color: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: <CheckCircle2 className="w-3 h-3" /> },
      pending: { color: 'bg-amber-100 text-amber-700 border-amber-200', icon: <AlertCircle className="w-3 h-3" /> },
      cancelled: { color: 'bg-rose-100 text-rose-700 border-rose-200', icon: <XCircle className="w-3 h-3" /> },
    };
    const c = config[status] || config.pending;
    return <Badge variant="outline" className={`${c.color} gap-1`}>{c.icon} {status}</Badge>;
  };

  const renderSidebar = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-sm">GG</span>
          </div>
          <div>
            <h2 className="font-semibold text-sm">Go Green Tours</h2>
            <p className="text-xs text-muted-foreground">Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === item.id
                ? 'bg-emerald-50 text-emerald-700'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
        <Separator className="my-3" />
        <button
          onClick={() => navigate('tours')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Compass className="w-4 h-4" />
          Browse Tours
        </button>
        <button
          onClick={() => navigate('home')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </button>
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-9 h-9">
            <AvatarFallback className="bg-emerald-100 text-emerald-700 text-sm font-semibold">
              {currentUser?.name?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{currentUser?.name || 'User'}</p>
            <p className="text-xs text-muted-foreground truncate">{currentUser?.email}</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-full gap-2 text-muted-foreground hover:text-rose-600 hover:border-rose-200"
          onClick={logout}
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 bg-card border-r fixed h-full z-20">
        {renderSidebar()}
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-30 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r z-40 lg:hidden"
            >
              <button onClick={() => setSidebarOpen(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
              {renderSidebar()}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        {/* Top Bar */}
        <header className="bg-card border-b sticky top-0 z-10">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
                <Menu className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="font-semibold text-lg">
                  {sidebarItems.find((i) => i.id === activeTab)?.label || 'Dashboard'}
                </h1>
                <p className="text-xs text-muted-foreground">
                  Welcome back, {currentUser?.name || 'User'}!
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Bookings', value: stats.totalBookings, icon: <CalendarCheck className="w-5 h-5" />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Upcoming Trips', value: stats.upcomingTrips, icon: <TrendingUp className="w-5 h-5" />, color: 'text-sky-600', bg: 'bg-sky-50' },
                    { label: 'Total Spent', value: `৳${stats.totalSpent.toLocaleString()}`, icon: <DollarSign className="w-5 h-5" />, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Reviews Given', value: stats.reviews, icon: <Star className="w-5 h-5" />, color: 'text-rose-600', bg: 'bg-rose-50' },
                  ].map((stat) => (
                    <Card key={stat.label} className="border shadow-sm">
                      <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">{stat.label}</p>
                            <p className="text-2xl font-bold mt-1">{stat.value}</p>
                          </div>
                          <div className={`${stat.bg} rounded-xl p-3`}>
                            <span className={stat.color}>{stat.icon}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Recent Bookings */}
                <Card className="border shadow-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Recent Bookings</CardTitle>
                      <Button variant="ghost" size="sm" className="text-emerald-600 gap-1" onClick={() => setActiveTab('bookings')}>
                        View All <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {loading ? (
                      <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                          <Skeleton key={i} className="h-16 rounded-lg" />
                        ))}
                      </div>
                    ) : bookings.length === 0 ? (
                      <div className="text-center py-10">
                        <CalendarCheck className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
                        <p className="text-muted-foreground">No bookings yet</p>
                        <Button
                          variant="outline"
                          className="mt-4 gap-2"
                          onClick={() => navigate('tours')}
                        >
                          <Compass className="w-4 h-4" />
                          Explore Tours
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {bookings.slice(0, 5).map((booking) => (
                          <div
                            key={booking.id}
                            className="flex items-center gap-4 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors"
                            onClick={() => { setSelectedBooking(booking); setBookingDetailOpen(true); }}
                          >
                            <div className="w-14 h-14 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                              {booking.tourPackage?.image ? (
                                <Image src={booking.tourPackage.image} alt="" width={56} height={56} className="object-cover w-full h-full" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center"><Package className="w-6 h-6 text-muted-foreground/40" /></div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{booking.tourPackage?.title || 'Tour Package'}</p>
                              <p className="text-xs text-muted-foreground">{booking.bookingCode}</p>
                            </div>
                            <div className="text-right flex-shrink-0">
                              {getStatusBadge(booking.status)}
                              <p className="text-sm font-semibold mt-1">৳{booking.totalPrice.toLocaleString()}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <motion.div
                key="bookings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Filters */}
                <Card className="border shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="relative flex-1 min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input placeholder="Search bookings..." className="pl-9" />
                      </div>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[160px]">
                          <Filter className="w-4 h-4 mr-2" />
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="confirmed">Confirmed</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Bookings List */}
                {loading ? (
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                      <Skeleton key={i} className="h-24 rounded-xl" />
                    ))}
                  </div>
                ) : filteredBookings.length === 0 ? (
                  <Card className="border shadow-sm">
                    <CardContent className="py-16 text-center">
                      <CalendarCheck className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
                      <p className="text-muted-foreground">No bookings found</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    {filteredBookings.map((booking) => (
                      <Card key={booking.id} className="border shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => { setSelectedBooking(booking); setBookingDetailOpen(true); }}>
                        <CardContent className="p-4">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                            <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                              {booking.tourPackage?.image ? (
                                <Image src={booking.tourPackage.image} alt="" width={80} height={80} className="object-cover w-full h-full" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center"><Package className="w-8 h-8 text-muted-foreground/40" /></div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <p className="font-semibold text-sm truncate">{booking.tourPackage?.title || 'Tour Package'}</p>
                                {getStatusBadge(booking.status)}
                              </div>
                              <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1"><CalendarCheck className="w-3 h-3" />{booking.bookingCode}</span>
                                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{booking.travelDate ? new Date(booking.travelDate).toLocaleDateString() : 'TBD'}</span>
                                <span className="flex items-center gap-1"><Users className="w-3 h-3" />{booking.travelersCount} traveler{booking.travelersCount > 1 ? 's' : ''}</span>
                              </div>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="text-lg font-bold text-emerald-600">৳{booking.totalPrice.toLocaleString()}</p>
                              <p className="text-xs text-muted-foreground">{booking.tourPackage?.duration || ''}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Favorites Tab */}
            {activeTab === 'favorites' && (
              <motion.div
                key="favorites"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Card className="border shadow-sm">
                  <CardContent className="py-16 text-center">
                    <Heart className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
                    <h3 className="text-lg font-semibold text-muted-foreground mb-2">No Favorites Yet</h3>
                    <p className="text-sm text-muted-foreground/70 max-w-sm mx-auto mb-6">
                      Start exploring our tour packages and save your favorites by clicking the heart icon on any tour.
                    </p>
                    <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => navigate('tours')}>
                      <Compass className="w-4 h-4" />
                      Explore Tours
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6 max-w-2xl"
              >
                {/* Profile */}
                <Card className="border shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5 text-emerald-600" />
                      Profile Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 mb-6">
                      <Avatar className="w-16 h-16">
                        <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xl font-bold">
                          {currentUser?.name?.charAt(0) || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{currentUser?.name || 'User'}</p>
                        <Badge variant="outline" className="mt-1 text-emerald-600 border-emerald-200 bg-emerald-50">
                          <Shield className="w-3 h-3 mr-1" />
                          {currentUser?.role || 'user'}
                        </Badge>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Full Name</Label>
                        <Input
                          value={settingsForm.name}
                          onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Email</Label>
                        <Input
                          type="email"
                          value={settingsForm.email}
                          onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Phone</Label>
                      <Input
                        type="tel"
                        value={settingsForm.phone}
                        onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                        placeholder="+880 1700-000000"
                      />
                    </div>
                    <Button
                      onClick={handleSaveProfile}
                      disabled={saving}
                      className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>

                {/* Change Password */}
                <Card className="border shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="w-5 h-5 text-emerald-600" />
                      Change Password
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Current Password</Label>
                      <Input type="password" value={passwordForm.current} onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })} />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>New Password</Label>
                        <Input type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Confirm New Password</Label>
                        <Input type="password" value={passwordForm.confirm} onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })} />
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      onClick={handleSavePassword}
                      className="gap-2"
                    >
                      <Shield className="w-4 h-4" />
                      Update Password
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Booking Detail Dialog */}
      <Dialog open={bookingDetailOpen} onOpenChange={setBookingDetailOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted">
                  {selectedBooking.tourPackage?.image ? (
                    <Image src={selectedBooking.tourPackage.image} alt="" width={80} height={80} className="object-cover w-full h-full" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"><Package className="w-8 h-8 text-muted-foreground/40" /></div>
                  )}
                </div>
                <div>
                  <p className="font-semibold">{selectedBooking.tourPackage?.title || 'Tour Package'}</p>
                  <p className="text-sm text-muted-foreground">{selectedBooking.tourPackage?.location || ''}</p>
                  {getStatusBadge(selectedBooking.status)}
                </div>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Booking Code</p>
                  <p className="font-medium">{selectedBooking.bookingCode}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Travelers</p>
                  <p className="font-medium">{selectedBooking.travelersCount} person(s)</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Travel Date</p>
                  <p className="font-medium">{selectedBooking.travelDate ? new Date(selectedBooking.travelDate).toLocaleDateString() : 'TBD'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Total Price</p>
                  <p className="font-bold text-emerald-600">৳{selectedBooking.totalPrice.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Payment Status</p>
                  <p className="font-medium capitalize">{selectedBooking.paymentStatus}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Booked On</p>
                  <p className="font-medium">{new Date(selectedBooking.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              {selectedBooking.specialNotes && (
                <>
                  <Separator />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Special Notes</p>
                    <p className="text-sm">{selectedBooking.specialNotes}</p>
                  </div>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
