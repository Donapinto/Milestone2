'use client';
import { useEffect, useState } from 'react';
import Loading from '@/components/Loading';
import EmptyState from '@/components/EmptyState';
import { useApp } from '@/context/AppContext';
export default function Demand() {
    const { taluka, setTaluka, service, setService } = useApp();
    const [requests, setRequests] = useState([]);
    const [equipment, setEquipment] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selected, setSelected] = useState(null);
    useEffect(() => { Promise.all([fetch('/api/requests'), fetch('/api/equipment')]).then(async ([a, b]) => { if (!a.ok || !b.ok)
        throw new Error(); setRequests(await a.json()); setEquipment(await b.json()); }).catch(() => setError('Could not load the demand board.')).finally(() => setLoading(false)); }, []);
    const filtered = requests.filter(r => (taluka === 'All' || r.taluka === taluka) && (service === 'All' || r.serviceType === service) && r.status === 'requested');
    const clusters = filtered.reduce((a, r) => { const k = `${r.village} — ${r.serviceType}`; (a[k] ?? (a[k] = [])).push(r); return a; }, {});
    const ranked = (r) => equipment.filter(e => e.type === r.serviceType).map(e => { let score = 40; if (e.villages.includes(r.village))
        score += 30; if (e.taluka === r.taluka)
        score += 15; score += Math.max(0, 15 - Math.round(e.rateAmount / 100)); return { e, score, reasons: [e.villages.includes(r.village) ? 'Same-village coverage' : 'Nearby taluka coverage', 'Service matches', 'Sample availability: open date range', '₹' + e.rateAmount + '/' + e.rateUnit] }; }).sort((a, b) => b.score - a.score).slice(0, 3);
    return <div className="space-y-5"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-bold text-emerald-700">Coordinator view</p><h1 className="text-3xl font-black">Demand board</h1></div><div className="flex gap-2"><select aria-label="Filter by taluka" className="input w-36" value={taluka} onChange={e => setTaluka(e.target.value)}><option>All</option><option>Junnar</option><option>Ambegaon</option></select><select aria-label="Filter by service" className="input w-36" value={service} onChange={e => setService(e.target.value)}><option>All</option><option>Tractor</option><option>Harvester</option><option>Sprayer</option><option>Drone Spraying</option></select></div></div>{error && <p role="alert" className="text-sm text-red-700">{error}</p>}{loading ? <Loading /> : Object.keys(clusters).length === 0 ? <EmptyState title="No open demand matches"/> : <div className="grid gap-3 md:grid-cols-2">{Object.entries(clusters).map(([name, list]) => <article key={name} className="card"><div className="flex items-center justify-between"><h2 className="font-bold">{name}</h2><span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-black text-emerald-800">{list.length}</span></div><p className="mt-2 text-sm text-slate-500">{list.reduce((sum, r) => sum + r.areaAcres, 0)} acres requested</p><button onClick={() => setSelected(list[0])} className="secondary mt-4 w-full">View matches</button></article>)}</div>}{selected && <div className="fixed inset-0 z-50 flex items-end bg-slate-900/40 md:items-center md:justify-center"><div className="max-h-[85vh] w-full overflow-auto rounded-t-3xl bg-white p-5 md:max-w-xl md:rounded-3xl"><div className="flex justify-between"><h2 className="text-xl font-black">Top providers</h2><button aria-label="Close matches" onClick={() => setSelected(null)} className="text-2xl">×</button></div><p className="mt-1 text-sm text-slate-500">{selected.serviceType} • {selected.village} • {selected.areaAcres} acres</p><div className="mt-4 space-y-3">{ranked(selected).map(({ e, score, reasons }) => <article key={e.id} className="card"><div className="flex justify-between"><div><h3 className="font-bold">{e.providerName}</h3><p className="text-sm">₹{e.rateAmount}/{e.rateUnit}</p></div><span className="font-black text-leaf">{score}%</span></div><ul className="mt-2 list-disc pl-5 text-xs text-slate-600">{reasons.map(x => <li key={x}>{x}</li>)}</ul></article>)}</div></div></div>}</div>;
}
