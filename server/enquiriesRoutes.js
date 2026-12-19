// server/enquiriesRoutes.js — admin access to leads, contact messages and newsletter sign-ups.
// Without a database, new enquiries are kept in a local JSON file instead of being lost.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const FILE = path.join(DATA_DIR, 'enquiries.json');
const TYPES = ['leads', 'inquiries', 'newsletter'];
const STATUSES = ['New', 'Contacted', 'Qualified', 'Closed'];

const readFile = () => {
  try { const o = JSON.parse(fs.readFileSync(FILE, 'utf8')); return { leads: o.leads || [], inquiries: o.inquiries || [], newsletter: o.newsletter || [] }; }
  catch { return { leads: [], inquiries: [], newsletter: [] }; }
};
const writeFile = (o) => { fs.mkdirSync(DATA_DIR, { recursive: true }); fs.writeFileSync(FILE, JSON.stringify(o, null, 2)); };

/** Used by the public form endpoints when no database is configured. */
export const addToFile = (type, row) => {
  if (!TYPES.includes(type)) return null;
  const all = readFile();
  if (type === 'newsletter' && all.newsletter.some((r) => r.email === row.email)) return { id: null };
  const id = (all[type].reduce((m, r) => Math.max(m, r.id || 0), 0)) + 1;
  all[type].push({ id, createdAt: new Date().toISOString(), ...(type === 'leads' ? { status: 'New' } : {}), ...row });
  writeFile(all);
  return { id };
};

export function registerEnquiriesRoutes(app, { sql, verifyAdminAuth }) {
  const norm = {
    leads: (r) => ({ id: r.id, createdAt: r.createdAt || r.created_at, name: r.name || '', company: r.company || '', email: r.email || '', phone: r.phone || '', solution: r.solution || '', industry: r.industry || '', notes: r.notes || '', status: r.status || 'New', source: r.source || '' }),
    inquiries: (r) => ({ id: r.id, createdAt: r.createdAt || r.created_at, name: r.full_name || r.name || '', email: r.email || '', phone: r.phone || '', subject: r.subject || '', message: r.message || '' }),
    newsletter: (r) => ({ id: r.id, createdAt: r.createdAt || r.created_at, email: r.email || '' })
  };

  const list = async (type) => {
    if (sql) {
      try {
        const rows = type === 'leads' ? await sql`SELECT * FROM leads ORDER BY created_at DESC LIMIT 2000`
          : type === 'inquiries' ? await sql`SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 2000`
          : await sql`SELECT * FROM newsletter_subscribers ORDER BY created_at DESC LIMIT 5000`;
        return rows.map(norm[type]);
      } catch (e) { console.warn(`enquiries ${type} (DB) failed, using file:`, e.message); }
    }
    return readFile()[type].map(norm[type]).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  };
  const fail = (res, e) => { console.error('enquiries error:', e); res.status(500).json({ success: false, error: 'Server error.' }); };

  app.get('/api/admin/enquiries/summary', verifyAdminAuth, async (req, res) => {
    try {
      const [leads, inquiries, news] = await Promise.all(TYPES.map(list));
      res.json({ success: true, leads: { total: leads.length, new: leads.filter((l) => l.status === 'New').length }, inquiries: inquiries.length, newsletter: news.length });
    } catch (e) { fail(res, e); }
  });

  app.get('/api/admin/enquiries', verifyAdminAuth, async (req, res) => {
    try {
      const type = String(req.query.type || 'leads');
      if (!TYPES.includes(type)) return res.status(400).json({ success: false, error: 'Unknown type.' });
      res.json({ success: true, rows: await list(type) });
    } catch (e) { fail(res, e); }
  });

  app.patch('/api/admin/leads/:id', verifyAdminAuth, async (req, res) => {
    try {
      const status = String(req.body?.status || '');
      const id = Number(req.params.id);
      if (!STATUSES.includes(status) || !Number.isInteger(id)) return res.status(400).json({ success: false, error: 'Invalid request.' });
      if (sql) { try { await sql`UPDATE leads SET status = ${status} WHERE id = ${id}`; return res.json({ success: true }); } catch (e) { console.warn('lead status (DB) failed:', e.message); } }
      const all = readFile(); const row = all.leads.find((r) => r.id === id);
      if (!row) return res.status(404).json({ success: false, error: 'Not found.' });
      row.status = status; writeFile(all); res.json({ success: true });
    } catch (e) { fail(res, e); }
  });

  app.delete('/api/admin/enquiries/:type/:id', verifyAdminAuth, async (req, res) => {
    try {
      const { type } = req.params; const id = Number(req.params.id);
      if (!TYPES.includes(type) || !Number.isInteger(id)) return res.status(400).json({ success: false, error: 'Invalid request.' });
      if (sql) {
        try {
          if (type === 'leads') await sql`DELETE FROM leads WHERE id = ${id}`;
          else if (type === 'inquiries') await sql`DELETE FROM inquiries WHERE id = ${id}`;
          else await sql`DELETE FROM newsletter_subscribers WHERE id = ${id}`;
          return res.json({ success: true });
        } catch (e) { console.warn('enquiry delete (DB) failed:', e.message); }
      }
      const all = readFile(); all[type] = all[type].filter((r) => r.id !== id); writeFile(all);
      res.json({ success: true });
    } catch (e) { fail(res, e); }
  });
}
