import { NextResponse } from 'next/server';
import { bookingStore, updateBooking } from '@/lib/store';
export async function GET() { return NextResponse.json(bookingStore); }
export async function PATCH(req) { const b = await req.json(); updateBooking(b.id, b.status); return NextResponse.json({ ok: true }); }
