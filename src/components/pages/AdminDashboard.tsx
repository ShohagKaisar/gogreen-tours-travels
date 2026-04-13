'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Package, CalendarCheck, Star, Settings, LogOut, User, Shield,
  DollarSign, Users, TrendingUp, Eye, CheckCircle2, XCircle, AlertCircle,
  Menu, X, Home, BarChart3, ChevronRight, Filter, Search, MoreHorizontal,
  MapPin, Clock, ThumbsUp, ThumbsDown, Mail,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAppStore } from '@/store/useAppStore';
import { useToast } from '@/hooks/use-toast';

type AdminTab = 'overview' | 'tours' | 'bookings' | 'reviews' | 'settings';

const sidebarItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'tours', label: 'Tours', icon: <Package className="w-4 h-4" /> },
  { id: 'bookings', label: 'Bookings', icon: <CalendarCheck className="w-4 h-4" /> },
  { id: 'reviews', label: 'Reviews', icon: <Star className="w-4 h-4" /> },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
];

interface AdminStats {
  totalTours: number;
  totalBookings: number;
  totalReviews: number;
  totalUsers: number;
  totalRevenue: number;
}

interface RecentBooking {
  id: string;
  bookingCode: string;
  fullName: string;
  status: string;
  totalPrice: number;
  createdAt: string;
  tourPackage: { title: string; image: string | null } | null;
}

interface PopularTour {
  title: string;
  location: string;
  bookedCount: number;
  rating: number;
  image: string | null;
}

interface ReviewItem {
  id: string;
  rating: number;
  title: string | null;
  comment: string;
  isApproved: boolean;
  createdAt: string;
  user: { name: string | null } | null;
  tourPackage: { title: string } | null;
}

