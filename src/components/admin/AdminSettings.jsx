import React, { useState, useEffect } from 'react';
import { Save, RotateCcw, ShieldCheck, KeyRound } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useContent } from '../editor/ContentContext';
import { PageHeader, Card, Button, Field, inputStyle, T } from './ui/AdminUI';

const FIELDS = [
  { key: 'settings.phone', label: 'Chennai / Sales phone', fallback: '+91 73056 35993', test: (v) => /^[0-9+()\-\s/]{5,40}$/.test(v), err: 'Use digits, spaces, + or - only.' },
  { key: 'settings.softwarePhone', label: 'Software phone', fallback: '+91 79047 48478', test: (v) => /^[0-9+()\-\s/]{5,40}$/.test(v), err: 'Use digits, spaces, + or - only.' },
  { key: 'settings.email', label: 'Main contact email', fallback: 'info@atplgroup.com', test: (v) => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v), err: 'Enter a valid email address.' }
];

export const AdminSettings = () => {
  const { authSession, addToast, logoutAdmin } = useApp();
  const [pw, setPw] = useState({ current: '', next: '', again: '' });
  const [pwSaving, setPwSaving] = useState(false);
  const { content } = useContent();
  const token = authSession?.token || '';
  const [vals, setVals] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { setVals(Object.fromEntries(FIELDS.map((f) => [f.key, content[f.key] || f.fallback]))); }, [content]);

  const save = async () => {
    for (const f of FIELDS) if (!f.test(String(vals[f.key] || '').trim())) return addToast(`Check "${f.label}"`, f.err, 'error');
    setSaving(true);
    try {
      const changes = Object.fromEntries(FIELDS.map((f) => [f.key, String(vals[f.key]).trim()]));
      const res = await fetch('/api/admin/site-content', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ changes }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok || !d.success) throw new Error(d.error || 'Save failed');
      addToast('Saved', 'Footer and Contact page now show the new details. Refresh the website to see them.', 'success');
      try { localStorage.setItem('atpl_site_content', JSON.stringify({ ...content, ...changes })); } catch {}
    } catch (e) { addToast('Not saved', e.message, 'error'); } finally { setSaving(false); }
  };

  const changePassword = async () => {
    if (pw.next.length < 10) return addToast('Password too short', 'Use at least 10 characters.', 'error');
    if (pw.next !== pw.again) return addToast('Passwords do not match', 'Type the new password twice the same way.', 'error');
    setPwSaving(true);
    try {
      const res = await fetch('/api/admin/change-password', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ currentPassword: pw.current, newPassword: pw.next }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok || !d.success) throw new Error(d.error || 'Could not change the password.');
      addToast('Password changed', 'Please log in again with your new password.', 'success');
      setTimeout(() => logoutAdmin(), 1200);
    } catch (e) { addToast('Not changed', e.message, 'error'); } finally { setPwSaving(false); }
  };

  return (
    <>
      <PageHeader title="Settings" subtitle="Contact details shown across the website." />
      <Card style={{ maxWidth: 640 }}>
        {FIELDS.map((f) => (
          <Field key={f.key} label={f.label}>
            <input style={inputStyle} value={vals[f.key] ?? ''} onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.value }))} />
          </Field>
        ))}
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <Button variant="success" icon={Save} disabled={saving} onClick={save}>{saving ? 'Saving…' : 'Save'}</Button>
          <Button variant="ghost" icon={RotateCcw} onClick={() => setVals(Object.fromEntries(FIELDS.map((f) => [f.key, f.fallback])))}>Use original values</Button>
        </div>
      </Card>
      <Card style={{ maxWidth: 640, marginTop: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: T.text, fontWeight: 800, fontSize: '1.05rem', marginBottom: '1rem' }}><KeyRound size={18} /> Change admin password</div>
        <Field label="Current password"><input type="password" autoComplete="current-password" style={inputStyle} value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} /></Field>
        <Field label="New password" hint="At least 10 characters. Everyone is logged out after the change."><input type="password" autoComplete="new-password" style={inputStyle} value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} /></Field>
        <Field label="New password again"><input type="password" autoComplete="new-password" style={inputStyle} value={pw.again} onChange={(e) => setPw({ ...pw, again: e.target.value })} /></Field>
        <Button icon={ShieldCheck} disabled={pwSaving || !pw.current || !pw.next} onClick={changePassword}>{pwSaving ? 'Changing…' : 'Change password'}</Button>
      </Card>
    </>
  );
};
