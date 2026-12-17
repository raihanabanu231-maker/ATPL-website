import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const BASE_URL = 'https://atplgroup.com';

const ROUTE_META = {
  software: {
    title: 'Enterprise Software Suite | WMS, MDM & Labeler | ATPL Group',
    description: 'Deploy PerfectEdge MDM, Perfect Labeler, Perfect Store WMS, Perfect Trace GS1 Serialization, Perfect Flow 360, and Vision AI with native SAP & Oracle integration.',
    keywords: 'PerfectEdge MDM, Perfect Labeler, Warehouse Management System WMS, GS1 Serialization, Perfect Flow 360, ATPL Software',
    h1: 'Enterprise Shopfloor Software Suites: WMS, MDM & Serialization'
  },
  hardware: {
    title: 'Enterprise AIDC, Barcode & RFID Hardware | ATPL Group',
    description: 'ATPL-engineered UHF RFID dock portals, DPM vision imagers, industrial barcode printers, and rugged mobile computers from Honeywell, Zebra, TSC, and HID Fargo.',
    keywords: 'Industrial Barcode Scanners, UHF RFID Portals, Barcode Printers, Honeywell Mobile Computers, Zebra RFID, TSC Printers',
    h1: 'Enterprise AIDC, Barcode & RFID Hardware'
  },
  partners: {
    title: 'Technology Partners & OEM Alliances | ATPL Group',
    description: 'Certified integration and distribution partnerships with Honeywell, Zebra, TSC Printronix, Datalogic, Newland, CipherLab, Advantech, Axis, SOTI, Telesis, and GS1 India.',
    keywords: 'Honeywell Gold Partner, Zebra Partner, TSC Printronix, Datalogic, SOTI MDM, GS1 India',
    h1: 'Technology Partners for Industrial Automation'
  },
  customers: {
    title: 'Enterprise Customers & Plant Deployments | ATPL Group',
    description: 'Trusted by 250+ Tier-1 manufacturing plants across Automotive, EV, Pharmaceuticals, Electronics, and 3PL Logistics.',
    keywords: 'ATPL Customers, Tier-1 Manufacturing Automation, Automotive Traceability, Pharma Serialization',
    h1: 'Enterprise Customers & Manufacturing Deployments'
  },
  'factory-tour': {
    title: 'Interactive Smart Factory Tour | ATPL Group',
    description: 'Explore ATPL smart factory stations spanning inbound RFID gates, inline print-and-apply labeling, vision inspection, and automated dispatch.',
    keywords: 'Smart Factory Tour, Shopfloor Automation, RFID Gate, Vision QC',
    h1: 'Interactive Smart Factory Tour'
  },
  services: {
    title: 'AMC, Field Engineering & Integration Services | ATPL Group',
    description: '24/7 Annual Maintenance Contracts (AMC), rapid field engineer dispatch across Chennai, Hosur & Madurai, and turnkey SAP/Oracle shopfloor integration.',
    keywords: 'Industrial AMC Support, Field Engineering SLA, SAP Oracle Shopfloor Integration',
    h1: 'Enterprise Field Service, AMC & Integration'
  },
  resources: {
    title: 'Technical Resources & Documentation | ATPL Group',
    description: 'Download ATPL architecture briefs, RFID deployment guides, and compliance checklists for manufacturing automation.',
    keywords: 'AIDC Resources, RFID Implementation Guide, GS1 Compliance',
    h1: 'Technical Resources & Architecture Briefs'
  },
  demos: {
    title: '3D Digital Twin & Product Demos | ATPL Group',
    description: 'Interactive 3D demonstrations of ATPL RFID portals, barcode verification stations, and warehouse automation workflows.',
    keywords: '3D Factory Digital Twin, RFID Portal Demo, Automation Simulation',
    h1: '3D Digital Twin & Automation Demos'
  },
  insights: {
    title: 'Engineering Insights & Plant Teardowns | ATPL Group',
    description: 'Deep-dive technical case studies on sub-8ms EV battery traceability, 1,400+ tags/sec UHF RFID portals, TensorRT vision inspection, and 21 CFR Part 11 labeling.',
    keywords: 'Factory Automation Case Studies, EV Battery Traceability, TensorRT Vision AI, UHF RFID Portals',
    h1: 'Engineering Insights & Plant Teardowns'
  },
  'insights/sub-8ms-battery-cell-traceability-ola-futurefactory': {
    title: 'Sub-8ms EV Battery Cell Traceability | ATPL Insights',
    description: 'Architectural teardown of high-speed Direct Part Marking (DPM) laser verification and real-time MES traceability for EV battery pack lines.',
    keywords: 'EV Battery Traceability, DPM Barcode Reading, Sub-8ms Vision',
    h1: 'Sub-8ms Battery Cell Traceability Architecture'
  },
  'insights/decoding-1400-tags-second-high-density-dock-portals': {
    title: 'Decoding 1,400+ Tags/Sec at High-Density RFID Dock Portals | ATPL Insights',
    description: 'RF isolation, phase-array antenna tuning, and edge filtering for zero-crosstalk pallet verification at high-speed dispatch docks.',
    keywords: 'UHF RFID Dock Portal, High-Density RFID Reading, Pallet Traceability',
    h1: 'Decoding 1,400+ Tags/Sec at High-Density Dock Portals'
  },
  'insights/edge-tensorrt-vision-microscopic-casting-flaws-sundram-fasteners': {
    title: 'Edge TensorRT Vision for Microscopic Casting Flaws | ATPL Insights',
    description: 'Sub-10ms AI/ML pokayoke defect detection on high-speed automotive fastener and cast-metal production lines.',
    keywords: 'Edge TensorRT Vision, AI Defect Detection, Pokayoke Inspection',
    h1: 'Edge TensorRT Vision for Microscopic Casting Flaws'
  },
  'insights/warehouse-4-0-dynamic-3d-bin-heatmaps-autonomous-fifo-proconnect': {
    title: 'Warehouse 4.0: Dynamic 3D Bin Heatmaps & Autonomous FIFO | ATPL Insights',
    description: 'Real-time slotting optimization, scanner-guided picking, and automated ERP synchronization with Perfect Store WMS.',
    keywords: 'Warehouse 4.0, 3D Bin Heatmaps, FIFO WMS, SAP Integration',
    h1: 'Warehouse 4.0: Dynamic 3D Bin Heatmaps & Autonomous FIFO'
  },
  'insights/21-cfr-part-11-cloud-labeling-200-industrial-printers': {
    title: '21 CFR Part 11 Cloud Labeling Across 200+ Industrial Printers | ATPL Insights',
    description: 'Centralized browser-based label governance, electronic signatures, and zero per-printer licensing with Perfect Labeler.',
    keywords: '21 CFR Part 11 Labeling, Cloud Label Printing, Perfect Labeler',
    h1: '21 CFR Part 11 Cloud Labeling Across 200+ Industrial Printers'
  },
  'why-atpl': {
    title: 'Why Choose ATPL | Archery Technocrats Private Limited',
    description: 'Compare ATPL software suites and engineered hardware integration against legacy systems—zero per-printer fees, native ERP sync, and direct engineering support.',
    keywords: 'Why ATPL, Perfect Labeler vs Legacy, Enterprise AIDC Integrator',
    h1: 'Why Choose Archery Technocrats (ATPL)'
  },
  about: {
    title: 'About Archery Technocrats (ATPL) | Industrial Automation & AIDC',
    description: 'Founded by engineers with 35+ years of combined experience, ATPL delivers smart factory automation, AIDC hardware, and enterprise software across Chennai, Hosur & Madurai.',
    keywords: 'About Archery Technocrats, ATPL Chennai Hosur Madurai, Industrial Automation India',
    h1: 'About Archery Technocrats Private Limited'
  },
  contact: {
    title: 'Contact ATPL Group | Chennai, Hosur & Madurai Engineering Hubs',
    description: 'Send an enquiry to Archery Technocrats for barcode printers, RFID portals, WMS software, or AMC support across Chennai, Hosur, and Madurai.',
    keywords: 'Contact Archery Technocrats, ATPL Chennai Office, ATPL Hosur Branch, ATPL Madurai Branch',
    h1: 'Contact Archery Technocrats'
  },
  privacy: {
    title: 'Privacy Policy & 21 CFR Part 11 Security | ATPL Group',
    description: 'Data privacy, enterprise security controls, and 21 CFR Part 11 compliance commitments for Archery Technocrats Private Limited.',
    keywords: 'ATPL Privacy Policy, 21 CFR Part 11 Security',
    h1: 'Privacy Policy & Enterprise Security'
  },
  terms: {
    title: 'Terms of Service | ATPL Group',
    description: 'Terms of Service governing the use of Archery Technocrats websites, software portals, and industrial automation solutions.',
    keywords: 'ATPL Terms of Service',
    h1: 'Terms of Service'
  }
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
  <a href="/about">About Us</a> |
  <a href="/contact">Contact Us</a> |
  <a href="/insights">Insights</a>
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
  out = out.replace(/<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:url" content="${canonical}">`);
  out = out.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${safeTitle}">`);
  out = out.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${safeDesc}">`);
  out = injectPrerenderedBody(out, renderedHtml);

  const noscriptBlock = `<noscript><main style="max-width:960px;margin:2rem auto;padding:1rem;font-family:system-ui,sans-serif"><h1>${escapeHtml(meta.h1)}</h1><p>${safeDesc}</p>${buildNoscriptNav()}</main></noscript>`;
  out = out.replace(/<\/body>/i, `${noscriptBlock}</body>`);

  return out;
};

const distIndex = path.join('dist', 'index.html');
const ssrEntry = path.resolve('dist-ssr', 'entry-prerender.js');

async function run() {
  if (!fs.existsSync(distIndex)) return;

  if (typeof globalThis.localStorage === 'undefined') {
    globalThis.localStorage = {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
      clear: () => {}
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
  const rootNoscript = `<noscript><main style="max-width:960px;margin:2rem auto;padding:1rem;font-family:system-ui,sans-serif"><h1>Factory Automation Built for Real Shop Floors</h1><p>Archery Technocrats engineers smart factory automation, RFID tracking systems, warehouse management software (WMS), and enterprise AIDC hardware.</p>${buildNoscriptNav()}</main></noscript>`;
  const rootHtml = injectPrerenderedBody(baseHtml, rootRendered).replace(/<\/body>/i, `${rootNoscript}</body>`);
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