export default function AdminDashboard() {
  const currentUser = useAppStore((s) => s.currentUser);
  const logout = useAppStore((s) => s.logout);
  const navigate = useAppStore((s) => s.navigate);
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentBookings, setRecentBookings] = useState<RecentBooking[]>([]);
  const [popularTours, setPopularTours] = useState<PopularTour[]>([]);
  const [allBookings, setAllBookings] = useState<any[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [bookingFilter, setBookingFilter] = useState('all');

  const fetchAdminData = useCallback(async () => {
    try {
      setLoading(true);
      const [statsRes, bookingsRes, reviewsRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/bookings?all=true'),
        fetch('/api/reviews'),
      ]);
      const statsData = await statsRes.json();
      const bookingsData = await bookingsRes.json();
      const reviewsData = await reviewsRes.json();

      if (statsData.stats) setStats(statsData.stats);
      if (statsData.recentBookings) setRecentBookings(statsData.recentBookings);
      if (statsData.popularTours) setPopularTours(statsData.popularTours);
      if (bookingsData.bookings) setAllBookings(bookingsData.bookings);
      if (reviewsData.reviews) setReviews(reviewsData.reviews);
    } catch {
      // Fallback empty state
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('login');
      return;
    }
    fetchAdminData();
  }, [currentUser, navigate, fetchAdminData]);

  const handleBookingAction = (bookingId: string, action: 'confirmed' | 'cancelled') => {
    setAllBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: action } : b))
    );
    toast({ title: 'Booking Updated', description: `Booking has been ${action}.` });
  };

  const handleReviewAction = (reviewId: string, action: 'approve' | 'reject') => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, isApproved: action === 'approve' } : r))
    );
    toast({ title: 'Review Updated', description: `Review has been ${action}d.` });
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

  const filteredBookings = allBookings.filter((b) => bookingFilter === 'all' || b.status === bookingFilter);
  const maxBookedCount = Math.max(...popularTours.map((t) => t.bookedCount), 1);

  const renderSidebar = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-sm">GG</span>
          </div>
          <div>
            <h2 className="font-semibold text-sm">Go Green Tours</h2>
            <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
              <Shield className="w-3 h-3" /> Admin Panel
            </p>
          </div>
        </div>
      </div>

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
          onClick={() => navigate('home')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Home className="w-4 h-4" />
          View Website
        </button>
      </nav>

      <div className="p-4 border-t">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-9 h-9">
            <AvatarFallback className="bg-amber-100 text-amber-700 text-sm font-semibold">A</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{currentUser?.name || 'Admin'}</p>
            <Badge variant="outline" className="text-xs text-amber-600 border-amber-200 bg-amber-50">Admin</Badge>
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

      {/* Mobile Sidebar */}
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
                  {sidebarItems.find((i) => i.id === activeTab)?.label || 'Admin'}
                </h1>
                <p className="text-xs text-muted-foreground">Administration Dashboard</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {/* Overview */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Stats */}
                {loading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <Skeleton key={i} className="h-28 rounded-xl" />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'Total Tours', value: stats?.totalTours || 0, icon: <Package className="w-5 h-5" />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                      { label: 'Total Bookings', value: stats?.totalBookings || 0, icon: <CalendarCheck className="w-5 h-5" />, color: 'text-sky-600', bg: 'bg-sky-50' },
                      { label: 'Revenue', value: `৳${((stats?.totalRevenue || 0)).toLocaleString()}`, icon: <DollarSign className="w-5 h-5" />, color: 'text-amber-600', bg: 'bg-amber-50' },
                      { label: 'Total Users', value: stats?.totalUsers || 0, icon: <Users className="w-5 h-5" />, color: 'text-rose-600', bg: 'bg-rose-50' },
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
                )}

                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Recent Bookings */}
                  <Card className="border shadow-sm">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <CalendarCheck className="w-5 h-5 text-emerald-600" />
                          Recent Bookings
                        </CardTitle>
                        <Button variant="ghost" size="sm" className="text-emerald-600 gap-1" onClick={() => setActiveTab('bookings')}>
                          View All <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {loading ? (
                        <div className="space-y-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-14 rounded-lg" />)}</div>
                      ) : recentBookings.length === 0 ? (
                        <p className="text-center text-muted-foreground py-8">No bookings yet</p>
                      ) : (
                        <div className="space-y-2">
                          {recentBookings.map((booking) => (
                            <div key={booking.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted/50 transition-colors">
                              <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                                {booking.tourPackage?.image ? (
                                  <Image src={booking.tourPackage.image} alt="" width={40} height={40} className="object-cover w-full h-full" />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center"><Package className="w-5 h-5 text-muted-foreground/40" /></div>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{booking.tourPackage?.title || 'Tour'}</p>
                                <p className="text-xs text-muted-foreground">{booking.fullName} • {booking.bookingCode}</p>
                              </div>
                              <div className="text-right flex-shrink-0">
                                {getStatusBadge(booking.status)}
                                <p className="text-xs font-medium mt-0.5">৳{booking.totalPrice.toLocaleString()}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Popular Tours Chart */}
                  <Card className="border shadow-sm">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <BarChart3 className="w-5 h-5 text-emerald-600" />
                        Popular Tours
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {loading ? (
                        <div className="space-y-4">{[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-12 rounded-lg" />)}</div>
                      ) : popularTours.length === 0 ? (
                        <p className="text-center text-muted-foreground py-8">No tour data yet</p>
                      ) : (
                        <div className="space-y-4">
                          {popularTours.map((tour, index) => (
                            <div key={index} className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="font-medium truncate max-w-[60%]">{tour.title}</span>
                                <span className="text-muted-foreground">{tour.bookedCount} bookings</span>
                              </div>
                              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(tour.bookedCount / maxBookedCount) * 100}%` }}
                                  transition={{ duration: 0.8, delay: index * 0.1 }}
                                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-500"
                                />
                              </div>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <MapPin className="w-3 h-3" />
                                {tour.location}
                                <span className="ml-auto flex items-center gap-0.5 text-amber-500">
                                  <Star className="w-3 h-3 fill-amber-400" /> {tour.rating.toFixed(1)}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <motion.div
                key="bookings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <Card className="border shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="relative flex-1 min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input placeholder="Search bookings..." className="pl-9" />
                      </div>
                      <Select value={bookingFilter} onValueChange={setBookingFilter}>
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

                <Card className="border shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    {loading ? (
                      <div className="p-6 space-y-3">{[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-12 rounded" />)}</div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Booking Code</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Tour</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Travelers</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredBookings.map((booking) => (
                            <TableRow key={booking.id}>
                              <TableCell className="font-mono text-sm">{booking.bookingCode}</TableCell>
                              <TableCell>
                                <div>
                                  <p className="font-medium text-sm">{booking.fullName}</p>
                                  <p className="text-xs text-muted-foreground">{booking.email}</p>
                                </div>
                              </TableCell>
                              <TableCell className="max-w-[200px] truncate">{booking.tourPackage?.title || 'N/A'}</TableCell>
                              <TableCell className="text-sm">{booking.travelDate ? new Date(booking.travelDate).toLocaleDateString() : 'TBD'}</TableCell>
                              <TableCell>{booking.travelersCount}</TableCell>
                              <TableCell className="font-semibold">৳{booking.totalPrice.toLocaleString()}</TableCell>
                              <TableCell>{getStatusBadge(booking.status)}</TableCell>
                              <TableCell>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                      <MoreHorizontal className="w-4 h-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleBookingAction(booking.id, 'confirmed')} className="text-emerald-600">
                                      <CheckCircle2 className="w-4 h-4 mr-2" /> Approve
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleBookingAction(booking.id, 'cancelled')} className="text-rose-600">
                                      <XCircle className="w-4 h-4 mr-2" /> Reject
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          ))}
                          {filteredBookings.length === 0 && (
                            <TableRow>
                              <TableCell colSpan={8} className="text-center py-10 text-muted-foreground">
                                No bookings found
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    )}
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Tours Tab */}
            {activeTab === 'tours' && (
              <motion.div
                key="tours"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">All Tours</h2>
                  <Badge variant="secondary">{stats?.totalTours || 0} tours</Badge>
                </div>
                {loading ? (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3, 4, 5, 6].map((i) => <Skeleton key={i} className="h-48 rounded-xl" />)}
                  </div>
                ) : popularTours.length === 0 ? (
                  <Card className="border shadow-sm">
                    <CardContent className="py-16 text-center">
                      <Package className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
                      <p className="text-muted-foreground">No tours data available</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {popularTours.map((tour, index) => (
                      <Card key={index} className="border shadow-sm overflow-hidden">
                        <div className="relative h-40">
                          {tour.image ? (
                            <Image src={tour.image} alt={tour.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-emerald-100 to-sky-100 flex items-center justify-center">
                              <Package className="w-10 h-10 text-emerald-400" />
                            </div>
                          )}
                          <div className="absolute top-2 right-2">
                            <Badge className="bg-white/90 text-emerald-700 backdrop-blur-sm text-xs">
                              <Star className="w-3 h-3 mr-1 fill-amber-400 text-amber-400" />
                              {tour.rating.toFixed(1)}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-sm mb-1">{tour.title}</h3>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                            <MapPin className="w-3 h-3" /> {tour.location}
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">{tour.bookedCount} bookings</span>
                            <Badge variant="outline" className="text-emerald-600 border-emerald-200 text-xs">Active</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <motion.div
                key="reviews"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">All Reviews</h2>
                  <Badge variant="secondary">{reviews.length} reviews</Badge>
                </div>

                {loading ? (
                  <div className="space-y-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-32 rounded-xl" />)}</div>
                ) : reviews.length === 0 ? (
                  <Card className="border shadow-sm">
                    <CardContent className="py-16 text-center">
                      <Star className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
                      <p className="text-muted-foreground">No reviews yet</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    {reviews.map((review) => (
                      <Card key={review.id} className={`border shadow-sm ${!review.isApproved ? 'opacity-60' : ''}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1">
                              <Avatar className="w-10 h-10">
                                <AvatarFallback className="bg-emerald-100 text-emerald-700 text-sm">
                                  {review.user?.name?.charAt(0) || 'U'}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <p className="font-medium text-sm">{review.user?.name || 'Anonymous'}</p>
                                  <div className="flex">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`w-3 h-3 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30'}`}
                                      />
                                    ))}
                                  </div>
                                  {getStatusBadge(review.isApproved ? 'confirmed' : 'pending')}
                                </div>
                                {review.title && <p className="font-semibold text-sm mb-1">{review.title}</p>}
                                <p className="text-sm text-muted-foreground">{review.comment}</p>
                                <p className="text-xs text-muted-foreground/60 mt-2">
                                  {review.tourPackage?.title && `on "${review.tourPackage.title}"`} • {new Date(review.createdAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-1 flex-shrink-0">
                              {!review.isApproved && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-emerald-600 hover:bg-emerald-50"
                                  onClick={() => handleReviewAction(review.id, 'approve')}
                                  title="Approve"
                                >
                                  <ThumbsUp className="w-4 h-4" />
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-rose-600 hover:bg-rose-50"
                                onClick={() => handleReviewAction(review.id, 'reject')}
                                title="Reject"
                              >
                                <ThumbsDown className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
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
                <Card className="border shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5 text-emerald-600" />
                      Admin Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold text-sm">General Settings</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                          <div>
                            <p className="font-medium text-sm">Email Notifications</p>
                            <p className="text-xs text-muted-foreground">Receive email alerts for new bookings</p>
                          </div>
                          <Button variant="outline" size="sm">Enabled</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                          <div>
                            <p className="font-medium text-sm">Auto-approve Bookings</p>
                            <p className="text-xs text-muted-foreground">Automatically confirm new bookings</p>
                          </div>
                          <Button variant="outline" size="sm">Disabled</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                          <div>
                            <p className="font-medium text-sm">Auto-approve Reviews</p>
                            <p className="text-xs text-muted-foreground">Publish reviews without manual approval</p>
                          </div>
                          <Button variant="outline" size="sm">Disabled</Button>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h3 className="font-semibold text-sm">Site Information</h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Site Name</Label>
                          <Input defaultValue="Go Green Tours & Travels" />
                        </div>
                        <div className="space-y-2">
                          <Label>Contact Email</Label>
                          <Input defaultValue="info@gogreentours.com" />
                        </div>
                      </div>
                    </div>

                    <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white">
                      <Settings className="w-4 h-4" />
                      Save Settings
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-sm font-medium">{children}</label>;
}
