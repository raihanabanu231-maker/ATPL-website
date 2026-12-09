// server/hardwareRoutes.js  — Hardware products + media upload API for the Admin → Hardware tab
import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export function registerHardwareRoutes(app, { sql, verifyAdminAuth }) {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
    const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, 'uploads');
    const HW_FILE = path.join(DATA_DIR, 'hardware-products.json');
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.mkdirSync(path.join(UPLOAD_DIR, 'hardware'), { recursive: true });

    const HW_CATEGORIES = {
        scanners: 'Scanning', printers: 'Printers', mobility: 'Mobility Edge', rfid: 'RFID Portals',
        marking: 'DPM Marking', plc: 'Machine Vision', touch: 'Touch Systems', kiosk: 'Kiosks', voice: 'Wearable Voice'
    };
    const UPLOAD_RULES = {
        '.jpg': ['image', 15], '.jpeg': ['image', 15], '.png': ['image', 15], '.webp': ['image', 15], '.avif': ['image', 15], '.gif': ['image', 15],
        '.mp4': ['video', 200], '.webm': ['video', 200]
    };

    let hwTableReady = false;
    const hwEnsure = async () => {
        if (!sql || hwTableReady) return;
        await sql`CREATE TABLE IF NOT EXISTS hardware_products (id TEXT PRIMARY KEY, data JSONB NOT NULL, created_at TIMESTAMPTZ DEFAULT NOW())`;
        hwTableReady = true;
    };
    const hwReadFile = () => { try { return JSON.parse(fs.readFileSync(HW_FILE, 'utf8')); } catch { return []; } };
    const hwWriteFile = (list) => fs.writeFileSync(HW_FILE, JSON.stringify(list, null, 2));
    const hwList = async () => {
        if (sql) {
            try { await hwEnsure(); const rows = await sql`SELECT data FROM hardware_products ORDER BY created_at ASC`; return rows.map((r) => r.data); }
            catch (e) { console.warn('⚠️ hardware list (DB) failed, using file store:', e.message); }
        }
        return hwReadFile();
    };
    const hwUpsert = async (prod) => {
        if (sql) {
            try { await hwEnsure(); await sql`INSERT INTO hardware_products (id, data) VALUES (${prod.id}, ${JSON.stringify(prod)}::jsonb) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data`; return; }
            catch (e) { console.warn('⚠️ hardware save (DB) failed, using file store:', e.message); }
        }
        const all = hwReadFile(); const i = all.findIndex((x) => x.id === prod.id);
        if (i >= 0) all[i] = prod; else all.push(prod);
        hwWriteFile(all);
    };
    const hwRemove = async (id) => {
        if (sql) {
            try { await hwEnsure(); await sql`DELETE FROM hardware_products WHERE id = ${id}`; return; }
            catch (e) { console.warn('⚠️ hardware delete (DB) failed, using file store:', e.message); }
        }
        hwWriteFile(hwReadFile().filter((x) => x.id !== id));
    };

    const str = (v, max = 300) => String(v ?? '').trim().slice(0, max);
    const safeUrl = (v) => { const s = str(v, 600); return /^(\/(?!\/)|https?:\/\/)/i.test(s) ? s : ''; };
    const cleanHardware = (b = {}, old = {}) => {
        const category = HW_CATEGORIES[b.category] ? b.category : 'scanners';
        const tags = (Array.isArray(b.tags) ? b.tags : String(b.tags || '').split(',')).map((t) => str(t, 40)).filter(Boolean).slice(0, 8);
        const specs = (Array.isArray(b.specs) ? b.specs : []).slice(0, 4)
            .map((x) => ({ label: str(x?.label, 40), val: Number(x?.val) || 0, prefix: str(x?.prefix, 10), suffix: str(x?.suffix, 30) }))
            .filter((x) => x.label);
        const bp = b.blueprint || {};
        return {
            id: old.id || `custom-${Date.now().toString(36)}${crypto.randomBytes(2).toString('hex')}`,
            title: str(b.title, 120), subtitle: str(b.subtitle, 200), description: str(b.description, 3000),
            category, categoryName: HW_CATEGORIES[category], oem: str(b.oem, 80) || 'ATPL', badgeText: str(b.badgeText, 40),
            accentColor: /^#[0-9a-f]{6}$/i.test(b.accentColor || '') ? b.accentColor : '#00f0ff',
            imageUrl: safeUrl(b.imageUrl), videoUrl: safeUrl(b.videoUrl), fpsTarget: 60, tags, specs,
            blueprint: { controller: str(bp.controller, 200), connectivity: str(bp.connectivity, 200), protocols: str(bp.protocols, 200), roiMetric: str(bp.roiMetric, 200) },
            status: b.status === 'draft' ? 'draft' : 'published',
            createdAt: old.createdAt || new Date().toISOString(), updatedAt: new Date().toISOString()
        };
    };
    const hwError = (res, e) => { console.error('hardware route error:', e); res.status(500).json({ success: false, error: 'Server error while saving hardware.' }); };

    app.get('/api/hardware-products', async (req, res) => {
        try { res.json({ success: true, products: (await hwList()).filter((p) => p.status !== 'draft') }); } catch (e) { hwError(res, e); }
    });
    app.get('/api/admin/hardware-products', verifyAdminAuth, async (req, res) => {
        try { res.json({ success: true, products: await hwList() }); } catch (e) { hwError(res, e); }
    });
    app.post('/api/admin/hardware-products', verifyAdminAuth, async (req, res) => {
        try {
            const prod = cleanHardware(req.body);
            if (!prod.title) return res.status(400).json({ success: false, error: 'Product name is required.' });
            if (!prod.imageUrl && !prod.videoUrl) return res.status(400).json({ success: false, error: 'Add at least an image or a video.' });
            await hwUpsert(prod);
            res.status(201).json({ success: true, product: prod });
        } catch (e) { hwError(res, e); }
    });
    app.put('/api/admin/hardware-products/:id', verifyAdminAuth, async (req, res) => {
        try {
            const old = (await hwList()).find((x) => x.id === req.params.id);
            if (!old) return res.status(404).json({ success: false, error: 'Product not found.' });
            const prod = cleanHardware(req.body, old);
            if (!prod.title) return res.status(400).json({ success: false, error: 'Product name is required.' });
            if (!prod.imageUrl && !prod.videoUrl) return res.status(400).json({ success: false, error: 'Add at least an image or a video.' });
            await hwUpsert(prod);
            res.json({ success: true, product: prod });
        } catch (e) { hwError(res, e); }
    });
    app.delete('/api/admin/hardware-products/:id', verifyAdminAuth, async (req, res) => {
        try { await hwRemove(req.params.id); res.json({ success: true }); } catch (e) { hwError(res, e); }
    });

    // Raw file upload: POST /api/admin/upload?name=photo.png  (body = file bytes)
    app.post('/api/admin/upload', verifyAdminAuth, express.raw({ type: () => true, limit: '200mb' }), (req, res) => {
        try {
            const ext = path.extname(String(req.query.name || '')).toLowerCase();
            const rule = UPLOAD_RULES[ext];
            if (!rule) return res.status(400).json({ success: false, error: 'Allowed files: JPG, PNG, WEBP, AVIF, GIF, MP4, WEBM.' });
            if (!Buffer.isBuffer(req.body) || req.body.length === 0) return res.status(400).json({ success: false, error: 'Empty upload.' });
            if (req.body.length > rule[1] * 1024 * 1024) return res.status(413).json({ success: false, error: `${rule[0]} files must be under ${rule[1]} MB.` });
            const name = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
            fs.writeFileSync(path.join(UPLOAD_DIR, 'hardware', name), req.body);
            res.json({ success: true, url: `/api/uploads/hardware/${name}`, kind: rule[0] });
        } catch (e) { hwError(res, e); }
    });
    app.use('/api/uploads', express.static(UPLOAD_DIR, { maxAge: '7d', index: false, dotfiles: 'deny' }));
}