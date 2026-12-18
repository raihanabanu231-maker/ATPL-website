import React, { useEffect, useState, useCallback } from 'react';
import { Upload, Trash2, Copy, Image as ImageIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { uploadMedia } from '../../services/hardwareService';
import { listMedia, deleteMedia } from '../../services/mediaService';
import { PageHeader, Card, EmptyState, ConfirmDialog, T } from './ui/AdminUI';

const fmt = (b) => (b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

export const AdminMediaLibrary = () => {
  const { authSession, addToast } = useApp();
  const token = authSession?.token || '';
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pct, setPct] = useState(null);
  const [toDelete, setToDelete] = useState(null);

  const load = useCallback(async () => {
    try { setFiles(await listMedia(token)); } catch (e) { addToast('Could not load media', e.message, 'error'); } finally { setLoading(false); }
  }, [token]); // eslint-disable-line
  useEffect(() => { load(); }, [load]);

  const upload = async (e) => {
    const f = e.target.files?.[0]; e.target.value = '';
    if (!f) return;
    setPct(0);
    try { await uploadMedia(f, token, setPct); addToast('Uploaded', f.name, 'success'); load(); }
    catch (x) { addToast('Upload failed', x.message, 'error'); } finally { setPct(null); }
  };
  const remove = async () => {
    try { await deleteMedia(toDelete.name, token); addToast('Deleted', 'The file was removed.', 'success'); setToDelete(null); load(); }
    catch (x) { addToast('Delete failed', x.message, 'error'); }
  };

  return (
    <>
      <PageHeader title="Media" subtitle="All images and videos you have uploaded."
        actions={
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: T.blue, color: '#fff', padding: '0.6rem 1.05rem', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>
            <Upload size={16} />{pct !== null ? `Uploading ${pct}%` : 'Upload file'}
            <input type="file" hidden disabled={pct !== null} accept="image/png,image/jpeg,image/webp,image/avif,image/gif,video/mp4,video/webm" onChange={upload} />
          </label>
        } />
      {loading ? <div style={{ color: T.muted }}>Loading…</div> : files.length === 0 ? (
        <Card><EmptyState icon={ImageIcon} title="No files yet" text="Upload an image or video, or add one while creating a product." /></Card>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '1rem' }}>
          {files.map((f) => (
            <Card key={f.name} style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ height: 140, background: '#050b18', display: 'grid', placeItems: 'center' }}>
                {f.kind === 'image' ? <img src={f.url} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'cover' }} />
                  : <video src={f.url} muted preload="metadata" style={{ maxWidth: '100%', maxHeight: '100%' }} />}
              </div>
              <div style={{ padding: '0.7rem 0.8rem' }}>
                <div style={{ color: T.muted, fontSize: '0.78rem' }}>{f.kind === 'image' ? 'Image' : 'Video'} · {fmt(f.size)}</div>
                <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.55rem' }}>
                  <button title="Copy link" onClick={() => { navigator.clipboard?.writeText(location.origin + f.url); addToast('Link copied', '', 'success'); }}
                    style={{ flex: 1, background: 'rgba(148,163,184,0.12)', color: T.text, border: 0, borderRadius: 8, padding: '0.45rem', cursor: 'pointer' }}><Copy size={15} /></button>
                  <button title="Delete" onClick={() => setToDelete(f)}
                    style={{ flex: 1, background: 'rgba(239,68,68,0.14)', color: '#fca5a5', border: 0, borderRadius: 8, padding: '0.45rem', cursor: 'pointer' }}><Trash2 size={15} /></button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <ConfirmDialog open={Boolean(toDelete)} title="Delete this file?"
        text="If a product still uses it, that product will show a broken image. This cannot be undone."
        onConfirm={remove} onCancel={() => setToDelete(null)} />
    </>
  );
};
