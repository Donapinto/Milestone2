'use client';
import { useEffect, useState } from 'react';
export default function NewRequest() { const [form, setForm] = useState({ serviceType: '', crop: '', areaAcres: '', village: '', startDate: '', endDate: '', taluka: 'Junnar' }); const [errors, setErrors] = useState({}); const [message, setMessage] = useState(''); const update = (k, v) => setForm({ ...form, [k]: v }); function validate() { const e = {}; if (!form.serviceType)
    e.serviceType = 'Service type is required'; if (!form.crop)
    e.crop = 'Crop is required'; if (!form.areaAcres || Number(form.areaAcres) <= 0)
    e.areaAcres = 'Plot size must be greater than zero'; if (!form.village)
    e.village = 'Village is required'; if (!form.startDate)
    e.startDate = 'Start date is required'; if (!form.endDate)
    e.endDate = 'End date is required';
else if (form.startDate && form.endDate < form.startDate)
    e.endDate = 'End date must be after or equal to start date'; return e; } async function submit(ev) { ev.preventDefault(); const e = validate(); setErrors(e); if (Object.keys(e).length)
    return; setMessage(''); try {
    const r = await fetch('/api/requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    if (!r.ok)
        throw new Error();
    setMessage('Request submitted successfully.');
    setForm({ serviceType: '', crop: '', areaAcres: '', village: '', startDate: '', endDate: '', taluka: 'Junnar' });
}
catch {
    setMessage('Unable to submit your request. Please try again.');
} } useEffect(() => { const raw = localStorage.getItem('agrilink-draft'); if (!raw)
    return; try {
    const d = JSON.parse(raw);
    setForm(prev => ({ ...prev, serviceType: d.service_type || '', crop: d.crop || '', areaAcres: d.area_acres?.toString() || '', village: d.village || '', startDate: d.preferred_dates?.startDate || '', endDate: d.preferred_dates?.endDate || '' }));
}
catch { }
finally {
    localStorage.removeItem('agrilink-draft');
} }, []); return <div className="mx-auto max-w-2xl space-y-5"><div><p className="text-sm font-bold text-emerald-700">Farmer service request</p><h1 className="text-3xl font-black">What do you need?</h1></div><form onSubmit={submit} noValidate className="card grid gap-4 md:grid-cols-2"><div><label className="label" htmlFor="serviceType">Service type *</label><select id="serviceType" className="input" value={form.serviceType} onChange={e => update('serviceType', e.target.value)} aria-invalid={!!errors.serviceType}><option value="">Select service</option>{['Tractor', 'Harvester', 'Sprayer', 'Drone Spraying'].map(x => <option key={x}>{x}</option>)}</select>{errors.serviceType && <p className="mt-1 text-xs text-red-700">{errors.serviceType}</p>}</div><div><label className="label" htmlFor="crop">Crop *</label><input id="crop" className="input" value={form.crop} onChange={e => update('crop', e.target.value)} aria-invalid={!!errors.crop}/>{errors.crop && <p className="mt-1 text-xs text-red-700">{errors.crop}</p>}</div><div><label className="label" htmlFor="areaAcres">Plot size (acres) *</label><input id="areaAcres" className="input" type="number" min="0.1" step="0.1" value={form.areaAcres} onChange={e => update('areaAcres', e.target.value)} aria-invalid={!!errors.areaAcres}/>{errors.areaAcres && <p className="mt-1 text-xs text-red-700">{errors.areaAcres}</p>}</div><div><label className="label" htmlFor="village">Village *</label><select id="village" className="input" value={form.village} onChange={e => update('village', e.target.value)} aria-invalid={!!errors.village}><option value="">Select village</option>{['Narayangaon', 'Otur', 'Kumbharwadi', 'Ghodegaon', 'Manchar'].map(x => <option key={x}>{x}</option>)}</select>{errors.village && <p className="mt-1 text-xs text-red-700">{errors.village}</p>}</div><div><label className="label" htmlFor="startDate">Start date *</label><input id="startDate" className="input" type="date" value={form.startDate} onChange={e => update('startDate', e.target.value)}/>{errors.startDate && <p className="mt-1 text-xs text-red-700">{errors.startDate}</p>}</div><div><label className="label" htmlFor="endDate">End date *</label><input id="endDate" className="input" type="date" value={form.endDate} onChange={e => update('endDate', e.target.value)}/>{errors.endDate && <p className="mt-1 text-xs text-red-700">{errors.endDate}</p>}</div><button className="button md:col-span-2">Submit request</button>{message && <p className="text-sm font-semibold md:col-span-2" role="status">{message}</p>}</form></div>; }
