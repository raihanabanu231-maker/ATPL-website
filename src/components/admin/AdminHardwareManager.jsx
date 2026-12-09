import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Pencil, Trash2, Eye, EyeOff, Upload, X, Save, Image as ImageIcon, Film } from 'lucide-react';
import { fetchAdminHardware, saveHardware, deleteHardware, uploadMedia } from '../../services/hardwareService';

const CATEGORIES = [
    ['scanners', 'Scanning'], ['printers', 'Printers'], ['mobility', 'Mobility Edge'], ['rfid', 'RFID Portals'],
    ['marking', 'DPM Marking'], ['plc', 'Machine Vision'], ['touch', 'Touch Systems'], ['kiosk', 'Kiosks'], ['voice', 'Wearable Voice']
];
const EMPTY = {
    title: '', subtitle: '', description: '', category: 'scanners', oem: 'ATPL', badgeText: '', accentColor: '#00f0ff',
    imageUrl: '', videoUrl: '', tags: '', status: 'published',
    specs: [{ label: '', val: '', suffix: '' }, { label: '', val: '', suffix: '' }, { label: '', val: '', suffix: '' }, { label: '', val: '', suffix: '' }],
    blueprint: { controller: '', connectivity: '', protocols: '', roiMetric: '' }
};

const S = {
    card: { background: 'rgba(15,23,42,.75)', border: '1px solid rgba(148,163,184,.18)', borderRadius: 14 },
    input: { width: '100%', boxSizing: 'border-box', background: '#0b1324', color: '#e2e8f0', border: '1px solid rgba(148,163,184,.28)', borderRadius: 8, padding: '.6rem .75rem', fontSize: '.9rem', fontFamily: 'inherit' },
    label: { display: 'block', fontSize: '.78rem', fontWeight: 700, color: '#94a3b8', marginBottom: '.35rem' },
    btn: { display: 'inline-flex', alignItems: 'center', gap: '.4rem', border: 0, borderRadius: 8, padding: '.55rem 1rem', fontWeight: 700, fontSize: '.85rem', cursor: 'pointer' },
    h: { fontSize: '.8rem', fontWeight: 800, color: '#00f0ff', margin: '1.4rem 0 .7rem', letterSpacing: '.04em' }
};
const Field = ({ label, children, hint }) => (<div style={{ marginBottom: '.9rem' }}><label style={S.label}>{label}</label>{children}{hint && <div style={{ fontSize: '.72rem', color: '#64748b', marginTop: '.3rem' }}>{hint}</div>}</div>);

