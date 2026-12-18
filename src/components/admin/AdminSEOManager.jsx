import React, { useState, useMemo } from 'react';
import { Pencil, Settings2, Search, X, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INITIAL_SEO_DATA } from '../../data/initialSEOData';
import { PageHeader, Button, Card, DataTable, SlidePanel, Field, inputStyle, T } from './ui/AdminUI';

const TITLE_MAX = 60, DESC_MIN = 70, DESC_MAX = 160;

const health = (p) => {
  const t = (p.title || '').length, d = (p.description || '').length, k = (p.keywords || []).length;
  const issues = [];
  if (!t) issues.push('No title'); else if (t > TITLE_MAX + 10) issues.push('Title too long');
  if (!d) issues.push('No description'); else if (d < DESC_MIN) issues.push('Description short'); else if (d > DESC_MAX + 20) issues.push('Description too long');
  if (!k) issues.push('No keywords');
  return issues;
};

const Counter = ({ n, min = 0, max }) => {
  const ok = n >= min && n <= max;
  return <span style={{ color: n === 0 ? T.muted : ok ? '#4ade80' : T.amber, fontSize: '0.75rem', fontWeight: 700 }}>{n} / {max}</span>;
};

const KeywordInput = ({ value, onChange }) => {
  const [text, setText] = useState('');
  const add = (raw) => {
    const items = raw.split(',').map((s) => s.trim()).filter(Boolean);
    if (!items.length) return;
    const next = [...value];
    items.forEach((k) => { if (!next.some((x) => x.toLowerCase() === k.toLowerCase())) next.push(k); });
    onChange(next); setText('');
  };
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: value.length ? 8 : 0 }}>
        {value.map((k) => (
          <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(0,113,186,0.18)', color: '#7dd3fc', borderRadius: 999, padding: '0.25rem 0.4rem 0.25rem 0.75rem', fontSize: '0.82rem', fontWeight: 600 }}>
            {k}<button type="button" aria-label={`Remove ${k}`} onClick={() => onChange(value.filter((x) => x !== k))} style={{ background: 'none', border: 0, color: 'inherit', cursor: 'pointer', display: 'grid' }}><X size={14} /></button>
          </span>
        ))}
      </div>
      <input style={inputStyle} value={text} placeholder="Type a keyword and press Enter" onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(text); } }} onBlur={() => add(text)} />
    </div>
  );
};

const GooglePreview = ({ title, description, url }) => (
  <Card style={{ background: '#fff', border: '1px solid #dadce0', marginBottom: '1.25rem' }}>
    <div style={{ fontSize: '0.75rem', color: '#5f6368', marginBottom: 2, wordBreak: 'break-all' }}>{url || 'atplgroup.com'}</div>
    <div style={{ fontSize: '1.15rem', color: '#1a0dab', lineHeight: 1.3, marginBottom: 3 }}>{title || 'Page title appears here'}</div>
    <div style={{ fontSize: '0.88rem', color: '#4d5156', lineHeight: 1.5 }}>{description || 'The description shown under the title in Google appears here.'}</div>
  </Card>
);

