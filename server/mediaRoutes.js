// server/mediaRoutes.js — list and delete uploaded files for the Media library
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export function registerMediaRoutes(app, { verifyAdminAuth }) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const DIR = path.join(process.env.UPLOAD_DIR || path.join(__dirname, 'uploads'), 'hardware');
  fs.mkdirSync(DIR, { recursive: true });
  const kindOf = (n) => (/\.(mp4|webm)$/i.test(n) ? 'video' : 'image');

  app.get('/api/admin/media', verifyAdminAuth, (req, res) => {
    try {
      const files = fs.readdirSync(DIR)
        .filter((n) => /\.(jpe?g|png|webp|avif|gif|mp4|webm)$/i.test(n))
        .map((n) => { const st = fs.statSync(path.join(DIR, n)); return { name: n, url: `/api/uploads/hardware/${n}`, kind: kindOf(n), size: st.size, uploadedAt: st.mtime.toISOString() }; })
        .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
      res.json({ success: true, files });
    } catch (e) { console.error(e); res.status(500).json({ success: false, error: 'Could not list media.' }); }
  });

  app.delete('/api/admin/media/:name', verifyAdminAuth, (req, res) => {
    try {
      const name = path.basename(req.params.name);          // blocks ../ tricks
      if (name !== req.params.name || !/^[\w.-]+$/.test(name)) return res.status(400).json({ success: false, error: 'Invalid file name.' });
      const file = path.join(DIR, name);
      if (!fs.existsSync(file)) return res.status(404).json({ success: false, error: 'File not found.' });
      fs.unlinkSync(file);
      res.json({ success: true });
    } catch (e) { console.error(e); res.status(500).json({ success: false, error: 'Could not delete file.' }); }
  });
}
