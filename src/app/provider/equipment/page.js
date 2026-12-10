'use client';
import { useEffect, useState } from 'react';
import Loading from '@/components/Loading';
import EmptyState from '@/components/EmptyState';
export default function EquipmentPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [form, setForm] = useState({ type: 'Tractor', capacity: '45 HP', rateUnit: 'hour', rateAmount: '800', villages: 'Narayangaon, Otur', taluka: 'Junnar' });
    async function load() { setLoading(true); try {
        const r = await fetch('/api/equipment');
        if (!r.ok)
            throw new Error();
        setItems(await r.json());
    }
    catch {
        setError('Could not load equipment.');
    }
    finally {
        setLoading(false);
    } }
    useEffect(() => { load(); }, []);
    async function submit(e) { e.preventDefault(); setError(''); try {
        const r = await fetch('/api/equipment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
        if (!r.ok)
            throw new Error();
        await load();
    }
    catch {
        setError('Could not save equipment.');
    } }
    async function remove(id) { await fetch(`/api/equipment/${id}`, { method: 'DELETE' }); await load(); }
    return <div className="space-y-5"><div><p className="text-sm font-bold text-emerald-700">Provider workspace</p><h1 className="text-3xl font-black">My equipment</h1></div><form onSubmit={submit} className="card grid gap-3 md:grid-cols-3"><h2 className="font-bold md:col-span-3">Add or list equipment</h2>{[['type', 'Equipment type'], ['capacity', 'Capacity'], ['rateAmount', 'Rate amount']].map(([key, label]) => { const k = key; return <div key={k}><label className="label" htmlFor={k}>{label}</label><input id={k} className="input" type={k === 'rateAmount' ? 'number' : 'text'} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })}/></div>; })}<div><label className="label" htmlFor="rateUnit">Rate unit</label><select id="rateUnit" className="input" value={form.rateUnit} onChange={e => setForm({ ...form, rateUnit: e.target.value })}><option value="hour">Per hour</option><option value="acre">Per acre</option></select></div><div><label className="label" htmlFor="villages">Villages served</label><input id="villages" className="input" value={form.villages} onChange={e => setForm({ ...form, villages: e.target.value })}/></div><div><label className="label" htmlFor="taluka">Taluka</label><select id="taluka" className="input" value={form.taluka} onChange={e => setForm({ ...form, taluka: e.target.value })}><option>Junnar</option><option>Ambegaon</option></select></div>{error && <p className="text-sm text-red-700 md:col-span-3" role="alert">{error}</p>}<button className="button md:col-span-3">Add equipment</button></form>{loading ? <Loading /> : items.length === 0 ? <EmptyState title="No equipment listed"/> : <div className="grid gap-3 md:grid-cols-2">{items.map(e => <article className="card" key={e.id}><div className="flex items-start justify-between"><div><h2 className="font-bold">{e.type}</h2><p className="text-sm text-slate-500">{e.capacity} • {e.providerName}</p></div><button onClick={() => remove(e.id)} className="text-sm font-bold text-red-700">Delete</button></div><p className="mt-3 text-lg font-black text-emerald-800">₹{e.rateAmount}/{e.rateUnit}</p><p className="mt-1 text-sm">Serves: {e.villages.join(', ')}</p><p className="mt-2 text-xs text-slate-500">Weekly availability: Mon–Sat, 8 AM–6 PM (sample)</p></article>)}</div>}</div>;
}
