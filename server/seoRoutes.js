// server/seoRoutes.js — shared SEO settings (page titles, descriptions, keywords)
// Before this route existed, SEO edits were saved only in the admin's own browser.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export function registerSeoRoutes(app, { sql, verifyAdminAuth }) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
  const FILE = path.join(DATA_DIR, 'seo.json');
  fs.mkdirSync(DATA_DIR, { recursive: true });

  let ready = false;
  const ensure = async () => {
    if (!sql || ready) return;
    await sql`CREATE TABLE IF NOT EXISTS site_seo (id INT PRIMARY KEY, data JSONB NOT NULL, updated_at TIMESTAMPTZ DEFAULT NOW())`;
    ready = true;
  };
  const read = async () => {
    if (sql) { try { await ensure(); const r = await sql`SELECT data FROM site_seo WHERE id = 1`; return r[0]?.data || null; } catch (e) { console.warn('seo read (DB) failed:', e.message); } }
    try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { return null; }
  };
  const write = async (data) => {
    if (sql) { try { await ensure(); await sql`INSERT INTO site_seo (id, data) VALUES (1, ${JSON.stringify(data)}::jsonb) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`; return; } catch (e) { console.warn('seo save (DB) failed:', e.message); } }
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
  };

  const str = (v, max = 300) => String(v ?? '').trim().slice(0, max);
  const url = (v) => { const s = str(v, 600); return /^(\/(?!\/)|https?:\/\/)/i.test(s) ? s : ''; };
  const kw = (v) => (Array.isArray(v) ? v : []).map((k) => str(k, 80)).filter(Boolean).slice(0, 50);
  const robots = (v) => { const s = str(v, 60); return /^[a-z, -]+$/i.test(s) ? s : 'index, follow'; };

  const cleanPage = (id, p = {}) => ({
    id: str(id, 60), name: str(p.name, 80), route: str(p.route, 120),
    title: str(p.title, 200), description: str(p.description, 400), keywords: kw(p.keywords),
    canonical: url(p.canonical), robots: robots(p.robots),
    ogTitle: str(p.ogTitle, 200), ogDescription: str(p.ogDescription, 400), ogImage: url(p.ogImage),
    structuredDataType: str(p.structuredDataType, 60)
  });
  const cleanGlobal = (g = {}) => ({
    siteName: str(g.siteName, 150), titleSuffix: str(g.titleSuffix, 80), baseUrl: url(g.baseUrl),
    defaultOgImage: url(g.defaultOgImage), googleVerificationCode: str(g.googleVerificationCode, 120),
    bingVerificationCode: str(g.bingVerificationCode, 120), twitterHandle: str(g.twitterHandle, 40),
    language: str(g.language, 10), geoRegion: str(g.geoRegion, 20), geoPlacename: str(g.geoPlacename, 120),
    defaultKeywords: kw(g.defaultKeywords)
  });

  app.get('/api/seo', async (req, res) => {
    try { res.set('Cache-Control', 'no-cache'); res.json({ success: true, seo: await read() }); }
    catch (e) { res.status(500).json({ success: false, error: 'Could not load SEO settings.' }); }
  });

  app.put('/api/seo', verifyAdminAuth, async (req, res) => {
    try {
      const seo = req.body?.seo;
      if (!seo || typeof seo !== 'object' || !seo.pages || typeof seo.pages !== 'object') {
        return res.status(400).json({ success: false, error: 'Invalid SEO data.' });
      }
      const ids = Object.keys(seo.pages);
      if (ids.length > 100) return res.status(400).json({ success: false, error: 'Too many pages.' });
      const pages = {};
      for (const id of ids) {
        if (!/^[a-z0-9][a-z0-9_-]{0,59}$/i.test(id)) return res.status(400).json({ success: false, error: `Invalid page id: ${id}` });
        pages[id] = cleanPage(id, seo.pages[id]);
      }
      await write({ global: cleanGlobal(seo.global), pages });
      res.json({ success: true });
    } catch (e) { console.error(e); res.status(500).json({ success: false, error: 'Server error while saving SEO.' }); }
  });
}
