import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    if (!email) return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    await db.newsletter.create({ data: { email } });
    return NextResponse.json({ success: true, message: 'Successfully subscribed!' }, { status: 201 });
  } catch (error: any) {
    if (error.code === 'P2002') return NextResponse.json({ success: true, message: 'Already subscribed!' });
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const count = await db.newsletter.count({ where: { isActive: true } });
    return NextResponse.json({ count });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
