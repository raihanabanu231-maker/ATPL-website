# ATPL Website — Phase 0 Audit Report

**Project**: Archery Technocrats Private Limited (ATPL Group) — React 18 + Vite Web Platform  
**Environment Checked**: `http://localhost:5180` (Vite dev server) + `http://localhost:5000` (Express backend API)  
**Scope Audited**: `75` source files (`src/`), `905` static public assets (`public/`), `12` frontend routes via headless Chrome CDP + static code/asset scanner.

---

## 1. Runtime & Headless Browser Console Findings (`localhost:5180`)

All 12 active SPA routes (`/`, `/hardware`, `/software`, `/customers`, `/partners`, `/why-atpl`, `/demos`, `/solutions`, `/services`, `/about`, `/contact`, `/insights`) returned HTTP `200`, rendered unique `<title>` and `<h1>` elements, had zero horizontal overflow (`scrollWidth: 750`, `innerWidth: 758`), and reported zero uncaught JavaScript `console.error`, `Runtime.exceptionThrown`, or failed local HTTP requests (`failedLocalRequests: []`) on initial load.

### Issues Detected
1. **Broken HTML Document Structure (`index.html:89-91`) — High Severity**
   - **Root Cause**: Closing `</head>` and opening `<body>` tags are missing between the JSON-LD `<script>` tag (`index.html:89`) and `<div id="root">` (`index.html:91`), while `</body>` appears at `index.html:107`. Browsers silently auto-recover this, which risks inconsistent metadata parsing and FOUC.
   - **Planned Fix (Phase 2 / Phase 6)**: Insert explicit `</head>\n<body>` directly before `<div id="root">` in `index.html`.
2. **Deprecated Mobile Meta Tag Warning (All 12 Routes) — Low Severity**
   - **Console Output**: `<meta name="apple-mobile-web-app-capable" content="yes"> is deprecated. Please include <meta name="mobile-web-app-capable" content="yes">`
   - **Root Cause**: `index.html:13` declares `apple-mobile-web-app-capable` without `mobile-web-app-capable`.
   - **Planned Fix (Phase 2)**: Keep or update alongside `<meta name="mobile-web-app-capable" content="yes" />`.
3. **Backend PostgreSQL Fallback Notice (`npm run server`) — Informational**
   - **Log**: `PostgreSQL initialization warning (using local in-memory fallback): Error connecting to database: TypeError: fetch failed`
   - **Root Cause**: Local environment runs without external PostgreSQL credentials, falling back cleanly to in-memory storage.

---

## 2. Phase 1 Content Audit & Compliance Findings

