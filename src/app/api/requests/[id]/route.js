import { NextResponse } from 'next/server';
import { cancelRequest } from '@/lib/store';
export async function PATCH(req, { params }) { const b = await req.json(); if (b.status === 'cancelled')
    cancelRequest(params.id); return NextResponse.json({ ok: true }); }
