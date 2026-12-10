'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function Assistant() { const router = useRouter(); const [text, setText] = useState(''); const [loading, setLoading] = useState(false); const [error, setError] = useState(''); const [result, setResult] = useState(null); async function submit(e) { e.preventDefault(); setLoading(true); setError(''); setResult(null); try {
    const r = await fetch('/api/assistant', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) });
    const data = await r.json();
    if (!r.ok)
        throw new Error(data.error || 'Could not process request');
    setResult(data);
}
catch (e) {
    setError(e.message);
}
finally {
    setLoading(false);
} } function useResult() { localStorage.setItem('agrilink-draft', JSON.stringify(result)); router.push('/farmer/request/new'); } function speak() { const w = window; const Rec = w.webkitSpeechRecognition || w.SpeechRecognition; if (!Rec) {
    setError('Voice input is not supported by this browser.');
    return;
} const rec = new Rec(); rec.lang = 'mr-IN'; rec.interimResults = false; rec.onresult = (e) => setText(e.results[0][0].transcript); rec.onerror = () => setError('Voice input failed. Please type the request.'); rec.start(); } return <div className="mx-auto max-w-2xl space-y-5"><div><p className="text-sm font-bold text-emerald-700">Natural-language intake</p><h1 className="text-3xl font-black">Describe your need</h1></div><form onSubmit={submit} className="card space-y-3"><label className="label" htmlFor="requestText">Request in English, Marathi or Hindi</label><textarea id="requestText" className="input min-h-32" value={text} onChange={e => setText(e.target.value)} placeholder="mazya 2 acre shetat fawarni karaychi aahe udya"/><div className="flex gap-2"><button className="button" disabled={loading || !text.trim()}>{loading ? 'Processing…' : 'Extract details'}</button><button type="button" onClick={speak} className="secondary">🎙️ Speak</button></div>{error && <p role="alert" className="text-sm text-red-700">{error}</p>}</form>{result && <section className="card"><h2 className="font-bold">Extracted details — review before use</h2><dl className="mt-3 grid grid-cols-2 gap-2 text-sm"><dt className="text-slate-500">Service</dt><dd>{result.service_type || 'Not found'}</dd><dt className="text-slate-500">Crop</dt><dd>{result.crop || 'Not found'}</dd><dt className="text-slate-500">Area</dt><dd>{result.area_acres ?? 'Not found'} acres</dd><dt className="text-slate-500">Village</dt><dd>{result.village || 'Not found'}</dd><dt className="text-slate-500">Dates</dt><dd>{result.preferred_dates?.startDate || '—'} to {result.preferred_dates?.endDate || '—'}</dd></dl><button onClick={useResult} className="button mt-4 w-full">Use in request form</button></section>}</div>; }
