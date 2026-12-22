import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { SOFTWARE_CATALOG } from '../src/data/softwareCatalog.js';
import { BLOG_POSTS } from '../src/data/blogPosts.js';

const BASE_URL = 'https://atplgroup.com';

const ROUTE_META = {
  software: {
    title: 'Industrial & Enterprise Software Solutions | Archery Technocrats',
    description: 'Explore ATPL software for CRM and ERP, Android mobile device management, barcode label printing, warehouse management, product traceability, production monitoring and quality inspection.',
    keywords: 'Enterprise Software Solutions, Business Management Software, CRM Software, ERP Software, Mobile Device Management Software, Barcode Label Printing Software, Warehouse Management System, Machine Vision Systems, Manufacturing Traceability Software',
    h1: 'Enterprise Software for Smarter Shopfloor & Business Operations'
  },
  hardware: {
    title: 'Industrial AIDC Hardware, Barcode & RFID Solutions | Archery Technocrats',
    description: 'Explore industrial AIDC hardware from Archery Technocrats, including barcode scanners, industrial printers, RFID readers and tags, rugged mobile computers, laser marking and machine vision solutions.',
    keywords: 'AIDC Hardware, Industrial Barcode Scanner, Handheld Barcode Scanner, Barcode Printer, Industrial Barcode Printer, RFID Reader, RFID Tags, RFID Labels, Rugged Mobile Computer, Industrial Tablet, Laser Marking Machine, Machine Vision Scanner',
    h1: 'Enterprise AIDC, Barcode & RFID Hardware Solutions'
  },
  partners: {
    title: 'Technology Partners & Industrial Automation Solutions | Archery Technocrats',
    description: "Explore Archery Technocrats' global OEM and technology partnerships for AIDC, barcode, RFID, industrial printing and automation solutions.",
    keywords: 'Industrial Automation Solutions, AIDC Solutions, RFID Solutions, Industrial Automation Equipment, Automation Suppliers, Industrial Technology Partners, Industrial Hardware Partners, Barcode Technology, OEM Technology Partners',
    h1: 'Industrial Technology Partners for AIDC, Automation & Enterprise Solutions'
  },
  blog: {
    title: 'Industrial Technology Insights & Industry Updates | Archery Technocrats Blog',
    description: 'Explore the latest insights, innovations and industry developments in industrial automation, AIDC, barcode and RFID technology, warehouse management, machine vision and enterprise software.',
    keywords: 'Industrial Automation Blog, AIDC Solutions, RFID Technology, Warehouse Management System, Machine Vision Inspection, Archery Technocrats',
    h1: 'Industrial Technology Insights & Industry Updates'
  },
  ...Object.fromEntries(
    BLOG_POSTS.map((post) => [
      `blog/${post.slug}`,
      {
        title: post.seoTitle,
        description: post.seoDescription,
        keywords: post.keywords,
        h1: post.title
      }
    ])
  ),
  about: {
    title: 'About Archery Technocrats | Industrial AIDC & Automation Solutions',
    description: 'Learn about Archery Technocrats, an industrial technology solutions provider delivering AIDC hardware, barcode and RFID systems, industrial automation and enterprise software.',
    keywords: 'Archery Technocrats, AIDC solutions provider, industrial automation solutions, RFID solutions, barcode solutions, industrial hardware solutions, enterprise software solutions',
    h1: 'About Archery Technocrats'
  },
  contact: {
    title: 'Contact ATPL Group | Chennai, Hosur & Madurai Engineering Hubs',
    description: 'Send an enquiry to Archery Technocrats for barcode printers, RFID portals, WMS software, or AMC support across Chennai, Hosur, and Madurai.',
    keywords: 'Contact Archery Technocrats, ATPL Chennai Office, ATPL Hosur Branch, ATPL Madurai Branch',
    h1: 'Contact Archery Technocrats'
  },
  privacy: {
    title: 'Privacy Policy | ATPL Group',
    description: 'How Archery Technocrats Private Limited collects, uses and protects personal information on atplgroup.com.',
    keywords: 'ATPL Privacy Policy, DPDP Act 2023',
    h1: 'Privacy Policy'
  },
  terms: {
    title: 'Terms & Conditions | ATPL Group',
    description: 'Terms for using atplgroup.com, the website of Archery Technocrats Private Limited.',
    keywords: 'ATPL Terms & Conditions, Terms of Service',
    h1: 'Terms & Conditions'
  },
  ...Object.fromEntries(
    SOFTWARE_CATALOG.map((sw) => [
      `software/${sw.slug}`,
      {
        title: sw.metaTitle,
        description: sw.metaDescription,
        keywords: `${sw.name}, ${sw.category}, ATPL Software, ATPL Group`,
        h1: sw.name
      }
    ])
  )
};

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const buildNoscriptNav = () => `
<nav aria-label="Primary sections">
  <a href="/">Home</a> |
  <a href="/hardware">Hardware</a> |
  <a href="/software">Software</a> |
  <a href="/partners">Partners</a> |
  <a href="/blog">Blog</a> |
  <a href="/about">About Us</a> |
  <a href="/contact">Contact Us</a>
</nav>`;

