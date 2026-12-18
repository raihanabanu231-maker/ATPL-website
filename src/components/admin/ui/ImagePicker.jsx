import React, { useEffect, useState } from 'react';
import { Upload, Image as ImageIcon, Film, X } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { uploadMedia } from '../../../services/hardwareService';
import { listMedia } from '../../../services/mediaService';
import { Button, Card, SlidePanel, T } from './AdminUI';

const fmt = (b) => (b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

/** Choose a file from the Media library, or upload a new one. */
export const MediaChooser = ({ open, kind = 'image', onPick, onClose }) => {
  const { authSession } = useApp();
  const token = authSession?.token || '';
  const [files, setFiles] = useState([]);
  const [pct, setPct] = useState(null);
  const [err, setErr] = useState('');

  const load = () => listMedia(token).then(setFiles).catch((e) => setErr(e.message));
  useEffect(() => { if (open) { setErr(''); load(); } }, [open]); // eslint-disable-line

  const upload = async (e) => {
    const f = e.target.files?.[0]; e.target.value = '';
    if (!f) return;
    setErr(''); setPct(0);
    try { onPick(await uploadMedia(f, token, setPct)); onClose(); } catch (x) { setErr(x.message); } finally { setPct(null); }
  };

  return (
    <SlidePanel open={open} title={kind === 'image' ? 'Choose an image' : 'Choose a video'} onClose={onClose}
      footer={<Button variant="ghost" onClick={onClose}>Cancel</Button>}>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: T.blue, color: '#fff', padding: '0.65rem 1.1rem', borderRadius: 10, fontWeight: 700, cursor: 'pointer', marginBottom: '0.5rem' }}>
        <Upload size={16} />{pct !== null ? `Uploading ${pct}%` : 'Upload new'}
        <input type="file" hidden disabled={pct !== null}
          accept={kind === 'image' ? 'image/png,image/jpeg,image/webp,image/avif,image/gif' : 'video/mp4,video/webm'} onChange={upload} />
      </label>
      <div style={{ color: T.muted, fontSize: '0.8rem', marginBottom: '1rem' }}>{kind === 'image' ? 'JPG, PNG, WEBP up to 15 MB' : 'MP4 or WEBM up to 200 MB'}</div>
      {err && <div role="alert" style={{ color: '#f87171', marginBottom: '0.75rem' }}>{err}</div>}
      <div style={{ color: T.muted, fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.6rem' }}>OR PICK ONE YOU UPLOADED BEFORE</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(130px,1fr))', gap: '0.7rem' }}>
        {files.filter((f) => f.kind === kind).map((f) => (
          <button key={f.name} onClick={() => { onPick(f.url); onClose(); }}
            style={{ background: T.panel2, border: `1px solid ${T.line}`, borderRadius: 10, padding: 6, cursor: 'pointer', color: T.muted, fontSize: '0.72rem' }}>
            <div style={{ height: 90, display: 'grid', placeItems: 'center', background: '#050b18', borderRadius: 6, overflow: 'hidden' }}>
              {kind === 'image' ? <img src={f.url} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'cover' }} />
                : <video src={f.url} muted preload="metadata" style={{ maxWidth: '100%', maxHeight: '100%' }} />}
            </div>
            <div style={{ marginTop: 4 }}>{fmt(f.size)}</div>
          </button>
        ))}
      </div>
      {files.filter((f) => f.kind === kind).length === 0 && <div style={{ color: T.muted, fontSize: '0.9rem' }}>Nothing uploaded yet.</div>}
    </SlidePanel>
  );
};

/** Form field showing a preview with Change / Remove buttons. */
export const ImagePicker = ({ label, kind = 'image', value, onChange, hint }) => {
  const [open, setOpen] = useState(false);
  const Icon = kind === 'image' ? ImageIcon : Film;
  return (
    <div style={{ marginBottom: '1rem' }}>
      <div style={{ color: T.muted, fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.4rem' }}>{label}</div>
      <Card style={{ padding: '0.8rem', display: 'flex', gap: '0.9rem', alignItems: 'center' }}>
        <div style={{ width: 96, height: 72, borderRadius: 8, background: '#050b18', display: 'grid', placeItems: 'center', overflow: 'hidden', flexShrink: 0, color: T.muted }}>
          {value ? (kind === 'image' ? <img src={value} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'cover' }} /> : <video src={value} muted preload="metadata" style={{ maxWidth: '100%', maxHeight: '100%' }} />) : <Icon size={26} />}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Button type="button" variant="ghost" onClick={() => setOpen(true)}>{value ? 'Change' : `Add ${kind}`}</Button>
          {value && <Button type="button" variant="ghost" icon={X} onClick={() => onChange('')}>Remove</Button>}
        </div>
      </Card>
      {hint && <div style={{ color: '#64748b', fontSize: '0.75rem', marginTop: '0.35rem' }}>{hint}</div>}
      <MediaChooser open={open} kind={kind} onPick={onChange} onClose={() => setOpen(false)} />
    </div>
  );
};
