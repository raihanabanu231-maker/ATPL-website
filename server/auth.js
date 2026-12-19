// server/auth.js — admin login, expiring signed tokens, password change, rate limiting.
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // sessions last 8 hours
const b64 = (b) => Buffer.from(b).toString('base64url');
const eq = (a, b) => {
  const x = Buffer.from(String(a ?? '')); const y = Buffer.from(String(b ?? ''));
  return x.length === y.length && x.length > 0 && crypto.timingSafeEqual(x, y);
};

/** Simple in-memory limiter: max `max` hits per `windowMs` per client IP. */
export const rateLimit = ({ windowMs, max, message = 'Too many requests. Please try again later.' }) => {
  const hits = new Map();
  setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (now - v.start > windowMs) hits.delete(k); }, windowMs).unref();
  return (req, res, next) => {
    const now = Date.now(); const k = req.ip;
    let h = hits.get(k);
    if (!h || now - h.start > windowMs) { h = { start: now, n: 0 }; hits.set(k, h); }
    if (++h.n > max) {
      res.set('Retry-After', String(Math.ceil((h.start + windowMs - now) / 1000)));
      return res.status(429).json({ success: false, error: message });
    }
    next();
  };
};

export function createAuth({ sql }) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
  const FILE = path.join(DATA_DIR, 'admin-auth.json');
  fs.mkdirSync(DATA_DIR, { recursive: true });

  const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@atplgroup.com').trim().toLowerCase();
  const ENV_PASSWORD = process.env.ADMIN_PASSWORD || '';
  let SECRET = process.env.SESSION_SECRET || '';
  if (!SECRET) {
    SECRET = crypto.randomBytes(32).toString('hex');
    console.warn('⚠️ SESSION_SECRET is not set. Using a temporary secret: admins are logged out whenever the server restarts. Set SESSION_SECRET in production.');
  }

  // A password changed from the admin screen is stored (hashed) and replaces ADMIN_PASSWORD.
  let stored = null; // { salt, hash, version }
  const version = () => stored?.version || 0;
  const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString('hex');

  const load = async () => {
    if (sql) {
      try {
        await sql`CREATE TABLE IF NOT EXISTS admin_auth (id INT PRIMARY KEY, salt TEXT NOT NULL, hash TEXT NOT NULL, version INT NOT NULL DEFAULT 1)`;
        const r = await sql`SELECT salt, hash, version FROM admin_auth WHERE id = 1`;
        if (r[0]) { stored = r[0]; return; }
      } catch (e) { console.warn('admin_auth load (DB) failed, using file:', e.message); }
    }
    try { stored = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { stored = null; }
  };
  const save = async (rec) => {
    stored = rec;
    if (sql) {
      try { await sql`INSERT INTO admin_auth (id, salt, hash, version) VALUES (1, ${rec.salt}, ${rec.hash}, ${rec.version}) ON CONFLICT (id) DO UPDATE SET salt = EXCLUDED.salt, hash = EXCLUDED.hash, version = EXCLUDED.version`; return; }
      catch (e) { console.warn('admin_auth save (DB) failed, using file:', e.message); }
    }
    fs.writeFileSync(FILE, JSON.stringify(rec), { mode: 0o600 });
  };

  const configured = () => Boolean(ENV_PASSWORD || stored);
  const passwordOk = (pw) => (stored ? eq(hashPw(String(pw), stored.salt), stored.hash) : eq(pw, ENV_PASSWORD));

  const sign = (payload) => { const p = b64(JSON.stringify(payload)); return `${p}.${crypto.createHmac('sha256', SECRET).update(p).digest('base64url')}`; };
  const issueToken = () => sign({ sub: ADMIN_EMAIL, exp: Date.now() + TOKEN_TTL_MS, v: version() });
  const readToken = (t) => {
    const [p, sig] = String(t || '').split('.');
    if (!p || !sig) return null;
    if (!eq(sig, crypto.createHmac('sha256', SECRET).update(p).digest('base64url'))) return null;
    try { const d = JSON.parse(Buffer.from(p, 'base64url').toString()); return d.exp > Date.now() && d.v === version() && d.sub === ADMIN_EMAIL ? d : null; } catch { return null; }
  };

  // Failed logins: 5 wrong tries per IP locks that IP for 15 minutes
  const fails = new Map(); const MAX_FAILS = 5; const LOCK_MS = 15 * 60 * 1000;
  const locked = (ip) => { const f = fails.get(ip); return f && f.n >= MAX_FAILS && Date.now() - f.last < LOCK_MS ? Math.ceil((LOCK_MS - (Date.now() - f.last)) / 1000) : 0; };
  const fail = (ip) => { const f = fails.get(ip); const now = Date.now(); fails.set(ip, { n: f && now - f.last < LOCK_MS ? f.n + 1 : 1, last: now }); };

  const login = (req, res) => {
    if (!configured()) return res.status(503).json({ success: false, error: 'Admin login is not configured on the server (set ADMIN_PASSWORD).' });
    const wait = locked(req.ip);
    if (wait) { res.set('Retry-After', String(wait)); return res.status(429).json({ success: false, error: `Too many failed attempts. Try again in ${Math.ceil(wait / 60)} minutes.` }); }
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const okEmail = eq(email, ADMIN_EMAIL); const okPw = passwordOk(password); // both always evaluated
    if (!okEmail || !okPw) { fail(req.ip); return res.status(401).json({ success: false, error: 'Invalid admin email or password.' }); }
    fails.delete(req.ip);
    res.json({ success: true, user: { name: 'ATPL Admin', email: ADMIN_EMAIL, role: 'Administrator', permissions: ['all_access', 'projects_publish', 'crm_manage', 'catalog_edit'], token: issueToken(), expiresAt: Date.now() + TOKEN_TTL_MS } });
  };

  const verifyAdminAuth = (req, res, next) => {
    if (!configured()) return res.status(503).json({ success: false, error: 'Admin authentication is not configured on the server.' });
    const raw = req.headers.authorization || '';
    const token = raw.startsWith('Bearer ') ? raw.slice(7).trim() : String(req.headers['x-admin-token'] || '').trim();
    if (readToken(token)) return next();
    res.status(401).json({ success: false, error: 'Your session has ended. Please log in again.' });
  };

  const changePassword = async (req, res) => {
    const wait = locked(req.ip);
    if (wait) return res.status(429).json({ success: false, error: 'Too many failed attempts. Try again later.' });
    const current = String(req.body?.currentPassword || ''); const next = String(req.body?.newPassword || '');
    if (!passwordOk(current)) { fail(req.ip); return res.status(401).json({ success: false, error: 'Current password is not correct.' }); }
    if (next.length < 10) return res.status(400).json({ success: false, error: 'New password must be at least 10 characters.' });
    if (next.length > 200) return res.status(400).json({ success: false, error: 'New password is too long.' });
    if (next === current) return res.status(400).json({ success: false, error: 'New password must be different.' });
    const salt = crypto.randomBytes(16).toString('hex');
    await save({ salt, hash: hashPw(next, salt), version: version() + 1 }); // raising the version ends every old session
    res.json({ success: true });
  };

  return { load, login, verifyAdminAuth, changePassword, ADMIN_EMAIL, configured };
}
