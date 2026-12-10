import { NextResponse } from 'next/server';
import { requestStore, addRequest } from '@/lib/store';
export async function GET() { return NextResponse.json(requestStore); }
export async function POST(req) { const b = await req.json(); const r = { id: `req-${Date.now()}`, farmerId: 'f-local', farmerName: b.farmerName || 'Local Farmer', serviceType: b.serviceType, crop: b.crop, areaAcres: Number(b.areaAcres), village: b.village, taluka: b.taluka || 'Junnar', startDate: b.startDate, endDate: b.endDate, status: 'requested' }; addRequest(r); return NextResponse.json(r, { status: 201 }); }
