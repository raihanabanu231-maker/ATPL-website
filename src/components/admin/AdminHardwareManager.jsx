import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff, Cpu } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { fetchAdminHardware, saveHardware, deleteHardware } from '../../services/hardwareService';
import { PageHeader, Button, DataTable, StatusBadge, SlidePanel, ConfirmDialog, EmptyState, Field, inputStyle, T } from './ui/AdminUI';
import { ImagePicker } from './ui/ImagePicker';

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


const Section = ({ children }) => <div style={{ color: T.cyan, fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.06em', margin: '1.4rem 0 0.7rem' }}>{children}</div>;

export const AdminHardwareManager = () => {
  const { authSession, addToast } = useApp();
  const token = authSession?.token || '';
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const load = useCallback(async () => {
    try { setItems(await fetchAdminHardware(token)); }
    catch (e) { addToast('Could not load hardware', e.message, 'error'); }
    finally { setLoading(false); }
  }, [token]); // eslint-disable-line
  useEffect(() => { load(); }, [load]);

  const edit = (p) => setForm({
    ...EMPTY, ...p, tags: (p.tags || []).join(', '),
    specs: [...(p.specs || []), ...EMPTY.specs].slice(0, 4).map((s) => ({ label: s.label || '', val: s.val ?? '', suffix: s.suffix || '', prefix: s.prefix || '' })),
    blueprint: { ...EMPTY.blueprint, ...(p.blueprint || {}) }
  });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setSpec = (i, k, v) => setForm((f) => ({ ...f, specs: f.specs.map((s, n) => (n === i ? { ...s, [k]: v } : s)) }));

  const submit = async () => {
    if (!form.title.trim()) return addToast('Name needed', 'Please enter the product name.', 'error');
    if (!form.imageUrl && !form.videoUrl) return addToast('Media needed', 'Add at least an image or a video.', 'error');
    setSaving(true);
    try {
      await saveHardware(form, token);
      addToast(form.id ? 'Product updated' : 'Product added', form.status === 'published' ? 'It is now live on the Hardware page.' : 'Saved as a draft.', 'success');
      setForm(null); load();
    } catch (x) { addToast('Save failed', x.message, 'error'); } finally { setSaving(false); }
  };
  const toggle = async (p) => {
    try { await saveHardware({ ...p, status: p.status === 'draft' ? 'published' : 'draft' }, token); load(); }
    catch (x) { addToast('Update failed', x.message, 'error'); }
  };
  const remove = async () => {
    try { await deleteHardware(toDelete.id, token); addToast('Deleted', `${toDelete.title} was removed.`, 'success'); setToDelete(null); load(); }
    catch (x) { addToast('Delete failed', x.message, 'error'); }
  };

  return (
    <>
      <PageHeader title="Hardware products" subtitle="Products you add here appear on the Hardware page, after the built-in catalog."
        actions={<Button icon={Plus} onClick={() => setForm({ ...EMPTY })}>Add hardware</Button>} />

      {loading ? <div style={{ color: T.muted }}>Loading…</div> : (
        <DataTable
          rows={items} searchKeys={['title', 'categoryName', 'oem']}
          columns={[
            { key: 'imageUrl', label: '', render: (r) => <div style={{ width: 56, height: 42, borderRadius: 6, background: '#050b18', overflow: 'hidden' }}>{r.imageUrl && <img src={r.imageUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}</div> },
            { key: 'title', label: 'Name', render: (r) => <strong>{r.title}</strong> },
            { key: 'categoryName', label: 'Category' },
            { key: 'oem', label: 'Brand' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }
          ]}
          rowActions={(r) => (
            <span style={{ display: 'inline-flex', gap: 6 }}>
              <Button variant="ghost" icon={Pencil} onClick={() => edit(r)}>Edit</Button>
              <Button variant="ghost" title={r.status === 'draft' ? 'Publish' : 'Hide'} onClick={() => toggle(r)}>{r.status === 'draft' ? <Eye size={16} /> : <EyeOff size={16} />}</Button>
              <Button variant="ghost" title="Delete" onClick={() => setToDelete(r)}><Trash2 size={16} color="#f87171" /></Button>
            </span>
          )}
          empty={<EmptyState icon={Cpu} title="No hardware added yet" text="The built-in catalog stays on the page. Click Add hardware to publish a new product." action={<Button icon={Plus} onClick={() => setForm({ ...EMPTY })}>Add hardware</Button>} />}
        />
      )}

      <SlidePanel open={Boolean(form)} title={form?.id ? 'Edit hardware' : 'Add hardware'} onClose={() => setForm(null)}
        footer={<><Button variant="ghost" onClick={() => setForm(null)}>Cancel</Button><Button variant="success" disabled={saving} onClick={submit}>{saving ? 'Saving…' : 'Save'}</Button></>}>
        {form && (
          <>
            <Section>BASICS</Section>
            <Field label="Product name *"><input style={inputStyle} value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="ATPL Industrial 2D Scanner" /></Field>
            <Field label="Short tagline"><input style={inputStyle} value={form.subtitle} onChange={(e) => set('subtitle', e.target.value)} /></Field>
            <Field label="Category *"><select style={inputStyle} value={form.category} onChange={(e) => set('category', e.target.value)}>{CATEGORIES.map(([id, l]) => <option key={id} value={id}>{l}</option>)}</select></Field>
            <Field label="Brand / OEM"><input style={inputStyle} value={form.oem} onChange={(e) => set('oem', e.target.value)} /></Field>
            <Field label="Badge text"><input style={inputStyle} value={form.badgeText} onChange={(e) => set('badgeText', e.target.value)} placeholder="IP67 Sealed" /></Field>
            <Field label="Description"><textarea rows={4} style={{ ...inputStyle, resize: 'vertical' }} value={form.description} onChange={(e) => set('description', e.target.value)} /></Field>
            <Field label="Feature tags" hint="Separate with commas, up to 8"><input style={inputStyle} value={form.tags} onChange={(e) => set('tags', e.target.value)} placeholder="IP67, Bluetooth 5.2" /></Field>
            <Field label="Accent colour"><input type="color" style={{ ...inputStyle, padding: 3, maxWidth: 120 }} value={form.accentColor} onChange={(e) => set('accentColor', e.target.value)} /></Field>

            <Section>IMAGE &amp; VIDEO</Section>
            <ImagePicker label="Product image" value={form.imageUrl} onChange={(v) => set('imageUrl', v)} />
            <ImagePicker label="360° / product video (optional)" kind="video" value={form.videoUrl} onChange={(v) => set('videoUrl', v)} hint="Add at least one. With both, the image shows until the video plays." />

            <Section>KEY SPECS (UP TO 4)</Section>
            {form.specs.map((s, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1.2fr', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input style={inputStyle} placeholder="Label (Scan Rate)" value={s.label} onChange={(e) => setSpec(i, 'label', e.target.value)} />
                <input style={inputStyle} type="number" step="any" placeholder="Value" value={s.val} onChange={(e) => setSpec(i, 'val', e.target.value)} />
                <input style={inputStyle} placeholder="Unit" value={s.suffix} onChange={(e) => setSpec(i, 'suffix', e.target.value)} />
              </div>
            ))}

            <Section>FACTORY INTEGRATION DETAILS</Section>
            {[['controller', 'Controller / engine'], ['connectivity', 'Connectivity'], ['protocols', 'Protocols / standards'], ['roiMetric', 'Business benefit']].map(([k, l]) => (
              <Field key={k} label={l}><input style={inputStyle} value={form.blueprint[k]} onChange={(e) => setForm((f) => ({ ...f, blueprint: { ...f.blueprint, [k]: e.target.value } }))} /></Field>
            ))}

            <Section>VISIBILITY</Section>
            <Field label="Status">
              <select style={inputStyle} value={form.status} onChange={(e) => set('status', e.target.value)}>
                <option value="published">Published (visible on website)</option>
                <option value="draft">Draft (hidden)</option>
              </select>
            </Field>
          </>
        )}
      </SlidePanel>

      <ConfirmDialog open={Boolean(toDelete)} title={`Delete "${toDelete?.title}"?`} text="It will be removed from the website. This cannot be undone." onConfirm={remove} onCancel={() => setToDelete(null)} />
    </>
  );
};
