// server/contentRoutes.js — editable site content (text + image URLs) for click-to-edit mode
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export function registerContentRoutes(app, { sql, verifyAdminAuth }) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
  const FILE = path.join(DATA_DIR, 'site-content.json');
  fs.mkdirSync(DATA_DIR, { recursive: true });

  let ready = false;
  const ensure = async () => {
    if (!sql || ready) return;
    await sql`CREATE TABLE IF NOT EXISTS site_content (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TIMESTAMPTZ DEFAULT NOW())`;
    ready = true;
  };
  const readFile = () => { try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { return {}; } };
  const writeFile = (o) => fs.writeFileSync(FILE, JSON.stringify(o, null, 2));

  const readAll = async () => {
    if (sql) {
      try { await ensure(); const rows = await sql`SELECT key, value FROM site_content`; return Object.fromEntries(rows.map((r) => [r.key, r.value])); }
      catch (e) { console.warn('site_content read (DB) failed, using file:', e.message); }
    }
    return readFile();
  };
  const saveMany = async (changes) => {
    if (sql) {
      try {
        await ensure();
        for (const [k, v] of Object.entries(changes)) {
          await sql`INSERT INTO site_content (key, value) VALUES (${k}, ${v}) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`;
        }
        return;
      } catch (e) { console.warn('site_content save (DB) failed, using file:', e.message); }
    }
    writeFile({ ...readFile(), ...changes });
  };
  const removeKey = async (key) => {
    if (sql) {
      try { await ensure(); await sql`DELETE FROM site_content WHERE key = ${key}`; return; }
      catch (e) { console.warn('site_content delete (DB) failed, using file:', e.message); }
    }
    const o = readFile(); delete o[key]; writeFile(o);
  };

  const validKey = (k) => /^[a-z0-9][a-z0-9._-]{0,119}$/i.test(k);
  const cleanValue = (k, v) => {
    const s = String(v ?? '').slice(0, 5000);
    if (/^settings\.email/i.test(k) && s && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(s)) return null;
    if (/^settings\.(phone|tollfree)/i.test(k) && s && !/^[0-9+()\-\s\/]{5,40}$/.test(s)) return null;
    // image keys may only hold a site path or an http(s) URL
    if (/\.(img|image|logo|photo)$/i.test(k) && s && !/^(\/(?!\/)|https?:\/\/)/i.test(s)) return null;
    return s;
  };

  app.get('/api/site-content', async (req, res) => {
    try { res.set('Cache-Control', 'no-cache'); res.json({ success: true, content: await readAll() }); }
    catch (e) { res.status(500).json({ success: false, error: 'Could not load content.' }); }
  });

  app.put('/api/admin/site-content', verifyAdminAuth, async (req, res) => {
    try {
      const incoming = req.body?.changes;
      if (!incoming || typeof incoming !== 'object') return res.status(400).json({ success: false, error: 'No changes sent.' });
      const entries = Object.entries(incoming);
      if (entries.length === 0 || entries.length > 200) return res.status(400).json({ success: false, error: 'Send between 1 and 200 changes.' });
      const clean = {};
      for (const [k, v] of entries) {
        if (!validKey(k)) return res.status(400).json({ success: false, error: `Invalid key: ${k}` });
        const val = cleanValue(k, v);
        if (val === null) return res.status(400).json({ success: false, error: `Invalid value for ${k}` });
        clean[k] = val;
      }
      await saveMany(clean);
      res.json({ success: true, saved: Object.keys(clean).length });
    } catch (e) { console.error(e); res.status(500).json({ success: false, error: 'Server error while saving.' }); }
  });

  // Reset one item to the original text that is written in the code
  app.delete('/api/admin/site-content/:key', verifyAdminAuth, async (req, res) => {
    try {
      if (!validKey(req.params.key)) return res.status(400).json({ success: false, error: 'Invalid key.' });
      await removeKey(req.params.key);
      res.json({ success: true });
    } catch (e) { console.error(e); res.status(500).json({ success: false, error: 'Server error.' }); }
  });
}
