'use client';
import { useEffect, useState } from 'react';
import Loading from '@/components/Loading';
import EmptyState from '@/components/EmptyState';
export default function MyRequests() { const [items, setItems] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); async function load() { setLoading(true); try {
    const r = await fetch('/api/requests');
    if (!r.ok)
        throw new Error();
    setItems(await r.json());
}
catch {
    setError('Could not load requests.');
}
finally {
    setLoading(false);
} } useEffect(() => { load(); }, []); async function cancel(id) { await fetch(`/api/requests/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'cancelled' }) }); await load(); } return <div className="space-y-5"><h1 className="text-3xl font-black">My requests</h1>{error && <p role="alert" className="text-sm text-red-700">{error}</p>}{loading ? <Loading /> : items.length === 0 ? <EmptyState /> : <div className="grid gap-3">{items.map(r => <article className="card" key={r.id}><div className="flex justify-between gap-3"><div><h2 className="font-bold">{r.serviceType} • {r.areaAcres} acres</h2><p className="text-sm text-slate-500">{r.crop} • {r.village} • {r.startDate} to {r.endDate}</p></div><span className="h-fit rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold capitalize">{r.status}</span></div>{r.status !== 'cancelled' && r.status !== 'completed' && <button onClick={() => cancel(r.id)} className="mt-4 text-sm font-bold text-red-700">Cancel request</button>}</article>)}</div>}</div>; }
