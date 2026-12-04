# Content Verification & Asset TODOs

All items listed below are preserved in code and marked with inline `// CONTENT_TODO:` comments so existing business messaging, routes, and portal links remain intact while awaiting stakeholder confirmation, legal sign-off, or test bench citations.

---

## 1. Stakeholder Decision Needed First: Conflicting Plant Count (`200+` vs `250+`)
- **`src/config/stats.js`** (`ATPL_STATS.plants`): The codebase mixes **`200+`**, **`250+`**, and **`500+`** deployments across pages:
  - Still hardcoded `200+`: `src/pages/AboutView.jsx:435`, `src/pages/SolutionsView.jsx:634`, `src/data/seedInsightsPosts.js:374,389`
  - Still hardcoded `250+`: `src/components/sections/Archie3DRobotSection.jsx:127`
  - Wired to `ATPL_STATS.plants` (`250+` temporary default): `HomeView.jsx`, `WhyAtplView.jsx`, `AboutView.jsx`, `Navbar.jsx`, `MegaMenu.jsx`, `live-metrics-ribbon.jsx`, `AtplSplitComparison.jsx`
- **Action Required**: Confirm whether **`200+`** or **`250+`** is the verified plant count so `src/config/stats.js` becomes the single source of truth everywhere.

---

## 2. Unverified Performance, Telemetry & Award Claims
- **`0.00%` Defect Escape Rate / Zero Escape (`0 PPM`)**:
  - `src/pages/WhyAtplView.jsx`, `src/components/sections/AtplSplitComparison.jsx`, `src/pages/SolutionsView.jsx:74`
  - **Action**: Supply audited QA test report or label explicitly as a target/illustrative benchmark.
- **`14M+` Parts Verified (`14,000,000+`)**:
  - `src/pages/WhyAtplView.jsx:1502`
  - **Action**: Confirm verified plant inspection volume and timeframe.
- **`99.98%` / `99.985%` / `99.99%` Accuracy, Uptime & Read-Rate Claims**:
  - `src/config/stats.js`, `src/components/ui/live-metrics-ribbon.jsx`, `src/components/customers/SalesforceCustomerStories.tsx`, `src/components/hardware/HardwareVideoMatrixGrid.jsx:543`, `src/components/layout/MegaMenu.jsx`, `src/components/overlays/LeadModal.jsx:1228`, `src/components/sections/FactoryBlueprintMap.jsx`, `src/components/sections/ProximityScaleGrid.jsx`, `src/components/shared/ClientBrandLogos.jsx:78`, `src/data/initialAdminData.js`, `src/data/parallaxProducts.js:69`, `src/data/stationsData.js`, `src/pages/AboutView.jsx`, `src/pages/SolutionsView.jsx`, `src/pages/TermsView.jsx:98`.
  - **Action**: Confirm SLA guarantee terms (`TermsView.jsx`) vs bench test benchmarks vs illustrative customer KPIs.
- **Latency & Speed Claims (`< 8ms` / `5.8 ms` / `48ms` / `1,200+ tags/sec`)**:
  - `src/config/stats.js`, `src/pages/SoftwareView.jsx:698`, `src/pages/SolutionsView.jsx:65`, `src/pages/WhyAtplView.jsx`, `src/pages/DigitalTwinDemosView.jsx`.
  - **Action**: Provide hardware datasheet / bench reference or mark as illustrative telemetry.
- **`"Live Verified"` Status Badges**:
  - `src/components/ui/live-metrics-ribbon.jsx`
  - **Action**: Confirm replacement label (e.g., `"Plant Benchmark"` or `"Illustrative Telemetry"`) unless wired to live telemetry API.
- **`Gold Partner (2021 Go-Getter Award)` / `Honeywell Gold Partner`**:
  - `src/pages/PartnersView.jsx:30`, `src/components/shared/ClientBrandLogos.jsx:506,531`, `src/components/overlays/LeadModal.jsx:1544`, `src/data/initialAdminData.js:251`.
  - **Action**: Verify certificate/award year & partner tier renewal status.
- **`18% OEE uplift`**:
  - `src/components/layout/MegaMenu.jsx:580` — attach customer case-study evidence.

---

## 3. Compliance & Certification Verification
- **`ISO 9001:2015`**: Currently referenced in `HomeView.jsx:218`, `MegaMenu.jsx:572`, `Footer.jsx:349`, `ServicesView.jsx:145`, `SoftwareView.jsx:465`, `PrivacyView.jsx:93,128`, `AdminLogin.jsx:386`. Please share certificate number & scope for the verified Certifications block.
- **`21 CFR Part 11`**: Currently referenced in `HomeView.jsx:44`, `MegaMenu.jsx:257,551`, `Footer.jsx:348`, `SolutionsView.jsx:81,90`, `WhyAtplView.jsx:480`, `HardwareVideoMatrixGrid.jsx:438`, `FactoryBlueprintMap.jsx:52`, `PrivacyView.jsx:93`, `AdminSEOManager.jsx:67`. Display publicly only if validated compliance documentation is confirmed.

---

## 4. Customer Logos, Quotes & Case Studies (Approval Required)
- **Customer Logos (`src/data/realClientsData.js`, `src/components/customers/SalesforceCustomerTopBanner.jsx`, `src/components/shared/ClientBrandLogos.jsx`)**:
  - Specific enterprise brands highlighted (`ABB`, `Bosch`, `Schneider Electric`, `Tata Motors`, `Dell`, `Pegatron`, plus `Ola Electric`, `Apollo Tyres`, `Hindustan Unilever`, `Caplin Point`, `Dixon Technologies`, `Larsen & Toubro`, `Hatsun Agro`, `ArcelorMittal`, `BEL`) need written permission (`approved: true` in data). In Phase 1, logos will be gated by `approved: true`.
- **Customer Case Studies & Home Testimonials (`src/components/customers/SalesforceCustomerStories.tsx`, `src/pages/HomeView.jsx`)**:
  - Replace illustrative metrics and generic roles (`Operations & QA Lead`, `VP Regulatory Compliance`) with verified **Problem -> Solution -> Measured Result** customer stories and approved attribution.

---

## 5. Missing Business Content & Media Assets Needed
- **How Buying Works (6-step procurement flow)**: Confirm exact wording/timelines for *Enquiry -> Site Study -> Demo -> Quote -> Deployment -> AMC Support*.
- **FAQ, Support & AMC SLA Terms**: Confirm standard response/resolution SLAs per support tier before publishing final binding numbers.
- **Factory Photography & Product Media**: High-resolution shop-floor photography, real deployment photos, compressed `.webm`/`.mp4` hardware 360 turntable assets (currently `21` videos are `2.12–4.56 MB` each), and an updated company brochure (`public/ATPL_Smart_Factory_Overview_2026.pdf`, `4.30 MB`).
