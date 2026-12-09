// Client for admin-managed hardware products + media uploads.
const parse = async (res) => {
  const d = await res.json().catch(() => ({}));
  if (!res.ok || d.success === false) throw new Error(d.error || `Request failed (${res.status})`);
  return d;
};
const hdr = (t) => ({ Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' });

export const fetchPublicHardware = async () => {
  try { return (await parse(await fetch('/api/hardware-products'))).products || []; } catch { return []; }
};
export const fetchAdminHardware = async (token) =>
  (await parse(await fetch('/api/admin/hardware-products', { headers: hdr(token) }))).products || [];
export const saveHardware = async (product, token) =>
  (await parse(await fetch(
    product.id ? `/api/admin/hardware-products/${encodeURIComponent(product.id)}` : '/api/admin/hardware-products',
    { method: product.id ? 'PUT' : 'POST', headers: hdr(token), body: JSON.stringify(product) }
  ))).product;
export const deleteHardware = async (id, token) =>
  parse(await fetch(`/api/admin/hardware-products/${encodeURIComponent(id)}`, { method: 'DELETE', headers: hdr(token) }));

export const uploadMedia = (file, token, onProgress) => new Promise((resolve, reject) => {
  const x = new XMLHttpRequest();
  x.open('POST', `/api/admin/upload?name=${encodeURIComponent(file.name)}`);
  x.setRequestHeader('Authorization', `Bearer ${token}`);
  x.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
  x.upload.onprogress = (e) => { if (e.lengthComputable && onProgress) onProgress(Math.round((e.loaded / e.total) * 100)); };
  x.onload = () => {
    try {
      const d = JSON.parse(x.responseText);
      if (x.status < 300 && d.url) resolve(d.url); else reject(new Error(d.error || 'Upload failed'));
    } catch { reject(new Error('Upload failed')); }
  };
  x.onerror = () => reject(new Error('Network error while uploading'));
  x.send(file);
});

// Makes an admin-added product safe to render in the public Hardware grid
export const normalizeCustomProduct = (p) => ({
  ...p,
  subtitle: p.subtitle || '',
  oem: p.oem || 'ATPL',
  accentColor: p.accentColor || '#00f0ff',
  badgeText: p.badgeText || '',
  tags: Array.isArray(p.tags) ? p.tags : [],
  specs: Array.isArray(p.specs) ? p.specs : [],
  blueprint: p.blueprint || {},
  videoUrl: p.videoUrl || '',
  imageUrl: p.imageUrl || ''
});