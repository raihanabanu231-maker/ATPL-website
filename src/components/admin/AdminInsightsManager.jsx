import React, { useEffect, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Plus, Pencil, Trash2, Eye, EyeOff, FileText, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INSIGHTS_CATEGORIES } from '../../data/seedInsightsPosts';
import { PageHeader, Button, DataTable, StatusBadge, SlidePanel, ConfirmDialog, EmptyState, Field, inputStyle, T } from './ui/AdminUI';
import { ImagePicker } from './ui/ImagePicker';

const EMPTY = {
  title: '', category: 'Supply Chain & WMS', excerpt: '', content: '', coverImage: '', tags: '', readingTime: '5 min read',
  authorName: 'ATPL Engineering', authorRole: 'Staff Contributor', status: 'draft', seoTitle: '', seoDescription: ''
};
const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
const dateOf = (d) => { try { return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); } catch { return ''; } };

// Real errors instead of silently saving to this browser only
const call = async (url, opts, token) => {
  let res;
  try { res = await fetch(url, { ...opts, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` } }); }
  catch { throw new Error('Cannot reach the server. Make sure the backend is running.'); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
};

export const AdminInsightsManager = () => {
  const { authSession, addToast } = useApp();
  const token = authSession?.token || '';
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/insights?status=all&limit=50');
      const d = await r.json();
      setPosts(Array.isArray(d.posts) ? d.posts : []);
    } catch { addToast('Could not load articles', 'Check that the backend is running.', 'error'); }
    finally { setLoading(false); }
  }, []); // eslint-disable-line
  useEffect(() => { load(); }, [load]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const edit = (p) => setForm({
    ...EMPTY, ...p, tags: (p.tags || []).join(', '), authorName: p.author?.name || EMPTY.authorName, authorRole: p.author?.role || EMPTY.authorRole,
    seoTitle: p.seoTitle || '', seoDescription: p.seoDescription || ''
  });

  const payload = (f) => ({
    title: f.title.trim(), slug: f.slug || slugify(f.title), category: f.category, excerpt: f.excerpt.trim(), content: f.content,
    coverImage: f.coverImage || undefined, tags: f.tags.split(',').map((t) => t.trim()).filter(Boolean), readingTime: f.readingTime.trim() || '5 min read',
    author: { name: f.authorName.trim() || 'ATPL Engineering', role: f.authorRole.trim(), avatar: f.author?.avatar || '' },
    status: f.status, seoTitle: f.seoTitle.trim() || f.title.trim(), seoDescription: f.seoDescription.trim() || f.excerpt.trim()
  });

  const submit = async () => {
    if (!form.title.trim()) return addToast('Title needed', 'Please enter the article title.', 'error');
    if (!form.content.trim()) return addToast('Content needed', 'Please write the article text.', 'error');
    setSaving(true);
    try {
      if (form.id) await call(`/api/insights/${encodeURIComponent(form.id)}`, { method: 'PUT', body: JSON.stringify(payload(form)) }, token);
      else await call('/api/insights', { method: 'POST', body: JSON.stringify(payload(form)) }, token);
      if (!form.id || form.status === 'published') {
        try {
          confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
        } catch {}
      }
      addToast(
        form.id ? 'Article updated' : 'New blog post published!',
        form.status === 'published' ? 'It is live on the Blog page.' : 'Saved as a draft.',
        'success'
      );
      setForm(null); load();
    } catch (x) { addToast('Save failed', x.message, 'error'); } finally { setSaving(false); }
  };
  const toggle = async (p) => {
    try { await call(`/api/insights/${encodeURIComponent(p.id)}`, { method: 'PUT', body: JSON.stringify({ status: p.status === 'published' ? 'draft' : 'published' }) }, token); load(); }
    catch (x) { addToast('Update failed', x.message, 'error'); }
  };
  const remove = async () => {
    try { await call(`/api/insights/${encodeURIComponent(toDelete.id)}`, { method: 'DELETE' }, token); addToast('Deleted', 'The article was removed.', 'success'); setToDelete(null); load(); }
    catch (x) { addToast('Delete failed', x.message, 'error'); }
  };

  return (
    <>
      <PageHeader title="Articles" subtitle="News and insights shown on the Insights page."
        actions={<Button icon={Plus} onClick={() => setForm({ ...EMPTY })}>Write article</Button>} />

      {loading ? <div style={{ color: T.muted }}>Loading…</div> : (
        <DataTable
          rows={posts} searchKeys={['title', 'category']}
          columns={[
            { key: 'title', label: 'Title', render: (r) => <strong>{r.title}</strong> },
            { key: 'category', label: 'Category' },
            { key: 'publishedAt', label: 'Date', render: (r) => dateOf(r.publishedAt) },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }
          ]}
          rowActions={(r) => (
            <span style={{ display: 'inline-flex', gap: 6 }}>
              <Button variant="ghost" icon={Pencil} onClick={() => edit(r)}>Edit</Button>
              <Button variant="ghost" title={r.status === 'published' ? 'Hide' : 'Publish'} onClick={() => toggle(r)}>{r.status === 'published' ? <EyeOff size={16} /> : <Eye size={16} />}</Button>
              <Button variant="ghost" title="Delete" onClick={() => setToDelete(r)}><Trash2 size={16} color="#f87171" /></Button>
            </span>
          )}
          empty={<EmptyState icon={FileText} title="No articles yet" text="Write your first article to share news and ideas." action={<Button icon={Plus} onClick={() => setForm({ ...EMPTY })}>Write article</Button>} />}
        />
      )}

      <SlidePanel open={Boolean(form)} title={form?.id ? 'Edit article' : 'Write article'} onClose={() => setForm(null)}
        footer={<><Button variant="ghost" onClick={() => setForm(null)}>Cancel</Button><Button variant="success" disabled={saving} onClick={submit}>{saving ? 'Saving…' : form?.status === 'published' ? 'Save & publish' : 'Save draft'}</Button></>}>
        {form && (
          <>
            <Field label="Title *"><input style={inputStyle} value={form.title} onChange={(e) => set('title', e.target.value)} /></Field>
            <Field label="Category"><select style={inputStyle} value={form.category} onChange={(e) => set('category', e.target.value)}>{Array.from(new Set(['Company News', 'New Products', 'Events', 'Tips & Guides', ...INSIGHTS_CATEGORIES.filter((c) => c !== 'All')])).map((c) => <option key={c} value={c}>{c}</option>)}</select></Field>
            <Field label="Short summary" hint="Shown in the article list and search results."><textarea rows={3} style={{ ...inputStyle, resize: 'vertical' }} value={form.excerpt} onChange={(e) => set('excerpt', e.target.value)} /></Field>
            <ImagePicker label="Cover image" value={form.coverImage} onChange={(v) => set('coverImage', v)} />
            <Field label="Article text *" hint="HTML is supported, for example <h2>Heading</h2> and <p>Paragraph</p>.">
              <textarea rows={14} style={{ ...inputStyle, resize: 'vertical', fontFamily: 'var(--font-mono, monospace)', fontSize: '0.88rem' }} value={form.content} onChange={(e) => set('content', e.target.value)} />
            </Field>
            <Field label="Tags" hint="Separate with commas"><input style={inputStyle} value={form.tags} onChange={(e) => set('tags', e.target.value)} placeholder="RFID, WMS, Automation" /></Field>
            <Field label="Reading time"><input style={inputStyle} value={form.readingTime} onChange={(e) => set('readingTime', e.target.value)} /></Field>
            <Field label="Author name"><input style={inputStyle} value={form.authorName} onChange={(e) => set('authorName', e.target.value)} /></Field>
            <Field label="Author role"><input style={inputStyle} value={form.authorRole} onChange={(e) => set('authorRole', e.target.value)} /></Field>
            <Field label="Visibility">
              <select style={inputStyle} value={form.status} onChange={(e) => set('status', e.target.value)}>
                <option value="draft">Draft (hidden)</option>
                <option value="published">Published (visible on website)</option>
              </select>
            </Field>
            <details style={{ marginTop: '1rem' }}>
              <summary style={{ cursor: 'pointer', color: T.cyan, fontWeight: 700, marginBottom: '0.9rem' }}>Google search settings (optional)</summary>
              <Field label="Search title" hint="Leave empty to use the article title."><input style={inputStyle} value={form.seoTitle} onChange={(e) => set('seoTitle', e.target.value)} /></Field>
              <Field label="Search description" hint="Leave empty to use the summary."><textarea rows={3} style={{ ...inputStyle, resize: 'vertical' }} value={form.seoDescription} onChange={(e) => set('seoDescription', e.target.value)} /></Field>
            </details>
          </>
        )}
      </SlidePanel>

      <ConfirmDialog open={Boolean(toDelete)} title={`Delete "${toDelete?.title}"?`} text="The article will be removed from the website. This cannot be undone." onConfirm={remove} onCancel={() => setToDelete(null)} />
    </>
  );
};
