import { NextRequest, NextResponse } from 'next/server';
import { updateEquipment, deleteEquipment } from '@/lib/store';

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const b = await req.json();
  updateEquipment(id, {
    ...b,
    villages:
      b.villages
        ? String(b.villages)
            .split(',')
            .map((x: string) => x.trim())
            .filter(Boolean)
        : undefined,
    rateAmount: b.rateAmount !== undefined ? Number(b.rateAmount) : undefined,
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  deleteEquipment(id);
  return NextResponse.json({ ok: true });
}
