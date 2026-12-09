import { NextRequest, NextResponse } from 'next/server';
import { cancelRequest } from '@/lib/store';

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const b = await req.json();
  if (b.status === 'cancelled') cancelRequest(id);
  return NextResponse.json({ ok: true });
}
