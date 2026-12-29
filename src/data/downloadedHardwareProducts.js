// Downloaded Honeywell / Brady hardware product catalog (optimized WebP assets in /assets/images/hardware/)
export const DOWNLOADED_HARDWARE_PRODUCTS = [
  // =========================================================================
  // SCANNERS (12 handheld / presentation / wearable models)
  // =========================================================================
  {
    id: 'img-hw-voyager-1470g',
    title: 'Honeywell Voyager XP 1470g',
    subtitle: 'Corded 1D/2D area-imaging scanner built for fast, accurate reading of damaged, poorly printed, and mobile screen barcodes.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Honeywell / Brady',
    accentColor: '#0071ba',
    badgeText: 'Corded 1D / 2D',
    videoUrl: '/assets/videos/voyager_1470g_360.mp4',
    imageUrl: '/assets/images/hardware/voyager-1470g/voyager-1470g-1.webp',
    gallery: [
      '/assets/images/hardware/voyager-1470g/voyager-1470g-1.webp',
      '/assets/images/hardware/voyager-1470g/voyager-1470g-2.webp'
    ],
    tags: ['Voyager 1470g', 'Corded 2D scanner', 'Retail & dispatch', 'Damaged barcode decode'],
    specs: [
      { label: 'Drop Spec', val: 1.8, suffix: 'm (30x)' },
      { label: 'Tumble Spec', val: 1000, suffix: ' @ 0.5m' },
      { label: 'Ingress Protect', val: 40, prefix: 'IP', suffix: '' },
      { label: 'Warranty', val: 5, suffix: ' yrs' }
    ],
    blueprint: {
      controller: '1040 x 720 High-Accuracy 2D Area Image Sensor',
      connectivity: 'USB, Keyboard Wedge, RS-232, IBM 46xx (RS485)',
      protocols: '1D, PDF417, 2D, DotCode, GS1 DataBar, Mobile Screen Codes',
      roiMetric: 'Eliminates manual keying delays at billing and packing benches'
    }
  },
  {
    id: 'img-hw-voyager-1472g',
    title: 'Honeywell Voyager XP 1472g',
    subtitle: 'Cordless Bluetooth 1D/2D scanner with charging base offering extended 30m range and full-shift battery performance.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Honeywell / Brady',
    accentColor: '#0071ba',
    badgeText: 'Cordless Bluetooth',
    videoUrl: '/assets/videos/voyager_1472g_360.mp4',
    imageUrl: '/assets/images/hardware/voyager-1472g/voyager-1472g-1.webp',
    gallery: [
      '/assets/images/hardware/voyager-1472g/voyager-1472g-1.webp',
      '/assets/images/hardware/voyager-1472g/voyager-1472g-2.webp',
      '/assets/images/hardware/voyager-1472g/voyager-1472g-3.webp',
      '/assets/images/hardware/voyager-1472g/voyager-1472g-4.webp'
    ],
    tags: ['Voyager 1472g', 'Wireless 2D scanner', 'Charging cradle', 'POS & warehousing'],
    specs: [
      { label: 'Bluetooth Range', val: 30, suffix: ' m' },
      { label: 'Battery Life', val: 14, suffix: ' hrs' },
      { label: 'Scans / Charge', val: 50000, suffix: '+' },
      { label: 'Drop Spec', val: 1.8, suffix: ' m' }
    ],
    blueprint: {
      controller: 'Voyager XP Area-Imaging Engine with Bluetooth 4.2 Radio',
      connectivity: 'Presentation Charge & Communication Base (USB / RS-232)',
      protocols: '1D, 2D, PDF417, DotCode, Digimarc, GS1 DataBar',
      roiMetric: 'Untethered scanning for bulky cartons and warehouse staging'
    }
  },
  {
    id: 'img-hw-xenon-ultra-1960g',
    title: 'Honeywell Xenon Ultra 1960g',
    subtitle: 'Next-generation corded 2D area-imaging scanner with green-dot aimer and superior snappiness on tough barcodes.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Honeywell',
    accentColor: '#0071ba',
    badgeText: 'Xenon Ultra Corded',
    videoUrl: '/assets/videos/xenon_ultra_1960g_360.mp4',
    imageUrl: '/assets/images/hardware/xenon-ultra-1960g/xenon-ultra-1960g-1.webp',
    gallery: [
      '/assets/images/hardware/xenon-ultra-1960g/xenon-ultra-1960g-1.webp',
      '/assets/images/hardware/xenon-ultra-1960g/xenon-ultra-1960g-2.webp',
      '/assets/images/hardware/xenon-ultra-1960g/xenon-ultra-1960g-3.webp',
      '/assets/images/hardware/xenon-ultra-1960g/xenon-ultra-1960g-4.webp'
    ],
    tags: ['Xenon Ultra 1960g', 'High-speed 2D', 'Green-dot aimer', 'IP52 rugged'],
    specs: [
      { label: 'Motion Tol', val: 4.0, suffix: ' m/s' },
      { label: 'Drop Spec', val: 1.8, suffix: 'm (50x)' },
      { label: 'Ingress Protect', val: 52, prefix: 'IP', suffix: '' },
      { label: 'Warranty', val: 5, suffix: ' yrs' }
    ],
    blueprint: {
      controller: 'Next-Gen Xenon Ultra Dual-Illumination 2D CMOS Imager',
      connectivity: 'USB, Keyboard Wedge, RS-232, RS485 Support for TGCS',
      protocols: 'Standard 1D, PDF, 2D, Postal, Digimarc, DOT Code, OCR',
      roiMetric: 'Boosts checkout and packing line throughput with instant first-pass reads'
    }
  },
  {
    id: 'img-hw-xenon-ultra-1960h',
    title: 'Honeywell Xenon Ultra 1960h',
    subtitle: 'Disinfectant-ready healthcare corded 2D scanner with quiet vibration feedback and precision aiming for clinical workflows.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Honeywell',
    accentColor: '#0ea5e9',
    badgeText: 'Healthcare Corded',
    videoUrl: '/assets/videos/xenon_ultra_1960h_360.mp4',
    imageUrl: '/assets/images/hardware/xenon-ultra-1960h/xenon-ultra-1960h-1.webp',
    gallery: [
      '/assets/images/hardware/xenon-ultra-1960h/xenon-ultra-1960h-1.webp',
      '/assets/images/hardware/xenon-ultra-1960h/xenon-ultra-1960h-2.webp',
      '/assets/images/hardware/xenon-ultra-1960h/xenon-ultra-1960h-3.webp'
    ],
    tags: ['Xenon Ultra 1960h', 'Healthcare scanner', 'Disinfectant-ready', 'Pharma & labs'],
    specs: [
      { label: 'Motion Tol', val: 4.0, suffix: ' m/s' },
      { label: 'Drop Spec', val: 1.8, suffix: ' m' },
      { label: 'Ingress Protect', val: 52, prefix: 'IP', suffix: '' },
      { label: 'Warranty', val: 5, suffix: ' yrs' }
    ],
    blueprint: {
      controller: 'Healthcare-Grade High-Density 2D CMOS Imager (Vibe + Silent Mode)',
      connectivity: 'Disinfectant-Ready Shielded USB / RS-232 Interface',
      protocols: 'GS1-128, UDI, Data Matrix, QR, 1D/2D Patient & Vial Barcodes',
      roiMetric: 'Ensures accurate medication, specimen, and pharma serialization tracking'
    }
  },
  {
    id: 'img-hw-xenon-ultra-1962h',
    title: 'Honeywell Xenon Ultra 1962h',
    subtitle: 'Cordless healthcare 2D scanner with contactless charging, battery status indicator, and antimicrobial disinfectant-ready housing.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Honeywell',
    accentColor: '#0ea5e9',
    badgeText: 'Healthcare Cordless',
    videoUrl: '/assets/videos/xenon_ultra_1962h_360.mp4',
    imageUrl: '/assets/images/hardware/xenon-ultra-1962h/xenon-ultra-1962h-1.webp',
    gallery: [
      '/assets/images/hardware/xenon-ultra-1962h/xenon-ultra-1962h-1.webp',
      '/assets/images/hardware/xenon-ultra-1962h/xenon-ultra-1962h-2.webp',
      '/assets/images/hardware/xenon-ultra-1962h/xenon-ultra-1962h-3.webp'
    ],
    tags: ['Xenon Ultra 1962h', 'Contactless charge', 'Healthcare cordless', 'Battery indicator'],
    specs: [
      { label: 'Motion Tol', val: 4.0, suffix: ' m/s' },
      { label: 'Drop Spec', val: 1.8, suffix: ' m' },
      { label: 'Ingress Protect', val: 52, prefix: 'IP', suffix: '' },
      { label: 'Warranty', val: 3, suffix: ' yrs' }
    ],
    blueprint: {
      controller: 'Disinfectant-Ready Cordless Healthcare 2D Imaging Engine',
      connectivity: 'Bluetooth v4.2 + Contactless Charging & Communication Base',
      protocols: 'UDI, GS1 DataMatrix, 1D/2D Clinical & Pharmacy Barcodes',
      roiMetric: 'Maximizes bedside and cleanroom mobility with zero exposed charging pins'
    }
  },
  {
    id: 'img-hw-vuquest-3320g',
    title: 'Honeywell Vuquest 3320g',
    subtitle: 'Compact, lightweight fixed-mount and hands-free 2D area-imaging scanner engineered for kiosks, OEM enclosures, and workcells.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Honeywell',
    accentColor: '#0071ba',
    badgeText: 'Compact OEM 2D',
    videoUrl: '',
    imageUrl: '/assets/images/hardware/vuquest-3320g/vuquest-3320g-1.webp',
    gallery: [
      '/assets/images/hardware/vuquest-3320g/vuquest-3320g-1.webp',
      '/assets/images/hardware/vuquest-3320g/vuquest-3320g-2.webp',
      '/assets/images/hardware/vuquest-3320g/vuquest-3320g-3.webp'
    ],
    tags: ['Vuquest 3320g', 'Compact fixed 2D', 'Kiosk & OEM mount', 'Hands-free presentation'],
    specs: [
      { label: 'Weight', val: 77, suffix: ' g' },
      { label: 'Ingress Protect', val: 53, prefix: 'IP', suffix: '' },
      { label: 'Drop Spec', val: 1.5, suffix: ' m' },
      { label: 'Motion Tol', val: 2.7, suffix: ' m/s' }
    ],
    blueprint: {
      controller: 'Adaptus 6.0 Compact 2D Area-Imaging Engine with Soft LED',
      connectivity: 'Multi-Interface USB, RS-232, Keyboard Wedge, External I/O',
      protocols: '1D, PDF, 2D, Mobile Screen Tickets & Compact Labels',
      roiMetric: 'Fits tight kiosk and assembly jig footprints for automated hands-free reads'
    }
  },
  {
    id: 'img-hw-genesis-xp-7680g',
    title: 'Honeywell Genesis XP 7680g',
    subtitle: 'Hands-free presentation 2D scanner delivering 20% faster scanning speed and a compact modern footprint for high-volume counters.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Honeywell / Brady',
    accentColor: '#0071ba',
    badgeText: 'Hands-Free Presentation',
    videoUrl: '/assets/videos/genesis_xp_7680g_360.mp4',
    imageUrl: '/assets/images/hardware/genesis-xp-7680g/genesis-xp-7680g-1.webp',
    gallery: [
      '/assets/images/hardware/genesis-xp-7680g/genesis-xp-7680g-1.webp',
      '/assets/images/hardware/genesis-xp-7680g/genesis-xp-7680g-2.webp'
    ],
    tags: ['Genesis XP 7680g', 'Presentation scanner', '20% faster decode', 'Compact counter'],
    specs: [
      { label: 'Resolution', val: 1, suffix: ' MP' },
      { label: 'Ingress Protect', val: 52, prefix: 'IP', suffix: '' },
      { label: 'Drop Spec', val: 1.5, suffix: ' m' },
      { label: 'Warranty', val: 3, suffix: ' yrs' }
    ],
    blueprint: {
      controller: 'XP 1-Megapixel Wide-Angle Presentation Imager with 360° Ring LED',
      connectivity: 'USB, RS-232, Keyboard Wedge, IBM 46xx',
      protocols: '1D, PDF, 2D, Digimarc, DotCode, Smartphone Barcodes',
      roiMetric: 'Speeds up dispatch counters, pharmacy desks, and kitting stations'
    }
  },
  {
    id: 'img-hw-granit-ultra-2100i',
    title: 'Honeywell Granit Ultra 2100i',
    subtitle: 'Ultra-rugged corded industrial 2D scanner built to survive 3m drops, extreme cold, and high-speed decoding in harsh plants.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Honeywell / Brady',
    accentColor: '#0284c7',
    badgeText: 'Ultra-Rugged IP68',
    videoUrl: '/assets/videos/granit_ultra_2100i_360.mp4',
    imageUrl: '/assets/images/hardware/granit-ultra-2100i/granit-ultra-2100i-1.webp',
    gallery: [
      '/assets/images/hardware/granit-ultra-2100i/granit-ultra-2100i-1.webp',
      '/assets/images/hardware/granit-ultra-2100i/granit-ultra-2100i-2.webp'
    ],
    tags: ['Granit Ultra 2100i', 'Ultra-rugged corded', 'IP65/IP68 sealed', 'Industrial 2D'],
    specs: [
      { label: 'Drop Spec', val: 3.0, suffix: ' m' },
      { label: 'Tumble Spec', val: 7500, suffix: ' @ 1m' },
      { label: 'Ingress Protect', val: 68, prefix: 'IP', suffix: '' },
      { label: 'Cold Rating', val: -30, suffix: '°C' }
    ],
    blueprint: {
      controller: 'Granit Ultra High-Speed AI-Assisted Industrial 2D Imager',
      connectivity: 'Industrial Heavy-Duty USB, RS-232, Keyboard Wedge',
      protocols: '1D, 2D, Damaged/Low-Contrast Warehouse & Pallet Barcodes',
      roiMetric: 'Maximizes uptime in demanding manufacturing and cold-chain docks'
    }
  },
  {
    id: 'img-hw-granit-ultra-2105i',
    title: 'Honeywell Granit Ultra 2105i',
    subtitle: 'Ultra-rugged cordless industrial 2D scanner with Class 1 Bluetooth up to 100m range and extreme IP65/IP68 durability.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Honeywell / Brady',
    accentColor: '#0284c7',
    badgeText: 'Ultra-Rugged Cordless',
    videoUrl: '/assets/videos/granit_ultra_2105i_360.mp4',
    imageUrl: '/assets/images/hardware/granit-ultra-2105i/granit-ultra-2105i-1.webp',
    gallery: [
      '/assets/images/hardware/granit-ultra-2105i/granit-ultra-2105i-1.webp',
      '/assets/images/hardware/granit-ultra-2105i/granit-ultra-2105i-2.webp'
    ],
    tags: ['Granit Ultra 2105i', 'Cordless industrial', '100m Bluetooth', 'IP68 rugged'],
    specs: [
      { label: 'Wireless Range', val: 100, suffix: ' m' },
      { label: 'Drop Spec', val: 3.0, suffix: ' m' },
      { label: 'Ingress Protect', val: 68, prefix: 'IP', suffix: '' },
      { label: 'Tumble Spec', val: 7500, suffix: ' @ 1m' }
    ],
    blueprint: {
      controller: 'Granit Ultra Cordless Industrial Engine with Class 1 Bluetooth',
      connectivity: 'Industrial Charging & Communication Base (USB / RS-232)',
      protocols: '1D, 2D, Long-Range & Damaged Rack/Pallet Labels',
      roiMetric: 'Delivers forklift-to-dock wireless scanning in extreme warehouse conditions'
    }
  },
  {
    id: 'img-hw-solaris-7990g',
    title: 'Honeywell Solaris XP 7990g',
    subtitle: 'Vertical hands-free presentation 2D scanner engineered for high-throughput counters, conveyor pass-throughs, and dispatch lanes.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Honeywell',
    accentColor: '#0071ba',
    badgeText: 'Vertical Presentation',
    videoUrl: '/assets/videos/solaris_7990g_360.mp4',
    imageUrl: '/assets/images/hardware/solaris-7990g/solaris-7990g-1.webp',
    gallery: [
      '/assets/images/hardware/solaris-7990g/solaris-7990g-1.webp',
      '/assets/images/hardware/solaris-7990g/solaris-7990g-2.webp',
      '/assets/images/hardware/solaris-7990g/solaris-7990g-3.webp',
      '/assets/images/hardware/solaris-7990g/solaris-7990g-4.webp'
    ],
    tags: ['Solaris 7990g', 'Vertical hands-free', 'High-speed counter', 'Pass-through 2D'],
    specs: [
      { label: 'Motion Tol', val: 5.0, suffix: ' m/s' },
      { label: 'Ingress Protect', val: 53, prefix: 'IP', suffix: '' },
      { label: 'Aux Port', val: 1, suffix: ' USB/RS232' },
      { label: 'Warranty', val: 3, suffix: ' yrs' }
    ],
    blueprint: {
      controller: 'Solaris XP Wide-Field Vertical 2D Area Imager with Capacitive Touch',
      connectivity: 'USB, RS-232, Keyboard Wedge, Auxiliary Handheld Scanner Port',
      protocols: '1D, 2D, PDF417, Digimarc, Mobile Screen & Dense Labels',
      roiMetric: 'Accelerates two-handed item sweep scanning at high-volume stations'
    }
  },

  // =========================================================================
  // FIXED-MOUNT INDUSTRIAL SCANNERS / MACHINE VISION (2 models)
  // =========================================================================
  {
    id: 'img-hw-hf800',
    title: 'Honeywell HF800 Fixed-Mount Scanner',
    subtitle: 'Compact industrial fixed-mount 2D barcode and DPM reader engineered for PCB assembly, electronics, and automated lines.',
    category: 'plc',
    categoryName: 'Machine Vision',
    oem: 'Honeywell',
    accentColor: '#0284c7',
    badgeText: 'Fixed-Mount DPM',
    videoUrl: '/assets/videos/hf800_360.mp4',
    imageUrl: '/assets/images/hardware/hf800/hf800-1.webp',
    gallery: [
      '/assets/images/hardware/hf800/hf800-1.webp',
      '/assets/images/hardware/hf800/hf800-2.webp',
      '/assets/images/hardware/hf800/hf800-3.webp',
      '/assets/images/hardware/hf800/hf800-4.webp'
    ],
    tags: ['HF800', 'Fixed-mount reader', 'DPM & PCB lines', 'IP65 industrial'],
    specs: [
      { label: 'Ingress Protect', val: 65, prefix: 'IP', suffix: '' },
      { label: 'Frame Rate', val: 60, suffix: ' FPS' },
      { label: 'Optical Options', val: 3, suffix: ' Lenses' },
      { label: 'Input Power', val: 24, suffix: 'V DC' }
    ],
    blueprint: {
      controller: 'Industrial DPM & 2D Fixed-Mount Decoding Engine with DataMax',
      connectivity: 'Ethernet TCP/IP, RS-232, RS-485, Industrial Digital I/O',
      protocols: 'Modbus TCP, PROFINET, EtherNet/IP, DataMatrix, QR, 1D/2D',
      roiMetric: 'Automates 100% inline traceability on electronics and component conveyors'
    }
  },
  {
    id: 'img-hw-hf810',
    title: 'Honeywell HF810 Fixed-Mount Scanner',
    subtitle: 'High-performance industrial fixed-mount scanner with integrated multi-color lighting for high-speed manufacturing and logistics lines.',
    category: 'plc',
    categoryName: 'Machine Vision',
    oem: 'Honeywell',
    accentColor: '#0284c7',
    badgeText: 'Industrial Fixed-Mount',
    videoUrl: '/assets/videos/hf810_360.mp4',
    imageUrl: '/assets/images/hardware/hf810/hf810-1.webp',
    gallery: [
      '/assets/images/hardware/hf810/hf810-1.webp',
      '/assets/images/hardware/hf810/hf810-2.webp',
      '/assets/images/hardware/hf810/hf810-3.webp',
      '/assets/images/hardware/hf810/hf810-4.webp'
    ],
    tags: ['HF810', 'High-speed conveyor', 'Multi-color LED', 'PLC integration'],
    specs: [
      { label: 'Ingress Protect', val: 65, prefix: 'IP', suffix: '' },
      { label: 'Frame Rate', val: 60, suffix: ' FPS' },
      { label: 'Auto-Focus', val: 100, suffix: '% Auto' },
      { label: 'Input Power', val: 24, suffix: 'V DC' }
    ],
    blueprint: {
      controller: 'High-Resolution Industrial Fixed-Mount CMOS Vision Engine',
      connectivity: 'M12 Industrial Ethernet, RS-232, Opto-Isolated Trigger I/O',
      protocols: 'PROFINET, EtherNet/IP, Modbus TCP, TCP/IP, 1D/2D/DPM',
      roiMetric: 'Delivers zero-stop automated barcode capture on high-speed conveyors'
    }
  },

  // =========================================================================
  // MOBILE COMPUTERS (7 Honeywell Android models)
  // =========================================================================
  {
    id: 'img-hw-ck62',
    title: 'Honeywell CK62 Mobile Computer',
    subtitle: 'Lightweight, rugged keypad mobile computer purpose-built for warehouse picking, put-away, and inventory control on Mobility Edge.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'Honeywell / Brady',
    accentColor: '#0071ba',
    badgeText: 'Rugged Keypad Android',
    videoUrl: '/assets/videos/ck62_360.mp4',
    imageUrl: '/assets/images/hardware/ck62/ck62-1.webp',
    gallery: [
      '/assets/images/hardware/ck62/ck62-1.webp',
      '/assets/images/hardware/ck62/ck62-2.webp',
      '/assets/images/hardware/ck62/ck62-3.webp'
    ],
    tags: ['CK62', 'Keypad handheld', 'FlexRange scan', '7000mAh battery'],
    specs: [
      { label: 'Battery', val: 7000, suffix: ' mAh' },
      { label: 'Drop Spec', val: 1.8, suffix: ' m' },
      { label: 'Ingress Protect', val: 65, prefix: 'IP', suffix: '' },
      { label: 'Weight', val: 440, suffix: ' g' }
    ],
    blueprint: {
      controller: 'Qualcomm Octa-Core Mobility Edge Platform (Android 14–18)',
      connectivity: 'Wi-Fi 6E, Bluetooth 5.3, NFC, Optional 5G Cellular',
      protocols: 'FlexRange / S0703 2D Imager, SAP / WMS / ERP Mobile Clients',
      roiMetric: 'Reduces operator fatigue during all-shift high-volume warehouse picking'
    }
  },
  {
    id: 'img-hw-ck67',
    title: 'Honeywell CK67 Ultra-Rugged Mobile Computer',
    subtitle: 'Ultra-rugged 5G & Wi-Fi 6E warehouse keypad computer built for harsh distribution centers, yards, and cold-storage operations.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'Honeywell / Brady',
    accentColor: '#0071ba',
    badgeText: 'Ultra-Rugged 5G / Wi-Fi 6E',
    videoUrl: '/assets/videos/ck67_360.mp4',
    imageUrl: '/assets/images/hardware/ck67/ck67-1.webp',
    gallery: [
      '/assets/images/hardware/ck67/ck67-1.webp',
      '/assets/images/hardware/ck67/ck67-2.webp'
    ],
    tags: ['CK67', 'Ultra-rugged keypad', 'FlexRange XLR', 'IP68 warehouse'],
    specs: [
      { label: 'Drop Spec', val: 2.4, suffix: ' m' },
      { label: 'Battery', val: 7000, suffix: ' mAh' },
      { label: 'Ingress Protect', val: 68, prefix: 'IP', suffix: '' },
      { label: 'Tumble Spec', val: 4000, suffix: ' @ 1m' }
    ],
    blueprint: {
      controller: 'Qualcomm QCM4490 Mobility Edge Octa-Core (Android 14–18)',
      connectivity: '5G, Wi-Fi 6E, CBRS, Bluetooth 5.3, Dual-Band GPS',
      protocols: 'FlexRange XLR Near-to-Far Scan Engine (up to 24m), WMS/SAP',
      roiMetric: 'Handles forklift-to-floor scanning in the toughest industrial warehouses'
    }
  },
  {
    id: 'img-hw-ct32',
    title: 'Honeywell CT32 Mobile Computer',
    subtitle: 'Sleek, pocketable enterprise touch mobile computer combining smartphone ergonomics with rugged barcode scanning and Wi-Fi 6E.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'Honeywell',
    accentColor: '#0071ba',
    badgeText: 'Enterprise Touch',
    videoUrl: '/assets/videos/ct32_360.mp4',
    imageUrl: '/assets/images/hardware/ct32/ct32-1.webp',
    gallery: [
      '/assets/images/hardware/ct32/ct32-1.webp'
    ],
    tags: ['CT32', '6-inch FHD touch', 'Lightweight mobile', 'Retail & T&L'],
    specs: [
      { label: 'Display', val: 6.0, suffix: '" FHD' },
      { label: 'Ingress Protect', val: 68, prefix: 'IP', suffix: '' },
      { label: 'Battery', val: 4500, suffix: ' mAh' },
      { label: 'Drop Spec', val: 1.5, suffix: ' m' }
    ],
    blueprint: {
      controller: 'Mobility Edge Enterprise Octa-Core Platform (Android 14+)',
      connectivity: 'Wi-Fi 6E, 5G Options, Bluetooth 5.3, NFC',
      protocols: 'FlexRange / S0703 Integrated 2D Imager, MDM & WMS Ready',
      roiMetric: 'Ideal for retail associates, delivery drivers, and light warehouse workflows'
    }
  },
  {
    id: 'img-hw-ct37',
    title: 'Honeywell CT37 Mobile Computer',
    subtitle: 'Lightweight 5G & Wi-Fi 6E enterprise touch computer with hot-swappable battery for retail, healthcare, and field delivery teams.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'Honeywell / Brady',
    accentColor: '#0071ba',
    badgeText: '5G Lightweight Touch',
    videoUrl: '/assets/videos/ct37_360.mp4',
    imageUrl: '/assets/images/hardware/ct37/ct37-1.webp',
    gallery: [
      '/assets/images/hardware/ct37/ct37-1.webp',
      '/assets/images/hardware/ct37/ct37-2.webp'
    ],
    tags: ['CT37', '5G & Wi-Fi 6E', 'Hot-swap battery', 'Mobility Edge'],
    specs: [
      { label: 'Display', val: 6.0, suffix: '" FHD' },
      { label: 'Ingress Protect', val: 68, prefix: 'IP', suffix: '' },
      { label: 'Drop Spec', val: 1.8, suffix: ' m' },
      { label: 'Weight', val: 247, suffix: ' g' }
    ],
    blueprint: {
      controller: 'Qualcomm QCM4490 Mobility Edge Octa-Core (Android 14–18)',
      connectivity: '5G, Wi-Fi 6E, Bluetooth 5.3, NFC, Push-to-Talk Ready',
      protocols: 'FlexRange & S0803 Slim 2D Scan Engine, Enterprise MDM/WMS',
      roiMetric: 'Delivers continuous shift uptime with warm-swap battery and ultra-slim feel'
    }
  },
  {
    id: 'img-hw-ct45',
    title: 'Honeywell CT45 Mobile Computer',
    subtitle: 'Rugged all-purpose Android mobile computer designed for high-efficiency logistics, field service, and inventory operations.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'Honeywell / Brady',
    accentColor: '#0071ba',
    badgeText: 'Rugged All-Purpose',
    videoUrl: '/assets/videos/ct45_360.mp4',
    imageUrl: '/assets/images/hardware/ct45/ct45-1.webp',
    gallery: [
      '/assets/images/hardware/ct45/ct45-1.webp',
      '/assets/images/hardware/ct45/ct45-2.webp'
    ],
    tags: ['CT45', 'Mobility Edge', 'Field & warehouse', 'IP68 rugged'],
    specs: [
      { label: 'Display', val: 5.0, suffix: '" HD/FHD' },
      { label: 'Drop Spec', val: 1.8, suffix: ' m' },
      { label: 'Ingress Protect', val: 68, prefix: 'IP', suffix: '' },
      { label: 'Battery', val: 4020, suffix: ' mAh' }
    ],
    blueprint: {
      controller: 'Qualcomm QCS4290/QCM4290 Mobility Edge Octa-Core Processor',
      connectivity: '4G LTE, Wi-Fi 6, Bluetooth 5.1, NFC, Integrated GPS',
      protocols: 'Honeywell S0703 / FlexRange 2D Imager, Enterprise WMS & POD',
      roiMetric: 'Proven workhorse for parcel delivery, store inventory, and field ops'
    }
  },
  {
    id: 'img-hw-ct47',
    title: 'Honeywell CT47 Ultra-Rugged Mobile Computer',
    subtitle: 'Ultra-rugged 5G & Wi-Fi 6E touch mobile computer with biometric security and FlexRange XLR scanning for logistics and warehousing.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'Honeywell / Brady',
    accentColor: '#0071ba',
    badgeText: 'Ultra-Rugged 5G',
    videoUrl: '/assets/videos/ct47_360.mp4',
    imageUrl: '/assets/images/hardware/ct47/ct47-1.webp',
    gallery: [
      '/assets/images/hardware/ct47/ct47-1.webp',
      '/assets/images/hardware/ct47/ct47-2.webp'
    ],
    tags: ['CT47', 'Ultra-rugged 5G', '2.4m drop spec', 'FlexRange XLR'],
    specs: [
      { label: 'Drop Spec', val: 2.4, suffix: ' m' },
      { label: 'Display', val: 5.5, suffix: '" FHD' },
      { label: 'Ingress Protect', val: 68, prefix: 'IP', suffix: '' },
      { label: 'Battery', val: 4775, suffix: ' mAh' }
    ],
    blueprint: {
      controller: 'Qualcomm QCM6490 Mobility Edge Octa-Core with Fingerprint Sensor',
      connectivity: '5G, Wi-Fi 6E, CBRS, Bluetooth 5.2, NFC',
      protocols: 'FlexRange XLR Long-Range 2D Imager, SAP / WMS / TMS Ready',
      roiMetric: 'Built to survive 3,500 tumbles in demanding T&L and distribution hubs'
    }
  },
  {
    id: 'img-hw-eda57',
    title: 'Honeywell ScanPal EDA57 Mobile Computer',
    subtitle: 'Enterprise 5G rugged handheld touch computer with 5.5-inch Gorilla Glass display and fast S0703 scan engine for retail & logistics.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'Honeywell',
    accentColor: '#0071ba',
    badgeText: 'ScanPal 5G Handheld',
    videoUrl: '/assets/videos/eda57_360.mp4',
    imageUrl: '/assets/images/hardware/eda57/eda57-2.webp',
    gallery: [
      '/assets/images/hardware/eda57/eda57-2.webp',
      '/assets/images/hardware/eda57/eda57-1.webp'
    ],
    tags: ['ScanPal EDA57', '5G enterprise', 'IP67 sealed', 'Gorilla Glass 5'],
    specs: [
      { label: 'Display', val: 5.5, suffix: '" HD' },
      { label: 'Battery', val: 4500, suffix: ' mAh' },
      { label: 'Ingress Protect', val: 67, prefix: 'IP', suffix: '' },
      { label: 'Drop Spec', val: 1.5, suffix: ' m' }
    ],
    blueprint: {
      controller: 'Qualcomm Snapdragon Octa-Core 2.2 GHz (Android 12–14)',
      connectivity: '5G, Wi-Fi 6, Bluetooth 5.1, NFC, Dual SIM Support',
      protocols: 'Honeywell S0703 High-Speed 1D/2D Scan Engine, WMS & Delivery Apps',
      roiMetric: 'High-value 5G mobility for last-mile delivery, retail, and warehousing'
    }
  },

  // =========================================================================
  // INDUSTRIAL PRINTERS (Honeywell PX940 360° video model)
  // =========================================================================
  {
    id: 'vid-hw-honeywell-px940',
    title: 'Honeywell PX940 Industrial Printer',
    subtitle: 'High-performance industrial printer with optional integrated inline barcode verification for 100% defect-free, compliance-grade labeling.',
    category: 'printers',
    categoryName: 'Printers',
    oem: 'Honeywell',
    accentColor: '#0071ba',
    badgeText: 'Inline Barcode Verifier',
    videoUrl: '/assets/videos/px940_printer_360.mp4',
    fpsTarget: 60,
    tags: ['PX940', 'Inline verifier', 'Zero-defect labels', 'High-volume 24/7'],
    specs: [
      { label: 'Print Speed', val: 14, suffix: ' ips' },
      { label: 'Resolution', val: 600, suffix: ' DPI' },
      { label: 'Registration', val: 0.2, prefix: '±', suffix: ' mm' },
      { label: 'Duty Cycle', val: 24, suffix: '/7 Cont' }
    ],
    blueprint: {
      controller: 'Smart Printing Precision Engine with Optional ANSI/ISO Verifier',
      connectivity: 'Ethernet, USB Host/Device, RS-232, Industrial Applicator I/O',
      protocols: 'ZPL, IPL, Fingerprint, Direct Protocol, SAP & WMS Native Print',
      roiMetric: 'Eliminates chargebacks by automatically voiding and reprinting bad barcodes'
    }
  }
];
