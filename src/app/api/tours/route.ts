import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/tours - List all tours with optional filters
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const query = searchParams.get('query');
    const sortBy = searchParams.get('sortBy') || 'popular';
    const priceMin = searchParams.get('priceMin');
    const priceMax = searchParams.get('priceMax');
    const duration = searchParams.get('duration');
    const featured = searchParams.get('featured');
    const popular = searchParams.get('popular');
    const slug = searchParams.get('slug');

    const where: any = { status: 'active' };

    if (category && category !== 'all') {
      where.category = category;
    }
    if (query) {
      where.OR = [
        { title: { contains: query } },
        { location: { contains: query } },
        { description: { contains: query } },
        { shortDesc: { contains: query } },
      ];
    }
    if (priceMin) {
      where.pricePerPerson = { gte: parseFloat(priceMin) };
    }
    if (priceMax) {
      where.pricePerPerson = { lte: parseFloat(priceMax) };
    }
    if (duration) {
      const days = parseInt(duration);
      if (days <= 2) where.durationDays = { lte: 2 };
      else if (days <= 3) where.durationDays = { lte: 3 };
      else if (days <= 5) where.durationDays = { lte: 5, gte: 4 };
      else where.durationDays = { gte: 6 };
    }
    if (featured === 'true') where.featured = true;
    if (popular === 'true') where.popular = true;
    if (slug) where.slug = slug;

    const orderBy: any = {};
    if (sortBy === 'price_asc') orderBy.pricePerPerson = 'asc';
    else if (sortBy === 'price_desc') orderBy.pricePerPerson = 'desc';
    else if (sortBy === 'rating') orderBy.rating = 'desc';
    else orderBy.bookedCount = 'desc';

    const tours = await db.tourPackage.findMany({
      where,
      orderBy,
      include: {
        _count: {
          select: { bookings: true, reviews: true },
        },
      },
    });

    const formattedTours = tours.map(tour => ({
      ...tour,
      includes: JSON.parse(tour.includes),
      excludes: JSON.parse(tour.excludes),
      itinerary: JSON.parse(tour.itinerary),
      highlights: JSON.parse(tour.highlights),
      images: JSON.parse(tour.images),
    }));

    return NextResponse.json({ tours: formattedTours, count: formattedTours.length });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
