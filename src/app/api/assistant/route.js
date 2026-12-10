import { NextResponse } from 'next/server';
export async function POST(req) { const { text } = await req.json(); if (!text?.trim())
    return NextResponse.json({ error: 'Please describe the request.' }, { status: 400 }); const key = process.env.OPENAI_API_KEY; if (!key)
    return NextResponse.json({ error: 'AI service is not configured. Add OPENAI_API_KEY and try again.' }, { status: 503 }); try {
    const prompt = `Extract an agricultural service request as strict JSON. Return keys exactly: service_type, crop, area_acres, village, preferred_dates (object with startDate and endDate). Use 2026-12-08 as today. Supported villages: Narayangaon, Otur, Kumbharwadi, Ghodegaon, Manchar. Services: Tractor, Harvester, Sprayer, Drone Spraying. If unknown use null or "". Text: ${text}`;
    const r = await fetch('https://api.openai.com/v1/chat/completions', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'gpt-4o-mini', response_format: { type: 'json_object' }, messages: [{ role: 'system', content: 'You extract agricultural booking details. Never invent missing values.' }, { role: 'user', content: prompt }], temperature: 0 }) });
    if (!r.ok)
        throw new Error('OpenAI request failed');
    const data = await r.json();
    const parsed = JSON.parse(data.choices?.[0]?.message?.content || '{}');
    const clean = { service_type: typeof parsed.service_type === 'string' ? parsed.service_type : null, crop: typeof parsed.crop === 'string' ? parsed.crop : null, area_acres: typeof parsed.area_acres === 'number' ? parsed.area_acres : null, village: typeof parsed.village === 'string' ? parsed.village : null, preferred_dates: parsed.preferred_dates && typeof parsed.preferred_dates === 'object' ? { startDate: typeof parsed.preferred_dates.startDate === 'string' ? parsed.preferred_dates.startDate : null, endDate: typeof parsed.preferred_dates.endDate === 'string' ? parsed.preferred_dates.endDate : null } : { startDate: null, endDate: null } };
    if (clean.area_acres !== null && clean.area_acres <= 0)
        clean.area_acres = null;
    return NextResponse.json(clean);
}
catch {
    return NextResponse.json({ error: 'Could not process the request. Please enter details manually.' }, { status: 502 });
} }