| # | Issue | Root Cause / Exact Locations | Planned Fix (Phase 1) |
| :--- | :--- | :--- | :--- |
| C1 | **Conflicting Plant Count (`200+` vs `250+`)** | `src/config/stats.js` unifies several views on `250+`, while hardcoded `200+` still remains in `src/pages/AboutView.jsx:435`, `src/pages/SolutionsView.jsx:634`, `src/data/seedInsightsPosts.js:374,389`, and hardcoded `250+` remains in `src/components/sections/Archie3DRobotSection.jsx:127`. `35+` / `99.98%` / `99.99%` / `<8ms` / `14M+` also appear across `59` non-`stats.js` lines (`AdminInsightsManager`, `SalesforceCustomerStories`, `FactoryBlueprintMap`, `ProximityScaleGrid`, `LeadModal`, `SolutionsView`, `TermsView`, `SoftwareView`, `AboutView`, `stationsData.js`, `parallaxProducts.js`, `initialAdminData.js`). | Ask stakeholder to confirm `200+` vs `250+`, set `ATPL_STATS` in `src/config/stats.js`, and replace all remaining hardcoded copies across `src/`. |
| C2 | **Product Naming & Trademark Inconsistencies (`74` occurrences)** | Variations include `perfectflow360` (`Footer.jsx:256`, `AdminLogin.jsx:338,368`, `SoftwareView.jsx:109,358`), `PERFECT WAREHOUSE` / `Perfect Warehouse` instead of `Perfect Store™` (`SalesforceCustomerStories.tsx:33,118,128,136,142,226`, `stationsData.js:11,33`, `DigitalTwinDemosView.jsx:72,80`, `SoftwareView.jsx:159,179,284,384`, `SearchModal.jsx:52`, `FactoryBlueprintMap.jsx:59`, `ProximityScaleGrid.jsx:100,101`), `Perfect Edge MDM™` spaced vs `PerfectEdge MDM™` (`DigitalTwinDemosView.jsx:184,192`, `SoftwareView.jsx:37,47,57,281`), `Perfect vision` / `Perfect Vision` (`SoftwareView.jsx:506`, `seedInsightsPosts.js:257`), and inconsistent uppercase vs Title Case `™` marks. | Standardize every UI/data string to exact canonical names (`PerfectEdge MDM™`, `Perfect Labeler™`, `Perfect Flow 360™`, `Perfect Audit™`, `Perfect Store™`, `Perfect Trace™`, `Perfect Vision AI™`, `Perfect PMS™`, `Perfect Maintenance™`). |
| C3 | **Internal Priority Tags Left in Software UI** | `src/pages/SoftwareView.jsx:281-282` still renders `★ PERFECTEDGE MDM [PRIORITY #1]` and `★ PERFECT LABELER [PRIORITY #2]` on filter buttons (footer tags were already removed). | Remove `[PRIORITY #1]` / `[PRIORITY #2]` and `★` priority markers from user-facing buttons. |
| C4 | **Unexplained Industrial Jargon Across Pages** | Acronyms appear without a plain-English first-occurrence explanation per page: `AIDC` (`51` hits), `MDM` (`51`), `DPM` (`50`), `RAIN RFID` (`31`), `MES` (`23`), `OEE` (`19`), `SCADA` (`5`), `CMMS` (`1`). | Add a concise plain-English one-line definition on first appearance of each term on each route. |
| C5 | **Long Multi-Clause Headlines & Multiple Competing CTAs** | Several page heroes and section headers exceed ~8 words or display multiple stacked buttons alongside video/brochure links (`HomeView.jsx`, `WhyAtplView.jsx`, `ServicesView.jsx`, `SolutionsView.jsx`). | Tighten hero headlines to ~8 words + 1 supporting sentence and 1 primary CTA per screen. |
| C6 | **Unverified Claims Without Code Comments (`89` hits) & Ungated Customer Logos** | Claims such as `99.98%`, `99.99%`, `<8ms`, `Gold Partner (2021 Go-Getter Award)` (`PartnersView.jsx:30`, `ClientBrandLogos.jsx:506,531`, `LeadModal.jsx:1544`), `14M+` (`WhyAtplView.jsx:1502`), and `21 CFR Part 11` (`HomeView.jsx:44`, `PrivacyView.jsx:93`, `SolutionsView.jsx:81,90`, `WhyAtplView.jsx:480`, `Footer.jsx:348`, `MegaMenu.jsx:257,551`, `FactoryBlueprintMap.jsx:52`, `HardwareVideoMatrixGrid.jsx:438`) lack `// CONTENT_TODO:` comments or verification flags. Customer logo lists (`src/data/realClientsData.js`, `src/components/customers/SalesforceCustomerTopBanner.jsx` — including `ABB`, `Bosch`, `Schneider Electric`, `Tata Motors`, `Dell`, `Pegatron`) render unconditionally with no `approved: true` gate. | Keep claims intact, annotate each unverified occurrence with `// CONTENT_TODO:`, list all in `CONTENT_TODO.md`, and add an `approved` boolean flag in logo data so unapproved logos do not render publicly until flipped to `approved: true`. |
| C7 | **Unclear ATPL-Engineered vs Partner-Supplied Hardware Labeling** | `src/components/hardware/HardwareVideoMatrixGrid.jsx:242,448` (`HID Fargo / ATPL`, `Bradma / ATPL Heavy`) and Honeywell/Zebra products blend OEM and ATPL names without distinct attribution badges. | Add explicit `"ATPL-Engineered"` vs `"Partner-Supplied & Integrated (Honeywell / Zebra / HID Fargo / Bradma)"` badges across Hardware & Partners pages. |
| C8 | **Missing Required Trust & Procurement Sections** | No dedicated `"How buying works"` 6-step flow (enquiry, site study, demo, quote, deployment, support), unified FAQ/Support SLA matrix on buyer routes, clear Certifications status block (`ISO 9001:2015` & `21 CFR Part 11` pending proof), or uniform `Problem -> Solution -> Measured Result` case-study card structure across routes. | Build cleanly structured placeholder sections (`HowBuyingWorks`, `CertificationsBar`, `FaqSlaSection`, `CaseStudyTemplate`) marked for final stakeholder sign-off. |

---

## 3. Phase 2 Bug, Accessibility, Visual & Performance Audit

