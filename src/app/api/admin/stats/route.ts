import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const [totalTours, totalBookings, totalReviews, totalUsers, revenue] = await Promise.all([
      db.tourPackage.count({ where: { status: 'active' } }),
      db.booking.count(),
      db.review.count({ where: { isApproved: true } }),
      db.user.count(),
      db.booking.aggregate({ where: { status: 'confirmed' }, _sum: { totalPrice: true } }),
    ]);

    const recentBookings = await db.booking.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { tourPackage: { select: { title: true, image: true } } },
    });

    const popularTours = await db.tourPackage.findMany({
      where: { status: 'active' },
      orderBy: { bookedCount: 'desc' },
      take: 5,
      select: { title: true, location: true, bookedCount: true, rating: true, image: true },
    });

    return NextResponse.json({
      stats: {
        totalTours,
        totalBookings,
        totalReviews,
        totalUsers,
        totalRevenue: revenue._sum.totalPrice || 0,
      },
      recentBookings,
      popularTours,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
