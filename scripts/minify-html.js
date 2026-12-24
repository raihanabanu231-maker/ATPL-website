import fs from 'fs';
import path from 'path';

const distHtml = 'dist/index.html';
if (fs.existsSync(distHtml)) {
  let html = fs.readFileSync(distHtml, 'utf8');

  // Inline main Vite CSS bundle so there are zero render-blocking stylesheet requests
  html = html.replace(
    /<link\s+rel="stylesheet"[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>/i,
    (match, href) => {
      const cssPath = path.join('dist', href.replace(/^\//, ''));
      if (fs.existsSync(cssPath)) {
        const css = fs.readFileSync(cssPath, 'utf8').trim();
        return `<style>${css}</style>`;
      }
      return match;
    }
  );

  // Remove HTML comments
  html = html.replace(/<!--[\s\S]*?-->/g, '');
  // Collapse whitespace between tags
  html = html.replace(/>\s+</g, '><').trim();
  fs.writeFileSync(distHtml, html);
  console.log('✓ Successfully minified dist/index.html');
}
