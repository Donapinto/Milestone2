'use client';
import { useEffect, useState } from 'react';
import Loading from '@/components/Loading';
import EmptyState from '@/components/EmptyState';
export default function ProviderBookings() { const [items, setItems] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); async function load() { setLoading(true); try {
    const r = await fetch('/api/bookings');
    if (!r.ok)
        throw new Error();
    setItems(await r.json());
}
catch {
    setError('Could not load bookings.');
}
finally {
    setLoading(false);
} } useEffect(() => { load(); }, []); async function update(id, status) { await fetch('/api/bookings', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) }); await load(); } return <div className="space-y-5"><h1 className="text-3xl font-black">Booking requests</h1>{error && <p role="alert" className="text-sm text-red-700">{error}</p>} {loading ? <Loading /> : items.length === 0 ? <EmptyState title="No bookings yet"/> : <div className="grid gap-3">{items.map(b => <article className="card" key={b.id}><div className="flex flex-wrap justify-between gap-2"><div><h2 className="font-bold text-base">{b.equipmentType} for {b.farmerName}</h2><p className="text-sm text-slate-500">{b.village} • ₹{b.agreedRate} agreed</p></div><span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold capitalize">{b.status}</span></div>{b.status === 'confirmed' || b.status === 'requested' ? <div className="mt-4 flex gap-2"><button className="button" onClick={() => update(b.id, 'confirmed')}>Confirm</button><button className="secondary" onClick={() => update(b.id, 'cancelled')}>Decline</button></div> : null}</article>)}</div>}</div>; }
