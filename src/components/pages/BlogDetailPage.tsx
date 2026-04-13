'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin,
  Bookmark, Eye, Tag, ChevronRight, BookOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useAppStore } from '@/store/useAppStore';
import type { BlogPost } from '@/types';

export default function BlogDetailPage() {
  const navigate = useAppStore((s) => s.navigate);
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedBlogs, setRelatedBlogs] = useState<BlogPost[]>([]);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch('/api/blogs?limit=5');
        const data = await res.json();
        if (data.blogs && data.blogs.length > 0) {
          const mainBlog = data.blogs[0];
          setBlog(mainBlog);
          setRelatedBlogs(data.blogs.slice(1));
        } else {
          setBlog(fallbackBlog);
          setRelatedBlogs([fallbackBlog2, fallbackBlog3]);
        }
      } catch {
        setBlog(fallbackBlog);
        setRelatedBlogs([fallbackBlog2, fallbackBlog3]);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, []);

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = blog?.title || 'Go Green Tours Blog';
    const shareUrls: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?text=${title}&url=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    };
    if (shareUrls[platform]) window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="relative h-[50vh]">
          <Skeleton className="h-full w-full" />
        </div>
        <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-1/3" />
          <div className="space-y-4 mt-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!blog) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="max-w-4xl mx-auto px-4 pt-6">
        <Button
          variant="ghost"
          onClick={() => navigate('blog')}
          className="text-muted-foreground hover:text-foreground -ml-2"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Button>
      </div>

      {/* Hero Banner */}
      <section className="relative max-w-5xl mx-auto px-4 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-64 md:h-96 rounded-2xl overflow-hidden"
        >
          <Image
            src={blog.image || '/images/gallery-banner.jpg'}
            alt={blog.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 1024px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <Badge className="bg-emerald-600 text-white mb-3">{blog.category || 'Travel'}</Badge>
            <h1 className="text-2xl md:text-4xl font-bold text-white leading-tight">{blog.title}</h1>
          </div>
        </motion.div>
      </section>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 py-10">
        {/* Meta Info */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8 pb-6 border-b"
        >
          <div className="flex items-center gap-2">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xs font-semibold">
                {blog.author.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium text-foreground">{blog.author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {Math.ceil(Math.random() * 8 + 3)} min read
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            {blog.viewCount} views
          </div>
        </motion.div>

        {/* Article Body */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:text-emerald-600 prose-img:rounded-xl"
        >
          {blog.content ? (
            <div dangerouslySetInnerHTML={{ __html: blog.content.replace(/\n/g, '<br/>') }} />
          ) : (
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                Bangladesh is a land of incredible natural beauty and cultural heritage that remains largely undiscovered by the mainstream travel world. From the world&apos;s longest natural sea beach at Cox&apos;s Bazar to the mystical mangrove forests of the Sundarbans, this South Asian gem offers experiences that will leave any traveler in awe.
              </p>

              <h2 className="text-2xl font-bold text-foreground mt-8">The Natural Wonders</h2>
              <p>
                The Sundarbans, a UNESCO World Heritage Site, is the largest mangrove forest in the world and home to the majestic Royal Bengal Tiger. This vast delta region where the Ganges and Brahmaputra rivers meet the sea is a paradise for nature lovers and wildlife enthusiasts.
              </p>

              <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-lg my-8">
                <p className="text-emerald-800 font-medium italic">
                  &ldquo;Bangladesh surprised me in ways I never expected. The warmth of its people, the richness of its culture, and the raw beauty of its landscapes make it a truly unique destination.&rdquo;
                </p>
                <p className="text-emerald-600 text-sm mt-2">&mdash; Travel Writer, National Geographic</p>
              </div>

              <h2 className="text-2xl font-bold text-foreground mt-8">Cultural Heritage</h2>
              <p>
                Bangladesh boasts a rich cultural tapestry woven over thousands of years. The ancient archaeological sites of Paharpur and Mahasthangarh speak to a glorious past, while the vibrant tea gardens of Sylhet offer a serene escape into nature&apos;s embrace.
              </p>
              <p>
                The hill districts of Rangamati, Bandarban, and Khagrachhari reveal a different side of Bangladesh &mdash; one of indigenous cultures, traditional crafts, and breathtaking mountain landscapes that rival any in Southeast Asia.
              </p>

              <h2 className="text-2xl font-bold text-foreground mt-8">Practical Travel Tips</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>The best time to visit Bangladesh is from October to March when the weather is pleasant.</li>
                <li>English is widely understood in urban areas and tourist destinations.</li>
                <li>Bangladeshi cuisine is a must-try &mdash; from street food to traditional home-cooked meals.</li>
                <li>Always carry cash in smaller denominations as card acceptance is limited.</li>
                <li>Respect local customs and dress modestly when visiting religious sites.</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mt-8">Getting Around</h2>
              <p>
                Bangladesh has a well-connected network of domestic flights, trains, and buses. For a unique experience, try the Rocket Steamer service on the rivers &mdash; a heritage that dates back to the colonial era. The waterways of Bangladesh are as much a part of the journey as the destination itself.
              </p>
            </div>
          )}
        </motion.div>

        {/* Share Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-10 pt-6 border-t"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-muted-foreground">Share this article:</span>
              <Button variant="outline" size="icon" className="rounded-full h-9 w-9" onClick={() => handleShare('facebook')}>
                <Facebook className="w-4 h-4 text-blue-600" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full h-9 w-9" onClick={() => handleShare('twitter')}>
                <Twitter className="w-4 h-4 text-sky-500" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full h-9 w-9" onClick={() => handleShare('linkedin')}>
                <Linkedin className="w-4 h-4 text-blue-700" />
              </Button>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Bookmark className="w-4 h-4" />
              Save for Later
            </Button>
          </div>
        </motion.div>

        {/* Author Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-10"
        >
          <Card className="overflow-hidden border">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xl font-bold">
                    {blog.author.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{blog.author}</h3>
                  <p className="text-sm text-emerald-600 font-medium">Travel Writer & Guide</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Passionate about sharing the beauty of Bangladesh with the world. With years of travel experience,
                    I write to inspire and guide fellow travelers on their adventures.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tags */}
        {blog.tags && (
          <div className="mt-8 flex items-center gap-2 flex-wrap">
            <Tag className="w-4 h-4 text-muted-foreground" />
            {JSON.parse(blog.tags).map((tag: string) => (
              <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-emerald-50 hover:text-emerald-700 transition-colors">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        <Separator className="my-10" />

        {/* Related Posts */}
        {relatedBlogs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              Related Articles
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedBlogs.map((related) => (
                <Card
                  key={related.id}
                  className="overflow-hidden border shadow-sm hover:shadow-md transition-all cursor-pointer group"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  <div className="flex">
                    <div className="relative w-32 h-32 flex-shrink-0">
                      <Image
                        src={related.image || '/images/gallery-banner.jpg'}
                        alt={related.title}
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                    </div>
                    <CardContent className="p-4 flex flex-col justify-center">
                      <Badge className="w-fit text-xs mb-2 bg-emerald-600 text-white">{related.category || 'Travel'}</Badge>
                      <h3 className="font-semibold text-sm group-hover:text-emerald-600 transition-colors line-clamp-2">
                        {related.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(related.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}
      </article>
    </div>
  );
}

const fallbackBlog: BlogPost = {
  id: '1',
  title: 'Top 10 Must-Visit Places in Bangladesh',
  slug: 'top-10-places-bangladesh',
  excerpt: 'From the world\'s longest natural sea beach to mystical mangrove forests.',
  content: '',
  image: '/images/tour-sundarbans.jpg',
  author: 'Go Green Tours',
  category: 'Travel Guide',
  tags: '["bangladesh", "travel", "guide"]',
  published: true,
  viewCount: 1250,
  createdAt: new Date('2024-12-15').toISOString(),
};

const fallbackBlog2: BlogPost = {
  id: '2',
  title: 'Essential Travel Tips for First-Time Visitors',
  slug: 'travel-tips-first-timers',
  excerpt: 'Planning your first trip to Bangladesh?',
  content: '',
  image: '/images/gallery-river.jpg',
  author: 'Sarah Ahmed',
  category: 'Travel Tips',
  tags: '["tips", "beginners"]',
  published: true,
  viewCount: 980,
  createdAt: new Date('2024-12-10').toISOString(),
};

const fallbackBlog3: BlogPost = {
  id: '3',
  title: 'Exploring the Sundarbans: A Complete Guide',
  slug: 'sundarbans-complete-guide',
  excerpt: 'The largest mangrove forest in the world awaits.',
  content: '',
  image: '/images/tour-sylhet.jpg',
  author: 'Go Green Tours',
  category: 'Nature',
  tags: '["sundarbans", "nature"]',
  published: true,
  viewCount: 2100,
  createdAt: new Date('2024-12-05').toISOString(),
};
