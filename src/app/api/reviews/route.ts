import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/reviews
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const tourId = searchParams.get('tourId');
    const limit = parseInt(searchParams.get('limit') || '10');

    const where: any = { isApproved: true };
    if (tourId) where.tourPackageId = tourId;

    const reviews = await db.review.findMany({
      where,
      include: {
        user: {
          select: { name: true, avatar: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });

    return NextResponse.json({ reviews, count: reviews.length });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/reviews
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, tourPackageId, rating, title, comment } = body;

    if (!tourPackageId || !rating || !comment) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const review = await db.review.create({
      data: { userId, tourPackageId, rating, title, comment, isVerified: !!userId },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
