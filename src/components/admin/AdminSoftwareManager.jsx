import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff, Code2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { fetchAdminSoftware, saveSoftware, deleteSoftware } from '../../services/softwareService';
import { PageHeader, Button, Card, DataTable, StatusBadge, SlidePanel, ConfirmDialog, EmptyState, Field, inputStyle, T } from './ui/AdminUI';
import { ImagePicker } from './ui/ImagePicker';

const EMPTY = { name: '', tagline: '', description: '', features: '', imageUrl: '', portalUrl: '', accentColor: '#0071ba', status: 'published' };

export const AdminSoftwareManager = () => {
  const { authSession, addToast } = useApp();
  const token = authSession?.token || '';
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const load = useCallback(async () => {
    try { setItems(await fetchAdminSoftware(token)); }
    catch (e) { addToast('Could not load software', e.message, 'error'); }
    finally { setLoading(false); }
  }, [token]); // eslint-disable-line
  useEffect(() => { load(); }, [load]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const edit = (p) => setForm({ ...EMPTY, ...p, features: (p.features || []).join('\n') });

  const submit = async () => {
    if (!form.name.trim()) return addToast('Name needed', 'Please enter the product name.', 'error');
    setSaving(true);
    try {
      await saveSoftware(form, token);
      addToast(form.id ? 'Product updated' : 'Product added', form.status === 'published' ? 'It is now live on the Software page.' : 'Saved as a draft.', 'success');
      setForm(null); load();
    } catch (x) { addToast('Save failed', x.message, 'error'); } finally { setSaving(false); }
  };
  const toggle = async (p) => {
    try { await saveSoftware({ ...p, status: p.status === 'draft' ? 'published' : 'draft' }, token); load(); }
    catch (x) { addToast('Update failed', x.message, 'error'); }
  };
  const remove = async () => {
    try { await deleteSoftware(toDelete.id, token); addToast('Deleted', `${toDelete.name} was removed.`, 'success'); setToDelete(null); load(); }
    catch (x) { addToast('Delete failed', x.message, 'error'); }
  };

  return (
    <>
      <PageHeader title="Software products" subtitle="Products you add here appear on the Software page, below the built-in ones."
        actions={<Button icon={Plus} onClick={() => setForm({ ...EMPTY })}>Add software</Button>} />

      {loading ? <div style={{ color: T.muted }}>Loading…</div> : (
        <DataTable
          rows={items} searchKeys={['name', 'tagline']}
          columns={[
            { key: 'imageUrl', label: '', render: (r) => <div style={{ width: 56, height: 42, borderRadius: 6, background: '#050b18', overflow: 'hidden' }}>{r.imageUrl && <img src={r.imageUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}</div> },
            { key: 'name', label: 'Name', render: (r) => <strong>{r.name}</strong> },
            { key: 'tagline', label: 'Tagline' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }
          ]}
          rowActions={(r) => (
            <span style={{ display: 'inline-flex', gap: 6 }}>
              <Button variant="ghost" icon={Pencil} onClick={() => edit(r)}>Edit</Button>
              <Button variant="ghost" title={r.status === 'draft' ? 'Publish' : 'Hide'} onClick={() => toggle(r)}>{r.status === 'draft' ? <Eye size={16} /> : <EyeOff size={16} />}</Button>
              <Button variant="ghost" title="Delete" onClick={() => setToDelete(r)}><Trash2 size={16} color="#f87171" /></Button>
            </span>
          )}
          empty={<EmptyState icon={Code2} title="No software added yet" text="The built-in products stay on the page. Click Add software to publish a new one." action={<Button icon={Plus} onClick={() => setForm({ ...EMPTY })}>Add software</Button>} />}
        />
      )}

      <SlidePanel open={Boolean(form)} title={form?.id ? 'Edit software' : 'Add software'} onClose={() => setForm(null)}
        footer={<><Button variant="ghost" onClick={() => setForm(null)}>Cancel</Button><Button variant="success" disabled={saving} onClick={submit}>{saving ? 'Saving…' : 'Save'}</Button></>}>
        {form && (
          <>
            <Field label="Product name *"><input style={inputStyle} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Perfect Inspect" /></Field>
            <Field label="Short tagline"><input style={inputStyle} value={form.tagline} onChange={(e) => set('tagline', e.target.value)} placeholder="Quality checks made simple" /></Field>
            <Field label="Description"><textarea rows={5} style={{ ...inputStyle, resize: 'vertical' }} value={form.description} onChange={(e) => set('description', e.target.value)} /></Field>
            <Field label="Key features" hint="One feature per line, up to 8"><textarea rows={4} style={{ ...inputStyle, resize: 'vertical' }} value={form.features} onChange={(e) => set('features', e.target.value)} /></Field>
            <ImagePicker label="Product image" value={form.imageUrl} onChange={(v) => set('imageUrl', v)} />
            <Field label="Portal / free trial link" hint="Optional. Shows a Free Trial button."><input style={inputStyle} value={form.portalUrl} onChange={(e) => set('portalUrl', e.target.value)} placeholder="https://…" /></Field>
            <Field label="Accent colour"><input type="color" style={{ ...inputStyle, padding: 3, maxWidth: 120 }} value={form.accentColor} onChange={(e) => set('accentColor', e.target.value)} /></Field>
            <Field label="Visibility">
              <select style={inputStyle} value={form.status} onChange={(e) => set('status', e.target.value)}>
                <option value="published">Published (visible on website)</option>
                <option value="draft">Draft (hidden)</option>
              </select>
            </Field>
          </>
        )}
      </SlidePanel>

      <ConfirmDialog open={Boolean(toDelete)} title={`Delete "${toDelete?.name}"?`} text="It will be removed from the website. This cannot be undone." onConfirm={remove} onCancel={() => setToDelete(null)} />
    </>
  );
};