const injectPrerenderedBody = (html, renderedHtml) => {
  if (!renderedHtml) return html;
  return html.replace(/<div id="root">[\s\S]*?<script\b/i, `<div id="root">${renderedHtml}</div><script`);
};

const injectRouteSeo = (baseHtml, routeKey, renderedHtml) => {
  const meta = ROUTE_META[routeKey];
  if (!meta) return baseHtml;

  const canonical = `${BASE_URL}/${routeKey}`;
  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);
  const safeKeywords = escapeHtml(meta.keywords);

  let out = baseHtml;
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  out = out.replace(/<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i, `<meta name="title" content="${safeTitle}">`);
  out = out.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${safeDesc}">`);
  out = out.replace(/<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i, `<meta name="keywords" content="${safeKeywords}">`);
  out = out.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${canonical}">`);
  out = out.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${canonical}">`);
  out = out.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${safeTitle}">`);
  out = out.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${safeDesc}">`);
  out = out.replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:alt" content="${escapeHtml(meta.h1)}">`);
  out = out.replace(/<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:url" content="${canonical}">`);
  out = out.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${safeTitle}">`);
  out = out.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${safeDesc}">`);
  if (routeKey === 'about' || routeKey === 'contact') {
    const branchesSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'LocalBusiness',
          name: 'Archery Technocrats Private Limited — Chennai Headquarters',
          url: 'https://atplgroup.com/about',
          telephone: '+91-44-3553-7618',
          email: 'info@atplgroup.com',
          openingHours: 'Mo-Sa 09:00-18:30',
          sameAs: [
            'https://www.linkedin.com/company/66312167/',
            'https://www.facebook.com/ATPL-GROUP-103740024727332',
            'https://www.youtube.com/@archerytechnocrats3794'
          ],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Flat AF-3, A-Block, Sripathy Towers, Plot No 1-4, Syndicate Bank Colony, Pallavaram-Thoraipakkam Radial Road, Kovilambakkam',
            addressLocality: 'Chennai',
            addressRegion: 'Tamil Nadu',
            postalCode: '600117',
            addressCountry: 'IN'
          }
        },
        {
          '@type': 'LocalBusiness',
          name: 'Archery Technocrats Private Limited — Hosur Branch',
          url: 'https://atplgroup.com/contact',
          telephone: '+91-1800-120-774777',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Plot No-51, 2/749-6 MM Nagar, Mookandapalli',
            addressLocality: 'Hosur',
            addressRegion: 'Tamil Nadu',
            postalCode: '635126',
            addressCountry: 'IN'
          }
        },
        {
          '@type': 'LocalBusiness',
          name: 'Archery Technocrats Private Limited — Madurai Branch',
          url: 'https://atplgroup.com/contact',
          telephone: '+91-1800-120-774777',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'TCE-TBI, Thiagarajar College of Engineering, Thiruparankundram',
            addressLocality: 'Madurai',
            addressRegion: 'Tamil Nadu',
            postalCode: '625015',
            addressCountry: 'IN'
          }
        }
      ]
    };
    out = out.replace(/<\/head>/i, `<script type="application/ld+json">${JSON.stringify(branchesSchema)}</script></head>`);
  }
  if (routeKey === 'partners') {
    const partnersSchema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'ATPL Technology Partners & OEM Alliances',
      itemListElement: [
        'Honeywell Scanning & Mobility',
        'Zebra Technologies Corporation',
        'TSC Printronix Auto ID',
        'Datalogic S.p.A.',
        'Newland AIDC',
        'CipherLab Co., Ltd.',
        'Advantech Industrial IoT',
        'Axis Communications',
        'Bradma Industrial Marking',
        'Forbes Macsa Laser Systems',
        'Nilfisk Industrial Cleaning',
        'SOTI Enterprise Mobility',
        'Telesis Technologies Inc.',
        'Convergence Systems Limited (CSL)',
        'HID Global / Fargo',
        'Raiser Material Systems',
        'GS1 India Standards'
      ].map((name, idx) => ({
        '@type': 'Organization',
        position: idx + 1,
        name
      }))
    };
    out = out.replace(/<\/head>/i, `<script type="application/ld+json">${JSON.stringify(partnersSchema)}</script></head>`);
  }
  if (routeKey === 'hardware') {
    const hwSchema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'ATPL Enterprise AIDC, Barcode & RFID Hardware',
      itemListElement: [
        { '@type': 'Product', position: 1, name: 'Fixed UHF RFID Dock Portals', category: 'RFID Hardware', brand: { '@type': 'Brand', name: 'ATPL Group' } },
        { '@type': 'Product', position: 2, name: 'Honeywell Mobile Computer', category: 'Enterprise Mobility', brand: { '@type': 'Brand', name: 'Honeywell' } },
        { '@type': 'Product', position: 3, name: 'Honeywell Wireless Scanner 1D / 2D', category: 'Barcode Scanners', brand: { '@type': 'Brand', name: 'Honeywell' } },
        { '@type': 'Product', position: 4, name: 'Honeywell DPM Scanner', category: 'DPM Vision Scanners', brand: { '@type': 'Brand', name: 'Honeywell' } },
        { '@type': 'Product', position: 5, name: 'Honeywell Fixed Conveyor Vision Scanner', category: 'Fixed Industrial Scanners', brand: { '@type': 'Brand', name: 'Honeywell' } },
        { '@type': 'Product', position: 6, name: 'Honeywell PD45', category: 'Industrial Barcode Printers', brand: { '@type': 'Brand', name: 'Honeywell' } },
        { '@type': 'Product', position: 7, name: 'Printronix RFID Printer', category: 'RFID Printers', brand: { '@type': 'Brand', name: 'TSC Printronix' } },
        { '@type': 'Product', position: 8, name: 'Honeywell Mobile Printer', category: 'Mobile Printers', brand: { '@type': 'Brand', name: 'Honeywell' } },
        { '@type': 'Product', position: 9, name: 'TSC Desktop Printer', category: 'Desktop Barcode Printers', brand: { '@type': 'Brand', name: 'TSC' } },
        { '@type': 'Product', position: 10, name: 'HID Fargo HDP6600', category: 'ID Card Printers', brand: { '@type': 'Brand', name: 'HID Fargo' } }
      ]
    };
    out = out.replace(/<\/head>/i, `<script type="application/ld+json">${JSON.stringify(hwSchema)}</script></head>`);
  }
  if (routeKey === 'software') {
    const swSchema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'ATPL Enterprise Shopfloor Software Suites',
      itemListElement: [
        { '@type': 'SoftwareApplication', position: 1, name: 'PerfectEdge MDM', applicationCategory: 'BusinessApplication', operatingSystem: 'Android, Web', url: 'https://perfectedgemdm.atplgroup.org/', description: 'Centralized Mobile Device Management and kiosk lockdown for industrial handhelds and tablets.' },
        { '@type': 'SoftwareApplication', position: 2, name: 'Perfect Labeler', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Cloud', url: 'https://perfectlabeler.atplgroup.org/', description: 'Cloud-native AI barcode & RFID label design and multi-branch printing with Excel and PDF import.' },
        { '@type': 'SoftwareApplication', position: 3, name: 'Perfect Flow 360', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android', url: 'https://perfectflow360.atplgroup.org', description: 'Enterprise CRM, quotation generation, field attendance, and live delivery operations platform.' },
        { '@type': 'SoftwareApplication', position: 4, name: 'Perfect Audit', applicationCategory: 'BusinessApplication', operatingSystem: 'Android, Web', description: 'RFID-enabled fixed asset verification, depreciation tracking, and audit reporting.' },
        { '@type': 'SoftwareApplication', position: 5, name: 'Perfect Warehouse (WMS)', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android', description: 'Scanner-guided picking, FIFO bin management, cycle counting, and SAP/Oracle ERP sync.' },
        { '@type': 'SoftwareApplication', position: 6, name: 'Perfect Trace', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Windows', description: '4-tier parent-child GS1 serialization and aggregation compliant with DGFT and US-FDA DSCSA.' },
        { '@type': 'SoftwareApplication', position: 7, name: 'Perfect PMS', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Windows', description: 'Automated production line integration, PLC synchronization, and dispatch reconciliation.' },
        { '@type': 'SoftwareApplication', position: 8, name: 'Perfect Verifier', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Embedded', description: 'Inline machine vision pokayoke inspection and automated barcode grading.' },
        { '@type': 'SoftwareApplication', position: 9, name: 'Computer Vision System', applicationCategory: 'BusinessApplication', operatingSystem: 'Linux, Windows, Edge AI', description: 'AI/ML character engraving capture and real-time surface damage detection on moving conveyors.' }
      ]
    };
    out = out.replace(/<\/head>/i, `<script type="application/ld+json">${JSON.stringify(swSchema)}</script></head>`);
  }
  if (routeKey.startsWith('software/')) {
    const swSlug = routeKey.replace(/^software\//, '');
    const sw = SOFTWARE_CATALOG.find((item) => item.slug === swSlug);
    if (sw) {
      const appSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: sw.name,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Android, Windows',
        url: `${BASE_URL}/software/${sw.slug}`,
        image: `${BASE_URL}${sw.image}`,
        description: sw.metaDescription,
        publisher: {
          '@type': 'Organization',
          name: 'Archery Technocrats Private Limited',
          url: `${BASE_URL}/`
        }
      };
      out = out.replace(/<\/head>/i, `<script type="application/ld+json">${JSON.stringify(appSchema)}</script></head>`);
    }
  }
  if (routeKey.startsWith('blog/')) {
    const blogSlug = routeKey.replace(/^blog\//, '');
    const post = BLOG_POSTS.find((item) => item.slug === blogSlug);
    if (post) {
      const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.seoDescription,
        image: [`${BASE_URL}${post.coverImage}`],
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        author: {
          '@type': 'Organization',
          name: post.author?.name || 'Archery Technocrats Editorial Team',
          url: `${BASE_URL}/`
        },
        publisher: {
          '@type': 'Organization',
          name: 'Archery Technocrats Private Limited',
          url: `${BASE_URL}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/og-image.png`
          }
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/${post.slug}`
        }
      };
      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: `${BASE_URL}/blog/${post.slug}` }
        ]
      };
      out = out.replace(
        /<\/head>/i,
        `<script type="application/ld+json">${JSON.stringify(articleSchema)}</script><script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script></head>`
      );
    }
  }
  out = injectPrerenderedBody(out, renderedHtml);

  return out;
};

const distIndex = path.join('dist', 'index.html');
const ssrEntry = path.resolve('dist-ssr', 'entry-prerender.js');

async function run() {
  if (!fs.existsSync(distIndex)) return;

  if (typeof globalThis.localStorage === 'undefined') {
    globalThis.localStorage = {
      getItem: () => null,
      setItem: () => { },
      removeItem: () => { },
      clear: () => { }
    };
  }

  let renderRoute = null;
  if (fs.existsSync(ssrEntry)) {
    const mod = await import(pathToFileURL(ssrEntry).href);
    renderRoute = mod.renderRoute;
  }

  const baseHtml = fs.readFileSync(distIndex, 'utf8');

  // Prerender root route '/'
  const rootRendered = renderRoute ? await renderRoute('/') : '';
  const rootHtml = injectPrerenderedBody(baseHtml, rootRendered);
  fs.writeFileSync(distIndex, rootHtml);

  const routes = Object.keys(ROUTE_META);
  for (const route of routes) {
    const routeDir = path.join('dist', route);
    if (!fs.existsSync(routeDir)) {
      fs.mkdirSync(routeDir, { recursive: true });
    }
    const rendered = renderRoute ? await renderRoute(`/${route}`) : '';
    fs.writeFileSync(path.join(routeDir, 'index.html'), injectRouteSeo(baseHtml, route, rendered));
  }

  // Generate noindex SPA entry shells for /admin and /login so static hosts never 404 them
  const adminShellHtml = baseHtml
    .replace(/<script>[\s\S]*?GTM-5QM65T27[\s\S]*?<\/script>/i, '')
    .replace(/<title>[\s\S]*?<\/title>/i, '<title>ATPL Admin | Archery Technocrats</title>')
    .replace(/<meta\s+name="robots"\s+content="[^"]*"/i, '<meta name="robots" content="noindex, nofollow"');
  for (const adminRoute of ['admin', 'login']) {
    const dir = path.join('dist', adminRoute);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(path.join(dir, 'index.html'), adminShellHtml);
  }

  if (fs.existsSync('dist-ssr')) {
    fs.rmSync('dist-ssr', { recursive: true, force: true });
  }

  const redirectsSrc = path.join('public', '_redirects');
  const redirectsDist = path.join('dist', '_redirects');
  if (fs.existsSync(redirectsSrc)) {
    fs.copyFileSync(redirectsSrc, redirectsDist);
  }

  // Generate clean 404.html so mistyped URLs return a real HTTP 404 instead of soft-200
  const notFoundHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page Not Found (404) | Archery Technocrats (ATPL Group)</title>
  <meta name="robots" content="noindex, follow" />
  <style>
    body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f8fafc;color:#0f172a;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:24px;text-align:center}
    .card{max-width:480px;background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:36px 28px;box-shadow:0 16px 40px rgba(15,23,42,.08)}
    h1{margin:0 0 8px;font-size:2rem;font-weight:800;color:#0071ba}
    p{margin:0 0 24px;color:#475569;line-height:1.6}
    .links{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
    a{display:inline-block;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:700;font-size:.9rem;background:#0071ba;color:#fff}
    a.sec{background:#eff6ff;color:#0071ba;border:1px solid #bfdbfe}
  </style>
</head>
<body>
  <main class="card">
    <h1>404 — Page Not Found</h1>
    <p>The page you requested does not exist or has moved. Explore our industrial automation platforms below.</p>
    <nav class="links">
      <a href="/">Go to Home</a>
      <a class="sec" href="/hardware">Hardware</a>
      <a class="sec" href="/software">Software</a>
      <a class="sec" href="/contact">Contact Us</a>
    </nav>
  </main>
</body>
</html>`;
  fs.writeFileSync(path.join('dist', '404.html'), notFoundHtml);

  console.log(`✓ Prerendered & generated ${routes.length + 1} crawlable static SEO HTML routes, 404.html, and copied _redirects.`);
}

run().catch((err) => {
  console.error('Route generation failed:', err);
  process.exit(1);
});
