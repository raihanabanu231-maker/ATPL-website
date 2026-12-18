const hdr = (t) => ({ Authorization: `Bearer ${t}` });
const parse = async (r) => {
  const d = await r.json().catch(() => ({}));
  if (!r.ok || d.success === false) throw new Error(d.error || `Request failed (${r.status})`);
  return d;
};
export const listMedia = async (t) => (await parse(await fetch('/api/admin/media', { headers: hdr(t) }))).files || [];
export const deleteMedia = async (name, t) =>
  parse(await fetch(`/api/admin/media/${encodeURIComponent(name)}`, { method: 'DELETE', headers: hdr(t) }));
