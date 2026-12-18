// server/softwareRoutes.js — software products added from Admin → Software
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export function registerSoftwareRoutes(app, { sql, verifyAdminAuth }) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
  const FILE = path.join(DATA_DIR, 'software-products.json');
  fs.mkdirSync(DATA_DIR, { recursive: true });

  let ready = false;
  const ensure = async () => {
    if (!sql || ready) return;
    await sql`CREATE TABLE IF NOT EXISTS software_products (id TEXT PRIMARY KEY, data JSONB NOT NULL, created_at TIMESTAMPTZ DEFAULT NOW())`;
    ready = true;
  };
  const readFile = () => { try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { return []; } };
  const writeFile = (l) => fs.writeFileSync(FILE, JSON.stringify(l, null, 2));
  const list = async () => {
    if (sql) { try { await ensure(); return (await sql`SELECT data FROM software_products ORDER BY created_at ASC`).map((r) => r.data); } catch (e) { console.warn('software list (DB) failed:', e.message); } }
    return readFile();
  };
  const upsert = async (p) => {
    if (sql) { try { await ensure(); await sql`INSERT INTO software_products (id, data) VALUES (${p.id}, ${JSON.stringify(p)}::jsonb) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data`; return; } catch (e) { console.warn('software save (DB) failed:', e.message); } }
    const all = readFile(); const i = all.findIndex((x) => x.id === p.id);
    if (i >= 0) all[i] = p; else all.push(p);
    writeFile(all);
  };
  const remove = async (id) => {
    if (sql) { try { await ensure(); await sql`DELETE FROM software_products WHERE id = ${id}`; return; } catch (e) { console.warn('software delete (DB) failed:', e.message); } }
    writeFile(readFile().filter((x) => x.id !== id));
  };

  const str = (v, max = 300) => String(v ?? '').trim().slice(0, max);
  const safeUrl = (v) => { const s = str(v, 600); return /^(\/(?!\/)|https?:\/\/)/i.test(s) ? s : ''; };
  const clean = (b = {}, old = {}) => ({
    id: old.id || `sw-${Date.now().toString(36)}${crypto.randomBytes(2).toString('hex')}`,
    name: str(b.name, 120),
    tagline: str(b.tagline, 200),
    description: str(b.description, 3000),
    features: (Array.isArray(b.features) ? b.features : String(b.features || '').split('\n')).map((f) => str(f, 200)).filter(Boolean).slice(0, 8),
    imageUrl: safeUrl(b.imageUrl),
    portalUrl: safeUrl(b.portalUrl),
    accentColor: /^#[0-9a-f]{6}$/i.test(b.accentColor || '') ? b.accentColor : '#0071ba',
    status: b.status === 'draft' ? 'draft' : 'published',
    createdAt: old.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  const fail = (res, e) => { console.error('software route error:', e); res.status(500).json({ success: false, error: 'Server error while saving software.' }); };

  app.get('/api/software-products', async (req, res) => {
    try { res.json({ success: true, products: (await list()).filter((p) => p.status !== 'draft') }); } catch (e) { fail(res, e); }
  });
  app.get('/api/admin/software-products', verifyAdminAuth, async (req, res) => {
    try { res.json({ success: true, products: await list() }); } catch (e) { fail(res, e); }
  });
  app.post('/api/admin/software-products', verifyAdminAuth, async (req, res) => {
    try {
      const p = clean(req.body);
      if (!p.name) return res.status(400).json({ success: false, error: 'Product name is required.' });
      await upsert(p); res.status(201).json({ success: true, product: p });
    } catch (e) { fail(res, e); }
  });
  app.put('/api/admin/software-products/:id', verifyAdminAuth, async (req, res) => {
    try {
      const old = (await list()).find((x) => x.id === req.params.id);
      if (!old) return res.status(404).json({ success: false, error: 'Product not found.' });
      const p = clean(req.body, old);
      if (!p.name) return res.status(400).json({ success: false, error: 'Product name is required.' });
      await upsert(p); res.json({ success: true, product: p });
    } catch (e) { fail(res, e); }
  });
  app.delete('/api/admin/software-products/:id', verifyAdminAuth, async (req, res) => {
    try { await remove(req.params.id); res.json({ success: true }); } catch (e) { fail(res, e); }
  });
}