export const AdminSEOManager = () => {
  const { seoData, updatePageSEO, updateGlobalSEO, saveSEOToServer, addToast } = useApp();
  const [editId, setEditId] = useState(null);
  const [draft, setDraft] = useState(null);
  const [showGlobal, setShowGlobal] = useState(false);
  const [gDraft, setGDraft] = useState(null);
  const [saving, setSaving] = useState(false);

  const rows = useMemo(() => Object.values(seoData.pages || {}).map((p) => ({ ...p, issues: health(p) })), [seoData]);

  const open = (r) => { setEditId(r.id); setDraft({ ...r, keywords: [...(r.keywords || [])] }); };
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }));

  const persist = async (next) => {
    setSaving(true);
    const ok = await saveSEOToServer(next);
    setSaving(false);
    if (ok) addToast('Saved', 'SEO changes are live for all visitors.', 'success');
    else addToast('Not saved to the server', 'Saved in this browser only. Check that the backend is running and you are logged in.', 'error');
    return ok;
  };

  const savePage = async () => {
    const { issues, ...fields } = draft; // eslint-disable-line
    updatePageSEO(editId, fields);
    await persist({ ...seoData, pages: { ...seoData.pages, [editId]: { ...seoData.pages[editId], ...fields } } });
    setEditId(null); setDraft(null);
  };
  const resetPage = () => {
    const orig = INITIAL_SEO_DATA.pages[editId];
    if (orig) setDraft({ ...orig, keywords: [...(orig.keywords || [])] });
  };
  const saveGlobal = async () => {
    updateGlobalSEO(gDraft);
    await persist({ ...seoData, global: { ...seoData.global, ...gDraft } });
    setShowGlobal(false);
  };

  return (
    <>
      <PageHeader title="SEO & Keywords" subtitle="What Google shows for each page. Fix anything marked 'Needs attention'."
        actions={<Button variant="ghost" icon={Settings2} onClick={() => { setGDraft({ ...seoData.global, defaultKeywords: [...(seoData.global.defaultKeywords || [])] }); setShowGlobal(true); }}>Site-wide settings</Button>} />

      <DataTable
        rows={rows} searchKeys={['name', 'title', 'route']}
        columns={[
          { key: 'name', label: 'Page', render: (r) => <div><strong>{r.name}</strong><div style={{ color: T.muted, fontSize: '0.78rem' }}>{r.route}</div></div> },
          { key: 'title', label: 'Title', render: (r) => <span style={{ color: T.muted }}>{(r.title || '').slice(0, 70)}{(r.title || '').length > 70 ? '…' : ''}</span> },
          { key: 'k', label: 'Keywords', render: (r) => (r.keywords || []).length },
          { key: 'h', label: 'Status', render: (r) => r.issues.length === 0
            ? <span style={{ color: '#4ade80', fontWeight: 700, fontSize: '0.85rem' }}>✓ Good</span>
            : <span title={r.issues.join(', ')} style={{ color: T.amber, fontWeight: 700, fontSize: '0.85rem' }}>Needs attention ({r.issues.length})</span> }
        ]}
        rowActions={(r) => <Button variant="ghost" icon={Pencil} onClick={() => open(r)}>Edit</Button>}
      />

      <SlidePanel open={Boolean(draft)} title={draft ? `SEO: ${draft.name}` : ''} onClose={() => setEditId(null) || setDraft(null)}
        footer={<><Button variant="ghost" icon={RotateCcw} onClick={resetPage} disabled={!INITIAL_SEO_DATA.pages[editId]}>Reset to original</Button><Button variant="success" disabled={saving} onClick={savePage}>{saving ? 'Saving…' : 'Save'}</Button></>}>
        {draft && (
          <>
            <GooglePreview title={draft.title} description={draft.description} url={`${seoData.global.baseUrl || 'https://atplgroup.com'}${draft.route === '/' ? '' : draft.route}`} />
            <Field label={<span style={{ display: 'flex', justifyContent: 'space-between' }}>Page title <Counter n={(draft.title || '').length} max={TITLE_MAX} /></span>} hint="Best under 60 characters. Put the main keyword first.">
              <input style={inputStyle} value={draft.title || ''} onChange={(e) => set('title', e.target.value)} />
            </Field>
            <Field label={<span style={{ display: 'flex', justifyContent: 'space-between' }}>Description <Counter n={(draft.description || '').length} min={DESC_MIN} max={DESC_MAX} /></span>} hint="70 to 160 characters. Say what the page offers.">
              <textarea rows={4} style={{ ...inputStyle, resize: 'vertical' }} value={draft.description || ''} onChange={(e) => set('description', e.target.value)} />
            </Field>
            <Field label="Keywords"><KeywordInput value={draft.keywords || []} onChange={(v) => set('keywords', v)} /></Field>

            <details style={{ marginTop: '1.25rem' }}>
              <summary style={{ cursor: 'pointer', color: T.cyan, fontWeight: 700, marginBottom: '0.9rem' }}>Advanced (social sharing and indexing)</summary>
              <Field label="Search engines may index this page?">
                <select style={inputStyle} value={draft.robots || 'index, follow'} onChange={(e) => set('robots', e.target.value)}>
                  <option value="index, follow">Yes, show in Google</option>
                  <option value="noindex, follow">No, hide from Google</option>
                </select>
              </Field>
              <Field label="Canonical link" hint="The main address of this page. Leave as is unless you know you need to change it."><input style={inputStyle} value={draft.canonical || ''} onChange={(e) => set('canonical', e.target.value)} /></Field>
              <Field label="Title when shared on social media"><input style={inputStyle} value={draft.ogTitle || ''} onChange={(e) => set('ogTitle', e.target.value)} /></Field>
              <Field label="Description when shared"><textarea rows={3} style={{ ...inputStyle, resize: 'vertical' }} value={draft.ogDescription || ''} onChange={(e) => set('ogDescription', e.target.value)} /></Field>
              <Field label="Share image link" hint="A full https:// link to a 1200×630 image."><input style={inputStyle} value={draft.ogImage || ''} onChange={(e) => set('ogImage', e.target.value)} /></Field>
            </details>
          </>
        )}
      </SlidePanel>

      <SlidePanel open={showGlobal} title="Site-wide SEO settings" onClose={() => setShowGlobal(false)}
        footer={<><Button variant="ghost" onClick={() => setShowGlobal(false)}>Cancel</Button><Button variant="success" disabled={saving} onClick={saveGlobal}>{saving ? 'Saving…' : 'Save'}</Button></>}>
        {gDraft && (
          <>
            <Field label="Company name"><input style={inputStyle} value={gDraft.siteName || ''} onChange={(e) => setGDraft({ ...gDraft, siteName: e.target.value })} /></Field>
            <Field label="Website address" hint="Used to build page links, e.g. https://atplgroup.com"><input style={inputStyle} value={gDraft.baseUrl || ''} onChange={(e) => setGDraft({ ...gDraft, baseUrl: e.target.value })} /></Field>
            <Field label="Keywords for the whole site"><KeywordInput value={gDraft.defaultKeywords || []} onChange={(v) => setGDraft({ ...gDraft, defaultKeywords: v })} /></Field>
            <Field label="Default share image link"><input style={inputStyle} value={gDraft.defaultOgImage || ''} onChange={(e) => setGDraft({ ...gDraft, defaultOgImage: e.target.value })} /></Field>
            <Field label="Google Search Console code" hint="Paste the verification code from Google."><input style={inputStyle} value={gDraft.googleVerificationCode || ''} onChange={(e) => setGDraft({ ...gDraft, googleVerificationCode: e.target.value })} /></Field>
            <Field label="Twitter / X handle"><input style={inputStyle} value={gDraft.twitterHandle || ''} onChange={(e) => setGDraft({ ...gDraft, twitterHandle: e.target.value })} /></Field>
          </>
        )}
      </SlidePanel>
    </>
  );
};