function MediaPicker({ kind, value, onChange, token }) {
    const [pct, setPct] = useState(null);
    const [err, setErr] = useState('');
    const isImg = kind === 'image';
    const pick = async (e) => {
        const file = e.target.files?.[0]; e.target.value = '';
        if (!file) return;
        setErr(''); setPct(0);
        try { onChange(await uploadMedia(file, token, setPct)); } catch (x) { setErr(x.message); } finally { setPct(null); }
    };
    return (
        <div style={{ ...S.card, padding: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', fontWeight: 800, color: '#e2e8f0', marginBottom: '.7rem' }}>
                {isImg ? <ImageIcon size={16} /> : <Film size={16} />}{isImg ? 'Product image' : '360° / product video'}
            </div>
            {value && (
                <div style={{ position: 'relative', marginBottom: '.7rem', background: '#050b18', borderRadius: 10, padding: 6, textAlign: 'center' }}>
                    {isImg ? <img src={value} alt="Preview" style={{ maxWidth: '100%', maxHeight: 170, objectFit: 'contain' }} />
                        : <video src={value} muted loop autoPlay playsInline style={{ maxWidth: '100%', maxHeight: 170 }} />}
                    <button type="button" onClick={() => onChange('')} aria-label="Remove" style={{ position: 'absolute', top: 6, right: 6, background: '#0f172a', color: '#fff', border: '1px solid #334155', borderRadius: 999, width: 28, height: 28, cursor: 'pointer' }}><X size={14} /></button>
                </div>
            )}
            <label style={{ ...S.btn, background: '#0071ba', color: '#fff' }}>
                <Upload size={15} />{pct !== null ? `Uploading ${pct}%` : `Upload ${isImg ? 'image' : 'video'}`}
                <input type="file" hidden disabled={pct !== null} accept={isImg ? 'image/png,image/jpeg,image/webp,image/avif,image/gif' : 'video/mp4,video/webm'} onChange={pick} />
            </label>
            <div style={{ fontSize: '.72rem', color: '#64748b', margin: '.5rem 0 .4rem' }}>{isImg ? 'JPG, PNG, WEBP up to 15 MB' : 'MP4 or WEBM up to 200 MB'} — or paste a link:</div>
            <input style={S.input} placeholder={isImg ? 'https://… or /assets/…' : 'https://…/video.mp4'} value={value} onChange={(e) => onChange(e.target.value)} />
            {err && <div role="alert" style={{ color: '#f87171', fontSize: '.8rem', marginTop: '.5rem' }}>{err}</div>}
        </div>
    );
}

export const AdminHardwareManager = () => {
    const { authSession, addToast } = useApp();
    const token = authSession?.token || '';
    // keep the latest toast function in a ref so a failed load can never trigger an endless retry loop
    const toastRef = useRef(addToast);
    toastRef.current = addToast;
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState(null); // null = list view
    const [saving, setSaving] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        try { setItems(await fetchAdminHardware(token)); }
        catch (e) { toastRef.current('Could not load hardware', e.message, 'error'); }
        finally { setLoading(false); }
    }, [token]);
    useEffect(() => { load(); }, [load]);

    const edit = (p) => setForm({
        ...EMPTY, ...p, tags: (p.tags || []).join(', '),
        specs: [...(p.specs || []), ...EMPTY.specs].slice(0, 4).map((s) => ({ label: s.label || '', val: s.val ?? '', suffix: s.suffix || '', prefix: s.prefix || '' })),
        blueprint: { ...EMPTY.blueprint, ...(p.blueprint || {}) }
    });
    const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
    const setSpec = (i, k, v) => setForm((f) => ({ ...f, specs: f.specs.map((s, n) => (n === i ? { ...s, [k]: v } : s)) }));

    const submit = async (e) => {
        e.preventDefault();
        if (!form.title.trim()) return addToast('Name needed', 'Please enter the product name.', 'error');
        if (!form.imageUrl && !form.videoUrl) return addToast('Media needed', 'Add at least an image or a video.', 'error');
        setSaving(true);
        try {
            await saveHardware(form, token);
            addToast(form.id ? 'Product updated' : 'Product added', `${form.title} is saved${form.status === 'published' ? ' and live on the Hardware page.' : ' as a draft.'}`, 'success');
            setForm(null); load();
        } catch (x) { addToast('Save failed', x.message, 'error'); } finally { setSaving(false); }
    };
    const toggle = async (p) => {
        try { await saveHardware({ ...p, tags: p.tags, status: p.status === 'draft' ? 'published' : 'draft' }, token); load(); }
        catch (x) { addToast('Update failed', x.message, 'error'); }
    };
    const remove = async (p) => {
        if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
        try { await deleteHardware(p.id, token); addToast('Deleted', `${p.title} was removed.`, 'success'); load(); }
        catch (x) { addToast('Delete failed', x.message, 'error'); }
    };

    if (form) {
        return (
            <form onSubmit={submit} style={{ maxWidth: 980, margin: '0 auto', color: '#e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '.8rem' }}>
                    <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#f1f5f9' }}>{form.id ? 'Edit hardware' : 'Add new hardware'}</h2>
                    <div style={{ display: 'flex', gap: '.6rem' }}>
                        <button type="button" onClick={() => setForm(null)} style={{ ...S.btn, background: '#1e293b', color: '#cbd5e1' }}>Cancel</button>
                        <button type="submit" disabled={saving} style={{ ...S.btn, background: 'linear-gradient(135deg,#0071ba,#00f0ff)', color: '#041018' }}><Save size={15} />{saving ? 'Saving…' : 'Save product'}</button>
                    </div>
                </div>

                <div style={S.h}>BASICS</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '0 1rem' }}>
                    <Field label="Product name *"><input required style={S.input} value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="ATPL Industrial 2D Scanner" /></Field>
                    <Field label="Short tagline"><input style={S.input} value={form.subtitle} onChange={(e) => set('subtitle', e.target.value)} placeholder="Direct-part-mark imager for harsh lines" /></Field>
                    <Field label="Category *"><select style={S.input} value={form.category} onChange={(e) => set('category', e.target.value)}>{CATEGORIES.map(([id, l]) => <option key={id} value={id}>{l}</option>)}</select></Field>
                    <Field label="Brand / OEM"><input style={S.input} value={form.oem} onChange={(e) => set('oem', e.target.value)} placeholder="Honeywell / ATPL" /></Field>
                    <Field label="Badge text"><input style={S.input} value={form.badgeText} onChange={(e) => set('badgeText', e.target.value)} placeholder="IP67 Sealed" /></Field>
                    <Field label="Accent color"><input type="color" style={{ ...S.input, padding: 3, height: 42 }} value={form.accentColor} onChange={(e) => set('accentColor', e.target.value)} /></Field>
                </div>
                <Field label="Description"><textarea rows={5} style={{ ...S.input, resize: 'vertical' }} value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="What it does, where it is used, key benefits…" /></Field>
                <Field label="Feature tags" hint="Separate with commas, up to 8"><input style={S.input} value={form.tags} onChange={(e) => set('tags', e.target.value)} placeholder="IP67, Bluetooth 5.2, Drop-proof" /></Field>

                <div style={S.h}>IMAGE &amp; VIDEO</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1rem' }}>
                    <MediaPicker kind="image" value={form.imageUrl} onChange={(v) => set('imageUrl', v)} token={token} />
                    <MediaPicker kind="video" value={form.videoUrl} onChange={(v) => set('videoUrl', v)} token={token} />
                </div>
                <div style={{ fontSize: '.75rem', color: '#64748b', marginTop: '.5rem' }}>Add at least one. If both are added, the video plays on the card and the image is used as its preview.</div>

                <div style={S.h}>KEY SPECS (up to 4)</div>
                {form.specs.map((s, i) => (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1.2fr', gap: '.6rem', marginBottom: '.6rem' }}>
                        <input style={S.input} placeholder="Label (e.g. Scan Rate)" value={s.label} onChange={(e) => setSpec(i, 'label', e.target.value)} />
                        <input style={S.input} type="number" step="any" placeholder="Value" value={s.val} onChange={(e) => setSpec(i, 'val', e.target.value)} />
                        <input style={S.input} placeholder="Unit (e.g. scans/s)" value={s.suffix} onChange={(e) => setSpec(i, 'suffix', e.target.value)} />
                    </div>
                ))}

                <div style={S.h}>FACTORY INTEGRATION DETAILS</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '0 1rem' }}>
                    {[['controller', 'Controller / engine'], ['connectivity', 'Connectivity'], ['protocols', 'Protocols / standards'], ['roiMetric', 'Business benefit']].map(([k, l]) => (
                        <Field key={k} label={l}><input style={S.input} value={form.blueprint[k]} onChange={(e) => setForm((f) => ({ ...f, blueprint: { ...f.blueprint, [k]: e.target.value } }))} /></Field>
                    ))}
                </div>

                <div style={S.h}>VISIBILITY</div>
                <Field label="Status"><select style={{ ...S.input, maxWidth: 280 }} value={form.status} onChange={(e) => set('status', e.target.value)}><option value="published">Published (visible on website)</option><option value="draft">Draft (hidden)</option></select></Field>
            </form>
        );
    }

    return (
        <div style={{ color: '#e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.2rem' }}>
                <div>
                    <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#f1f5f9' }}>Hardware products</h2>
                    <div style={{ color: '#94a3b8', fontSize: '.88rem', marginTop: '.25rem' }}>Products added here appear on the website Hardware page, after the built-in catalog.</div>
                </div>
                <button onClick={() => setForm({ ...EMPTY })} style={{ ...S.btn, background: 'linear-gradient(135deg,#0071ba,#00f0ff)', color: '#041018' }}><Plus size={16} />Add new hardware</button>
            </div>
            {loading ? <div style={{ color: '#94a3b8' }}>Loading…</div> : items.length === 0 ? (
                <div style={{ ...S.card, padding: '3rem 1rem', textAlign: 'center', color: '#94a3b8' }}>No custom products yet. Click <b style={{ color: '#e2e8f0' }}>Add new hardware</b> to upload your first one.</div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))', gap: '1rem' }}>
                    {items.map((p) => (
                        <div key={p.id} style={{ ...S.card, overflow: 'hidden', opacity: p.status === 'draft' ? 0.65 : 1 }}>
                            <div style={{ height: 170, background: '#050b18', display: 'grid', placeItems: 'center' }}>
                                {p.imageUrl ? <img src={p.imageUrl} alt={p.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                    : p.videoUrl ? <video src={p.videoUrl} muted playsInline preload="metadata" style={{ maxWidth: '100%', maxHeight: '100%' }} /> : null}
                            </div>
                            <div style={{ padding: '.9rem 1rem' }}>
                                <div style={{ fontWeight: 800 }}>{p.title}</div>
                                <div style={{ fontSize: '.8rem', color: '#94a3b8', margin: '.2rem 0 .7rem' }}>{p.categoryName} · {p.status === 'draft' ? 'Draft' : 'Live'}</div>
                                <div style={{ display: 'flex', gap: '.4rem' }}>
                                    <button onClick={() => edit(p)} style={{ ...S.btn, background: '#0071ba', color: '#fff', padding: '.4rem .7rem' }}><Pencil size={14} />Edit</button>
                                    <button onClick={() => toggle(p)} title={p.status === 'draft' ? 'Publish' : 'Hide'} style={{ ...S.btn, background: '#1e293b', color: '#cbd5e1', padding: '.4rem .7rem' }}>{p.status === 'draft' ? <Eye size={14} /> : <EyeOff size={14} />}</button>
                                    <button onClick={() => remove(p)} title="Delete" style={{ ...S.btn, background: '#3b1218', color: '#fca5a5', padding: '.4rem .7rem' }}><Trash2 size={14} /></button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};