### Already Resolved in Pre-Audit Bug Pass (Keep & Verify)
- Footer `(Priority #1)` / `(Priority #2)` labels removed (`Footer.jsx`).
- `% PAGE` HUD (`ScrollTelemetryHUD`) unmounted (`App.jsx`).
- Blank Home testimonial card root cause (nested `<AnimatePresence mode="wait">` + unguarded parallel arrays) resolved with `HOME_TESTIMONIALS[0]` fallback (`HomeView.jsx`).
- Route loading replaced full-page spinner with in-layout `ViewLoadingFallback` shimmer + `routePreload.js` hover/focus preloading (`App.jsx`, `Navbar.jsx`, `MegaMenu.jsx`, `Footer.jsx`).
- `AnimatedTabs` active label contrast and `SoftwareView` 3D card overlap/clipping initial fix applied.
- `WhyAtplView` video card overlay updated to solid `Request a Demo` button and high-contrast `rgba(6, 13, 28, 0.92)` panel.

### Remaining Phase 2–6 Bugs & Technical Debt to Fix
1. **Home Testimonials Keyboard Controls Missing (`src/pages/HomeView.jsx`)**
   - Testimonial carousel was fixed to avoid blank cards, but still needs full keyboard controls (`ArrowLeft` / `ArrowRight`, `aria-live="polite"`, pause on focus).
2. **Software Carousel Keyboard Arrows & Swipe Support Missing (`src/pages/SoftwareView.jsx`)**
   - Active tab contrast & clipping were patched, but carousel container needs `ArrowLeft`/`ArrowRight` keyboard navigation and horizontal touch/pointer swipe gestures.
3. **Hardware Video Hook Standardization & Threshold (`src/components/hardware/HardwareVideoMatrixGrid.jsx`)**
   - Uses inline `IntersectionObserver` (`threshold: 0.15`) inside `TurntableVideoPlayer` instead of a dedicated reusable `src/hooks/useAutoPlayOnView.js` hook at `threshold: 0.4`. Need to verify all grid `<video>` elements consistently enforce `preload="none"`, `muted`, `loop`, `playsInline`, and poster images, and keep 360 rotation lightweight without decoding 20 streams simultaneously.
4. **Partners 3D Ring Usability & Theme Contrast Mismatch (`src/pages/PartnersView.jsx`)**
   - `Auto-spinning 3D Ring` hint at lines `661-663` uses small low-contrast `13px #64748b` text, pointer-only drag/pause without keyboard Left/Right/Space controls, and dark `#08142a` / `#22d3ee` filter chips at lines `538-575` jarring against the white/light page background.
5. **Lenis + Native Smooth Scroll Conflict (`src/index.css` vs `src/components/layout/SmoothScrollProvider.jsx`)**
   - CSS `html { scroll-behavior: smooth; }` conflicts with `Lenis` wheel interpolation (`SmoothScrollProvider`), causing anchor jumps and scroll stutter.
6. **Mixed Light vs Leftover Dark Styling Across Pages**
   - Sections in `SalesforceCustomerTopBanner.jsx` (`#050b16` / `#081329` ticker), `PartnersView.jsx` (dark ring controls on light background), and `WhyAtplView.jsx` create abrupt light/dark jumps outside a deliberate **"Living Factory"** section rhythm.
7. **Media Payload Weight (`public/assets/videos/` & `public/`)**
   - `22` files in `public/` exceed `2 MB` each (`public/assets/videos/mobility_cold_storage_360.mp4` at `4.56 MB`, `uv_laser_360.mp4` at `4.42 MB`, `ATPL_Smart_Factory_Overview_2026.pdf` at `4.30 MB`, plus 18 additional `2.1–4.2 MB` `.mp4` assets). Phase 6 will target compressed WebM/MP4 + lazy loading + lightweight 360/canvas optimization for Lighthouse Performance 90+.
8. **Dynamic Route Open Graph / Meta Coverage (`src/utils/seoManager.js` + `src/data/initialSEOData.js`)**
   - Client-side `seoManager.js` updates document meta after hydration; Phases 4–6 will verify every route updates `<title>`, `<meta name="description">`, canonical link, and `og:title` / `og:description` / `og:url` cleanly.
9. **Static Scanner False Positives Verified Clean**
   - `missingAlts`: `0` (`<img>` tags checked across `src/` all include `alt=`).
   - `missingAssets` reported `/assets/videos/` and `/assets/videos/posters/` at `HardwareVideoMatrixGrid.jsx:619` because dynamic template strings concatenate base prefixes at runtime; verified `robots.txt` and `sitemap.xml` exist in `public/`.
