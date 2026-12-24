import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { toast } from 'sonner';
import { useApp } from '../../context/AppContext';

const CACHE_KEY = 'atpl_site_content';
const ContentCtx = createContext(null);

export const useContent = () => {
  const ctx = useContext(ContentCtx);
  // Safe fallback so components still render if used outside the provider
  return ctx || { content: {}, drafts: {}, editMode: false, resetKey: 0, setDraft() {}, uploadImage: async () => null };
};

/** Site setting saved from Admin → Settings, with the original value as fallback. */
export const useSetting = (key, fallback) => {
  const { content } = useContent();
  return content[key] || fallback;
};

export function ContentProvider({ children }) {
  const { authSession } = useApp();
  const token = authSession?.token || '';
  const isAdmin = Boolean(token);

  const [content, setContent] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY)) || {}; } catch { return {}; }
  });
  const [drafts, setDrafts] = useState({});
  const [editMode, setEditModeState] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [saving, setSaving] = useState(false);

  // Load the saved content only when a backend API is enabled/local (avoids 404 console errors on static hosts)
  useEffect(() => {
    const hasApi =
      typeof window !== 'undefined' &&
      (import.meta.env.VITE_ENABLE_CMS_API === 'true' ||
        /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname) ||
        isAdmin);
    if (!hasApi) return undefined;
    let active = true;
    fetch('/api/site-content')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!active || !d?.content) return;
        setContent(d.content);
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(d.content)); } catch {}
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  // Logging out always leaves edit mode
  useEffect(() => { if (!isAdmin) { setEditModeState(false); setDrafts({}); } }, [isAdmin]);

  const dirtyCount = Object.keys(drafts).length;
  useEffect(() => {
    if (!dirtyCount) return;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirtyCount]);

  // original = what is shown now without the draft; if the new value equals it, drop the draft
  const setDraft = useCallback((key, value, current) => {
    setDrafts((d) => {
      const next = { ...d };
      if (value === current) delete next[key]; else next[key] = value;
      return next;
    });
  }, []);

  const authHeaders = { Authorization: `Bearer ${token}` };

  const saveAll = useCallback(async () => {
    const entries = Object.entries(drafts);
    if (!entries.length) return;
    setSaving(true);
    try {
      const toSave = Object.fromEntries(entries.filter(([, v]) => v !== ''));
      const toReset = entries.filter(([, v]) => v === '').map(([k]) => k);
      if (Object.keys(toSave).length) {
        const res = await fetch('/api/admin/site-content', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...authHeaders },
          body: JSON.stringify({ changes: toSave })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) throw new Error(data.error || 'Save failed');
      }
      for (const k of toReset) {
        await fetch(`/api/admin/site-content/${encodeURIComponent(k)}`, { method: 'DELETE', headers: authHeaders });
      }
      setContent((c) => {
        const next = { ...c, ...toSave };
        toReset.forEach((k) => delete next[k]);
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(next)); } catch {}
        return next;
      });
      setDrafts({});
      setResetKey((n) => n + 1);
      toast.success('Changes saved. Your website is updated.');
    } catch (e) {
      toast.error(e.message || 'Could not save. Please try again.');
    } finally {
      setSaving(false);
    }
  }, [drafts, token]);

  const discard = useCallback(() => { setDrafts({}); setResetKey((n) => n + 1); }, []);

  const setEditMode = useCallback((on) => {
    if (!on && Object.keys(drafts).length && !window.confirm('You have unsaved changes. Leave edit mode and discard them?')) return;
    if (!on) { setDrafts({}); setResetKey((n) => n + 1); }
    setEditModeState(on);
  }, [drafts]);

  const uploadImage = useCallback(async (file) => {
    try {
      const res = await fetch(`/api/admin/upload?name=${encodeURIComponent(file.name)}`, {
        method: 'POST', headers: authHeaders, body: file
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || 'Upload failed');
      return data.url;
    } catch (e) {
      toast.error(e.message || 'Image upload failed.');
      return null;
    }
  }, [token]);

  const value = useMemo(() => ({
    content, drafts, editMode: isAdmin && editMode, isAdmin, resetKey, dirtyCount, saving,
    setDraft, saveAll, discard, setEditMode, uploadImage
  }), [content, drafts, editMode, isAdmin, resetKey, dirtyCount, saving, setDraft, saveAll, discard, setEditMode, uploadImage]);

  return <ContentCtx.Provider value={value}>{children}</ContentCtx.Provider>;
}
