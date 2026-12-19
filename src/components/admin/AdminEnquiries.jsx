import React, { useEffect, useState, useCallback } from 'react';
import { Download, Mail, Phone, Trash2, Inbox } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageHeader, Button, DataTable, SlidePanel, ConfirmDialog, EmptyState, Field, inputStyle, T } from './ui/AdminUI';

const TABS = [
  { id: 'leads', label: 'Leads & demo requests' },
  { id: 'inquiries', label: 'Contact messages' },
  { id: 'newsletter', label: 'Newsletter' }
];
const STATUSES = ['New', 'Contacted', 'Qualified', 'Closed'];
const dt = (d) => { try { return new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch { return ''; } };

const call = async (url, opts, token) => {
  let res;
  try { res = await fetch(url, { ...opts, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` } }); }
  catch { throw new Error('Cannot reach the server.'); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
};

// CSV opens directly in Excel. The BOM keeps non-English letters correct.
// A leading = + - @ is prefixed so a form entry cannot run as a spreadsheet formula.
const csvCell = (v) => {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};
const downloadCsv = (rows, cols, name) => {
  const text = [cols.map((c) => csvCell(c.label)).join(','), ...rows.map((r) => cols.map((c) => csvCell(c.get ? c.get(r) : r[c.key])).join(','))].join('\r\n');
  const url = URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${name}-${new Date().toISOString().slice(0, 10)}.csv` });
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
};

const COLS = {
  leads: [
    { key: 'createdAt', label: 'Date', get: (r) => dt(r.createdAt) }, { key: 'name', label: 'Name' }, { key: 'company', label: 'Company' },
    { key: 'email', label: 'Email' }, { key: 'phone', label: 'Phone' }, { key: 'solution', label: 'Interested in' },
    { key: 'industry', label: 'Industry' }, { key: 'notes', label: 'Notes' }, { key: 'status', label: 'Status' }, { key: 'source', label: 'Source' }
  ],
  inquiries: [
    { key: 'createdAt', label: 'Date', get: (r) => dt(r.createdAt) }, { key: 'name', label: 'Name' }, { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' }, { key: 'subject', label: 'Subject' }, { key: 'message', label: 'Message' }
  ],
  newsletter: [{ key: 'createdAt', label: 'Date', get: (r) => dt(r.createdAt) }, { key: 'email', label: 'Email' }]
};

const StatusPill = ({ s }) => {
  const c = { New: ['rgba(56,189,248,0.16)', '#7dd3fc'], Contacted: ['rgba(245,158,11,0.16)', '#fbbf24'], Qualified: ['rgba(167,139,250,0.16)', '#c4b5fd'], Closed: ['rgba(34,197,94,0.14)', '#4ade80'] }[s] || ['rgba(148,163,184,0.15)', T.muted];
  return <span style={{ background: c[0], color: c[1], padding: '0.2rem 0.65rem', borderRadius: 999, fontSize: '0.75rem', fontWeight: 700 }}>{s}</span>;
};

export const AdminEnquiries = () => {
  const { authSession, addToast } = useApp();
  const token = authSession?.token || '';
  const [tab, setTab] = useState('leads');
  const [rows, setRows] = useState([]);
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(null);
  const [toDelete, setToDelete] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [r, s] = await Promise.all([call(`/api/admin/enquiries?type=${tab}`, {}, token), call('/api/admin/enquiries/summary', {}, token)]);
      setRows(r.rows); setCounts({ leads: s.leads.total, inquiries: s.inquiries, newsletter: s.newsletter });
    } catch (e) { addToast('Could not load enquiries', e.message, 'error'); } finally { setLoading(false); }
  }, [tab, token]); // eslint-disable-line
  useEffect(() => { load(); }, [load]);

  const setStatus = async (lead, status) => {
    try { await call(`/api/admin/leads/${lead.id}`, { method: 'PATCH', body: JSON.stringify({ status }) }, token); setOpen({ ...lead, status }); load(); }
    catch (e) { addToast('Update failed', e.message, 'error'); }
  };
  const remove = async () => {
    try { await call(`/api/admin/enquiries/${tab}/${toDelete.id}`, { method: 'DELETE' }, token); addToast('Deleted', '', 'success'); setToDelete(null); setOpen(null); load(); }
    catch (e) { addToast('Delete failed', e.message, 'error'); }
  };

  const columns = tab === 'leads' ? [
    { key: 'createdAt', label: 'Date', render: (r) => <span style={{ color: T.muted }}>{dt(r.createdAt)}</span> },
    { key: 'name', label: 'Name', render: (r) => <strong>{r.name}</strong> }, { key: 'company', label: 'Company' }, { key: 'solution', label: 'Interested in' },
    { key: 'status', label: 'Status', render: (r) => <StatusPill s={r.status} /> }
  ] : tab === 'inquiries' ? [
    { key: 'createdAt', label: 'Date', render: (r) => <span style={{ color: T.muted }}>{dt(r.createdAt)}</span> },
    { key: 'name', label: 'Name', render: (r) => <strong>{r.name}</strong> }, { key: 'subject', label: 'Subject' }, { key: 'email', label: 'Email' }
  ] : [
    { key: 'createdAt', label: 'Date', render: (r) => <span style={{ color: T.muted }}>{dt(r.createdAt)}</span> }, { key: 'email', label: 'Email' }
  ];

  return (
    <>
      <PageHeader title="Enquiries" subtitle="Everyone who contacted you through the website."
        actions={<Button variant="ghost" icon={Download} disabled={!rows.length} onClick={() => downloadCsv(rows, COLS[tab], tab)}>Download for Excel</Button>} />

      <div role="tablist" style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
            style={{ border: 0, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 700, fontSize: '0.9rem', padding: '0.6rem 1rem', borderRadius: 10, minHeight: 42,
              background: tab === t.id ? T.blue : 'rgba(148,163,184,0.12)', color: tab === t.id ? '#fff' : T.text }}>
            {t.label}{counts[t.id] !== undefined && <span style={{ marginLeft: 8, opacity: 0.8 }}>{counts[t.id]}</span>}
          </button>
        ))}
      </div>

      {loading ? <div style={{ color: T.muted }}>Loading…</div> : (
        <DataTable rows={rows} columns={columns} searchKeys={['name', 'email', 'company', 'subject', 'solution']}
          rowActions={tab === 'newsletter' ? (r) => <Button variant="ghost" title="Delete" onClick={() => setToDelete(r)}><Trash2 size={16} color="#f87171" /></Button> : (r) => <Button variant="ghost" onClick={() => setOpen(r)}>View</Button>}
          empty={<EmptyState icon={Inbox} title="Nothing here yet" text="New messages from your website forms will appear here." />} />
      )}

      <SlidePanel open={Boolean(open)} title={open?.name || 'Enquiry'} onClose={() => setOpen(null)}
        footer={<Button variant="ghost" icon={Trash2} onClick={() => setToDelete(open)}>Delete</Button>}>
        {open && (
          <>
            <div style={{ color: T.muted, fontSize: '0.85rem', marginBottom: '1rem' }}>{dt(open.createdAt)}{open.source ? ` · ${open.source}` : ''}</div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
              {open.email && <a href={`mailto:${open.email}`} style={{ textDecoration: 'none' }}><Button type="button" icon={Mail}>Reply by email</Button></a>}
              {open.phone && <a href={`tel:${String(open.phone).replace(/[^0-9+]/g, '')}`} style={{ textDecoration: 'none' }}><Button type="button" variant="ghost" icon={Phone}>{open.phone}</Button></a>}
            </div>
            {tab === 'leads' && (
              <Field label="Follow-up status">
                <select style={inputStyle} value={open.status} onChange={(e) => setStatus(open, e.target.value)}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
              </Field>
            )}
            {COLS[tab].filter((c) => !['createdAt', 'status', 'source', 'name'].includes(c.key) && open[c.key]).map((c) => (
              <Field key={c.key} label={c.label}><div style={{ color: T.text, whiteSpace: 'pre-wrap', lineHeight: 1.55 }}>{open[c.key]}</div></Field>
            ))}
          </>
        )}
      </SlidePanel>

      <ConfirmDialog open={Boolean(toDelete)} title="Delete this entry?" text="This cannot be undone. Download a copy first if you may need it." onConfirm={remove} onCancel={() => setToDelete(null)} />
    </>
  );
};
