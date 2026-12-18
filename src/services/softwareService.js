const hdr = (t) => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${t}` });
const parse = async (r) => {
  const d = await r.json().catch(() => ({}));
  if (!r.ok || d.success === false) throw new Error(d.error || `Request failed (${r.status})`);
  return d;
};
export const fetchPublicSoftware = async () => {
  try { return (await parse(await fetch('/api/software-products'))).products || []; } catch { return []; }
};
export const fetchAdminSoftware = async (t) =>
  (await parse(await fetch('/api/admin/software-products', { headers: hdr(t) }))).products || [];
export const saveSoftware = async (p, t) =>
  (await parse(await fetch(p.id ? `/api/admin/software-products/${encodeURIComponent(p.id)}` : '/api/admin/software-products',
    { method: p.id ? 'PUT' : 'POST', headers: hdr(t), body: JSON.stringify(p) }))).product;
export const deleteSoftware = async (id, t) =>
  parse(await fetch(`/api/admin/software-products/${encodeURIComponent(id)}`, { method: 'DELETE', headers: hdr(t) }));
