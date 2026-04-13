import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

function generateBookingCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'GGT-';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// POST /api/bookings
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, tourPackageId, fullName, email, phone, travelersCount, travelDate, specialNotes } = body;

    if (!tourPackageId || !fullName || !email || !phone || !travelersCount) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const tourPackage = await db.tourPackage.findUnique({ where: { id: tourPackageId } });
    if (!tourPackage) {
      return NextResponse.json({ error: 'Tour package not found' }, { status: 404 });
    }

    const basePrice = travelersCount >= 5 && tourPackage.groupPrice ? tourPackage.groupPrice : tourPackage.pricePerPerson;
    let discountPercent = tourPackage.discount;
    if (tourPackage.seasonalOffer && tourPackage.seasonalDiscount) {
      discountPercent = Math.max(discountPercent, tourPackage.seasonalDiscount);
    }
    const totalPrice = basePrice * travelersCount * (1 - discountPercent / 100);
    const discountApplied = basePrice * travelersCount - totalPrice;

    const bookingCode = generateBookingCode();

    const booking = await db.booking.create({
      data: {
        bookingCode,
        userId,
        tourPackageId,
        fullName,
        email,
        phone,
        travelersCount,
        travelDate: travelDate ? new Date(travelDate) : null,
        totalPrice: Math.round(totalPrice),
        discountApplied: Math.round(discountApplied),
        specialNotes,
        status: 'confirmed',
        paymentStatus: 'pending',
      },
      include: {
        tourPackage: { select: { title: true, location: true, image: true, duration: true } },
      },
    });

    await db.tourPackage.update({
      where: { id: tourPackageId },
      data: { bookedCount: { increment: 1 } },
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// GET /api/bookings
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const bookingCode = searchParams.get('bookingCode');
    const status = searchParams.get('status');
    const all = searchParams.get('all') === 'true';

    const where: any = {};
    if (userId) where.userId = userId;
    if (bookingCode) where.bookingCode = bookingCode;
    if (status && status !== 'all') where.status = status;

    const bookings = await db.booking.findMany({
      where,
      include: {
        tourPackage: { select: { title: true, location: true, image: true, duration: true, pricePerPerson: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: all ? undefined : 50,
    });

    const totalBookings = await db.booking.count({ where });
    const stats = {
      total: totalBookings,
      pending: await db.booking.count({ where: { status: 'pending' } }),
      confirmed: await db.booking.count({ where: { status: 'confirmed' } }),
      cancelled: await db.booking.count({ where: { status: 'cancelled' } }),
      totalRevenue: (await db.booking.aggregate({
        where: { status: 'confirmed' },
        _sum: { totalPrice: true },
      }))._sum.totalPrice || 0,
    };

    return NextResponse.json({ bookings, stats });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
