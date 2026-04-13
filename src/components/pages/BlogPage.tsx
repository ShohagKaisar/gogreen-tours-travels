'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Search, Calendar, User, ArrowRight, Clock, TrendingUp,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useAppStore } from '@/store/useAppStore';
import type { BlogPost } from '@/types';

const blogCategories = ['All', 'Travel Guide', 'Travel Tips', 'Nature'] as const;
type BlogCategory = typeof blogCategories[number];

export default function BlogPage() {
  const navigate = useAppStore((s) => s.navigate);
  const setSelectedTour = useAppStore((s) => s.setSelectedTour);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.set('limit', '20');
      if (activeCategory !== 'All') params.set('category', activeCategory);
      const res = await fetch(`/api/blogs?${params.toString()}`);
      const data = await res.json();
      if (data.blogs) setBlogs(data.blogs);
    } catch {
      // Use fallback data
      setBlogs(fallbackBlogs);
    } finally {
      setLoading(false);
    }
  }, [activeCategory]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const filteredBlogs = blogs.filter((blog) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      blog.title.toLowerCase().includes(q) ||
      blog.excerpt?.toLowerCase().includes(q) ||
      blog.author.toLowerCase().includes(q) ||
      blog.category?.toLowerCase().includes(q)
    );
  });

  const featuredBlog = filteredBlogs[0];
  const remainingBlogs = filteredBlogs.slice(1);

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
              <BookOpen className="w-3.5 h-3.5 mr-1.5" />
              Our Blog
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Travel Blog & Tips</h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              Get inspired with travel stories, tips, and guides to make your next adventure unforgettable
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
            <span className="text-white font-medium">Blog</span>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="max-w-7xl mx-auto px-4 -mt-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-xl shadow-lg border p-4 flex flex-col md:flex-row items-center gap-4"
        >
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 rounded-lg"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {blogCategories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveCategory(cat)}
                className={
                  activeCategory === cat
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg'
                    : 'rounded-lg'
                }
              >
                {cat}
              </Button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Blog Content */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        {/* Loading State */}
        {loading && (
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <Skeleton className="h-80 rounded-xl" />
              <div className="space-y-4">
                <Skeleton className="h-6 w-32 rounded-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-48 rounded-xl" />
                  <Skeleton className="h-5 w-24 rounded-full" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Blog Grid */}
        {!loading && (
          <>
            {/* Featured Blog */}
            {featuredBlog && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                  <h2 className="text-lg font-semibold text-foreground">Featured Article</h2>
                </div>
                <Card className="overflow-hidden border-0 shadow-lg cursor-pointer group hover:shadow-xl transition-all duration-300" onClick={() => navigate('blog-detail')}>
                  <div className="grid md:grid-cols-2">
                    <div className="relative h-64 md:h-auto overflow-hidden">
                      <Image
                        src={featuredBlog.image || '/images/gallery-banner.jpg'}
                        alt={featuredBlog.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <Badge className="absolute top-4 left-4 bg-emerald-600 text-white">
                        {featuredBlog.category || 'Travel'}
                      </Badge>
                    </div>
                    <CardContent className="p-6 md:p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5" />
                          {featuredBlog.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(featuredBlog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-emerald-600 transition-colors">
                        {featuredBlog.title}
                      </h3>
                      <p className="text-muted-foreground mb-6 line-clamp-3">
                        {featuredBlog.excerpt || 'Discover the latest travel insights and tips for your next adventure...'}
                      </p>
                      <div className="flex items-center gap-2 text-emerald-600 font-medium">
                        Read Full Article
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Blog Cards Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory}-${searchQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {remainingBlogs.map((blog, index) => (
                  <motion.div
                    key={blog.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card
                      className="overflow-hidden border shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group h-full flex flex-col"
                      onClick={() => navigate('blog-detail')}
                    >
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={blog.image || '/images/gallery-banner.jpg'}
                          alt={blog.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <Badge className="absolute top-3 left-3 bg-emerald-600 text-white text-xs">
                          {blog.category || 'Travel'}
                        </Badge>
                      </div>
                      <CardContent className="p-5 flex flex-col flex-1">
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {blog.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {Math.ceil(Math.random() * 8 + 3)} min read
                          </span>
                        </div>
                        <h3 className="font-semibold text-lg mb-2 group-hover:text-emerald-600 transition-colors line-clamp-2">
                          {blog.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                          {blog.excerpt || 'Explore this exciting travel topic and discover new ways to enhance your journey...'}
                        </p>
                        <div className="flex items-center justify-between pt-2 border-t">
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                          <span className="text-sm text-emerald-600 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                            Read More <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {filteredBlogs.length === 0 && !loading && (
              <div className="text-center py-20">
                <BookOpen className="w-16 h-16 mx-auto text-muted-foreground/40 mb-4" />
                <p className="text-muted-foreground text-lg">No articles found</p>
                <p className="text-muted-foreground/70 text-sm mt-1">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

// Fallback blogs in case API fails
const fallbackBlogs: BlogPost[] = [
  {
    id: '1',
    title: 'Top 10 Must-Visit Places in Bangladesh',
    slug: 'top-10-places-bangladesh',
    excerpt: 'From the world\'s longest natural sea beach to mystical mangrove forests, Bangladesh is a treasure trove of natural wonders.',
    content: '',
    image: '/images/tour-sundarbans.jpg',
    author: 'Go Green Tours',
    category: 'Travel Guide',
    tags: '["bangladesh", "travel", "guide"]',
    published: true,
    viewCount: 1250,
    createdAt: new Date('2024-12-15').toISOString(),
  },
  {
    id: '2',
    title: 'Essential Travel Tips for First-Time Visitors',
    slug: 'travel-tips-first-timers',
    excerpt: 'Planning your first trip to Bangladesh? Here are the essential tips you need to know before you go.',
    content: '',
    image: '/images/gallery-river.jpg',
    author: 'Sarah Ahmed',
    category: 'Travel Tips',
    tags: '["tips", "beginners"]',
    published: true,
    viewCount: 980,
    createdAt: new Date('2024-12-10').toISOString(),
  },
  {
    id: '3',
    title: 'Exploring the Sundarbans: A Complete Guide',
    slug: 'sundarbans-complete-guide',
    excerpt: 'The largest mangrove forest in the world awaits. Learn everything about visiting the Sundarbans.',
    content: '',
    image: '/images/tour-sundarbans.jpg',
    author: 'Go Green Tours',
    category: 'Nature',
    tags: '["sundarbans", "nature"]',
    published: true,
    viewCount: 2100,
    createdAt: new Date('2024-12-05').toISOString(),
  },
  {
    id: '4',
    title: 'Best Time to Visit Cox\'s Bazar',
    slug: 'best-time-coxs-bazar',
    excerpt: 'Discover the ideal seasons to visit the world\'s longest natural sea beach and make the most of your trip.',
    content: '',
    image: '/images/tour-saint-martin.jpg',
    author: 'Rahim Uddin',
    category: 'Travel Guide',
    tags: '["coxs-bazar", "beach"]',
    published: true,
    viewCount: 760,
    createdAt: new Date('2024-11-28').toISOString(),
  },
];
