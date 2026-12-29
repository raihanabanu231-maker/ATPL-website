// Non-Zebra partner 360° video hardware products (old generic Zebra items removed; replaced by zebraHardwareProducts.js)
export const OTHER_BRAND_HARDWARE_PRODUCTS = [
  // SCANNERS
  {
    id: 'vid-hw-scanner-wired',
    title: 'Brady Wired Scanner 1D / 2D',
    subtitle: 'Capture 1D and 2D barcodes reliably at assembly lines, packing benches, and dispatch counters with a rugged wired handheld scanner.',
    category: 'scanners',
    subTypes: ['general-purpose'],
    categoryName: 'Scanning',
    oem: 'Brady',
    brand: 'brady',
    accentColor: '#0071ba',
    badgeText: '1D / 2D High Speed',
    videoUrl: '/assets/videos/scanner_360.mp4',
    tags: ['Wired 1D/2D scanning', 'Barcode data capture', 'Packing station scanner'],
    specs: [
      { label: 'Scan Rate', val: 1200, suffix: ' scans/s' },
      { label: 'Drop Spec', val: 2.0, suffix: 'm to concrete' },
      { label: 'Resolution', val: 1280, suffix: 'p' },
      { label: 'Decode Depth', val: 45, suffix: ' cm' }
    ],
    blueprint: {
      controller: 'Dual-Core High-Resolution Linear & 2D CMOS Engine',
      connectivity: 'Industrial Shielded High-Retention USB Type-A / RS-232',
      protocols: 'Code 128, GS1 DataBar, QR Code, Data Matrix, PDF417',
      roiMetric: 'Eliminates misreads at fulfillment sorting dispatch stations'
    }
  },
  {
    id: 'vid-hw-scanner-highperf',
    title: 'Datalogic Industrial High-Performance Scanner',
    subtitle: 'Decode damaged, poorly printed, and long-range industrial barcodes in harsh manufacturing and warehouse environments.',
    category: 'scanners',
    subTypes: ['ultra-rugged'],
    categoryName: 'Scanning',
    oem: 'Datalogic',
    brand: 'datalogic',
    accentColor: '#0284c7',
    badgeText: 'Ultra-Rugged IP67',
    videoUrl: '/assets/videos/scanner_highperf_360.mp4',
    tags: ['Industrial high-performance scanning', 'Long-range 2D capture', 'Damaged barcode decode'],
    specs: [
      { label: 'Read Range', val: 15, suffix: ' m' },
      { label: 'Drop Spec', val: 2.4, suffix: 'm to concrete' },
      { label: 'Ingress Protect', val: 67, prefix: 'IP', suffix: '' },
      { label: 'Operating Temp', val: -30, suffix: '°C' }
    ],
    blueprint: {
      controller: 'Industrial High-Density & Extended-Range 2D Imager',
      connectivity: 'Industrial RS-232, USB, Ethernet Cradle & Bluetooth',
      protocols: 'Code 128, GS1-128, Data Matrix, QR, MaxiCode',
      roiMetric: 'Reads damaged pallet and rack labels from forklift seats'
    }
  },
  {
    id: 'vid-hw-scanner-handsfree',
    title: 'Newland Handsfree Presentation Scanner',
    subtitle: 'High-speed omnidirectional handsfree scanning for counter dispatch, pharma verification, and kitting stations.',
    category: 'scanners',
    subTypes: ['hands-free'],
    categoryName: 'Scanning',
    oem: 'Newland',
    brand: 'newland',
    accentColor: '#0d9488',
    badgeText: 'Omnidirectional Handsfree',
    videoUrl: '/assets/videos/scanner_handsfree_360.mp4',
    tags: ['Handsfree presentation scanning', '1D/2D screen & label decode', 'Dispatch counter'],
    specs: [
      { label: 'Motion Tol', val: 2.5, suffix: ' m/s' },
      { label: 'Frame Rate', val: 60, suffix: ' FPS' },
      { label: 'Illumination', val: 360, suffix: '° LED' },
      { label: 'Drop Rating', val: 1.5, suffix: 'm' }
    ],
    blueprint: {
      controller: 'Wide-Angle Mega-Pixel CMOS Presentation Engine',
      connectivity: 'Plug-and-Play USB HID / Virtual COM / RS-232',
      protocols: 'GS1 DataBar, PDF417, QR, Data Matrix, EAN-13',
      roiMetric: 'Enables continuous two-handed packing and verification'
    }
  },
  {
    id: 'vid-hw-scanner-wearable',
    title: 'CipherLab Wearable Ring Scanner',
    subtitle: 'Lightweight Bluetooth ring and wrist-mounted barcode scanner for hands-free order picking, sorting, and kitting.',
    category: 'scanners',
    subTypes: ['wearable-scanners'],
    categoryName: 'Scanning',
    oem: 'CipherLab',
    brand: 'cipherlab',
    accentColor: '#2563eb',
    badgeText: 'Hands-Free Ring',
    videoUrl: '/assets/videos/scanner_wearable_360.mp4',
    tags: ['Wearable ring scanner', 'Hands-free order picking', 'Bluetooth BLE'],
    specs: [
      { label: 'Weight', val: 65, suffix: ' g' },
      { label: 'Battery Shift', val: 12, suffix: ' hrs' },
      { label: 'Ingress Protect', val: 65, prefix: 'IP', suffix: '' },
      { label: 'Drop Spec', val: 1.8, suffix: ' m' }
    ],
    blueprint: {
      controller: 'Ergonomic Bluetooth 5.0 Wearable 2D Imager',
      connectivity: 'Bluetooth HID / SPP + NFC Instant Tap-to-Pair',
      protocols: '1D, 2D, GS1-128, QR, Data Matrix Warehouse Picking',
      roiMetric: 'Speeds up warehouse picking with zero handheld fatigue'
    }
  },
  {
    id: 'vid-hw-scanner-dpm',
    title: 'Datalogic DPM Scanner',
    subtitle: 'Read directly marked codes on metal, PCB, and automotive components where conventional labels are not suitable.',
    category: 'scanners',
    subTypes: ['healthcare-dpm'],
    categoryName: 'Scanning',
    oem: 'Datalogic',
    brand: 'datalogic',
    accentColor: '#0284c7',
    badgeText: 'Direct Part Marking',
    videoUrl: '/assets/videos/scanner_dpm_360.mp4',
    tags: ['DPM scanner', 'Laser & dot-peen codes', 'Automotive & electronics'],
    specs: [
      { label: 'Min Element', val: 2, suffix: ' mil' },
      { label: 'Ingress Protect', val: 67, prefix: 'IP', suffix: '' },
      { label: 'Drop Spec', val: 2.0, suffix: ' m' },
      { label: 'Illumination', val: 3, suffix: 'x Multi-LED' }
    ],
    blueprint: {
      controller: 'Multi-Angle Diffused & Polarized DPM CMOS Imager',
      connectivity: 'USB, RS-232, Industrial Ethernet & Wireless Cradle',
      protocols: 'DataMatrix ECC200, QR, Dot-Peen, Laser-Etched & Chemical DPM',
      roiMetric: 'Guarantees 100% part-level traceability on reflective metal surfaces'
    }
  },

  // FIXED CONVEYOR & VISION
  {
    id: 'vid-hw-scanner-conveyor',
    title: 'Fixed Conveyor & Vision Scanner',
    subtitle: 'Automate barcode capture on conveyor and production lines with fixed scanning and vision equipment for high-throughput identification.',
    category: 'plc',
    subTypes: ['fixed-mount'],
    categoryName: 'Machine Vision',
    oem: 'Keyence / ATPL',
    brand: 'other',
    accentColor: '#0284c7',
    badgeText: 'High-Speed Conveyor',
    videoUrl: '/assets/videos/scanner_conveyor_360.mp4',
    tags: ['Fixed conveyor scanner', 'Automated vision', 'PLC integration'],
    specs: [
      { label: 'Line Speed', val: 3.5, suffix: ' m/s' },
      { label: 'Ingress Protect', val: 67, prefix: 'IP', suffix: '' },
      { label: 'Frame Rate', val: 60, suffix: ' FPS' },
      { label: 'Input Power', val: 24, suffix: 'V DC' }
    ],
    blueprint: {
      controller: 'High-Speed Fixed-Mount Industrial Vision & Barcode Processor',
      connectivity: 'PROFINET, EtherNet/IP, Modbus TCP, RS-232 & PLC Digital I/O',
      protocols: '1D, 2D, Multi-Code Simultaneous Conveyor Decoding',
      roiMetric: 'Eliminates manual conveyor scanning bottlenecks with 99.9% read rates'
    }
  },

  // PRINTERS
  {
    id: 'vid-hw-printer-industrial',
    title: 'Brady Industrial Mid-Range Printer',
    subtitle: 'Print durable, high-quality barcode labels for production, inventory, shipping and product identification.',
    category: 'printers',
    subTypes: ['industrial-printers'],
    categoryName: 'Printers',
    oem: 'Brady',
    brand: 'brady',
    accentColor: '#0071ba',
    badgeText: 'Industrial Mid-Range',
    videoUrl: '/assets/videos/printer_midrange_360.mp4',
    tags: ['Industrial printer', 'Thermal transfer', 'Production labeling'],
    specs: [
      { label: 'Print Speed', val: 14, suffix: ' ips' },
      { label: 'Resolution', val: 600, suffix: ' DPI' },
      { label: 'Print Width', val: 108, suffix: ' mm' },
      { label: 'Duty Cycle', val: 24, suffix: '/7' }
    ],
    blueprint: {
      controller: 'Industrial All-Metal Thermal Transfer Print Engine',
      connectivity: 'Ethernet, USB, RS-232, Wi-Fi & Bluetooth',
      protocols: 'ZPL, Direct Protocol, IPL, XML, SAP & ERP Native Print',
      roiMetric: 'Reliable all-day industrial barcode label printing for plant floors'
    }
  },
  {
    id: 'vid-hw-printer-highperf',
    title: 'TSC Printronix High-Performance Industrial Printer',
    subtitle: '24/7 mission-critical thermal transfer printing with inline barcode verification for high-volume manufacturing and distribution.',
    category: 'printers',
    subTypes: ['industrial-printers'],
    categoryName: 'Printers',
    oem: 'TSC / Printronix',
    brand: 'printronix',
    accentColor: '#0369a1',
    badgeText: '24/7 High-Performance',
    videoUrl: '/assets/videos/printer_highperf_360.mp4',
    tags: ['TSC Printronix', 'Inline ODV-2D verifier', 'High-volume 24/7'],
    specs: [
      { label: 'Print Speed', val: 14, suffix: ' ips' },
      { label: 'Resolution', val: 600, suffix: ' DPI' },
      { label: 'Print Width', val: 104, suffix: ' mm' },
      { label: 'Ribbon Cap', val: 600, suffix: ' m' }
    ],
    blueprint: {
      controller: 'Printronix Auto ID Enterprise Architecture with ODV-2D Support',
      connectivity: 'Gigabit Ethernet, USB, Serial, GPIO Applicator Interface',
      protocols: 'PGL, ZGL, TGL, IGL, STGL, DGL, IEGL, MGL, XML',
      roiMetric: 'Prevents compliance chargebacks with verified 100% grade-A labels'
    }
  },
  {
    id: 'vid-hw-printer-rfid',
    title: 'Printronix RFID Printer',
    subtitle: 'Encode and print RFID labels for applications that require item identification, inventory visibility and traceability.',
    category: 'printers',
    subTypes: ['rfid-printers'],
    categoryName: 'Printers',
    oem: 'TSC / Printronix',
    brand: 'printronix',
    accentColor: '#0369a1',
    badgeText: 'On-Metal & Standard RFID',
    videoUrl: '/assets/videos/printer_rfid_360.mp4',
    tags: ['RFID printer', 'UHF Gen2 encoding', 'On-metal tags'],
    specs: [
      { label: 'Print Speed', val: 14, suffix: ' ips' },
      { label: 'Resolution', val: 600, suffix: ' DPI' },
      { label: 'RFID Freq', val: 865, suffix: '-928 MHz' },
      { label: 'Auto Calib', val: 100, suffix: '% Auto' }
    ],
    blueprint: {
      controller: 'Printronix Enterprise UHF RFID Smart Encoder & Thermal Engine',
      connectivity: 'Ethernet, USB, RS-232, Wi-Fi, Enterprise PrintNet Management',
      protocols: 'EPCglobal Gen2 / ISO 18000-6C, Standard & On-Metal RFID Labels',
      roiMetric: 'Automates high-volume RFID tag encoding with zero manual calibration'
    }
  },
  {
    id: 'vid-hw-printer-mobile',
    title: 'Brady Mobile Printer',
    subtitle: 'Print labels and receipts at the point of activity with a portable printer for receiving, picking, dispatch or field service.',
    category: 'printers',
    subTypes: ['mobile-printers'],
    categoryName: 'Printers',
    oem: 'Brady',
    brand: 'brady',
    accentColor: '#0071ba',
    badgeText: 'Portable Belt Printer',
    videoUrl: '/assets/videos/printer_mobile_360.mp4',
    tags: ['Mobile printer', 'Point-of-activity labels', 'Bluetooth & Wi-Fi'],
    specs: [
      { label: 'Print Speed', val: 5, suffix: ' ips' },
      { label: 'Drop Spec', val: 1.8, suffix: ' m' },
      { label: 'Ingress Protect', val: 54, prefix: 'IP', suffix: '' },
      { label: 'Battery Shift', val: 14, suffix: ' hrs' }
    ],
    blueprint: {
      controller: 'Rugged Portable Direct Thermal Label & Receipt Print Engine',
      connectivity: 'Dual-Band Wi-Fi, Bluetooth 5.0, USB-C & NFC Pairing',
      protocols: 'ZPL, CPCL, ESC/POS, Android & iOS Mobile SDKs',
      roiMetric: 'Eliminates wasted operator walking trips back to stationary printers'
    }
  },
  {
    id: 'vid-hw-printer-desktop',
    title: 'Brady Desktop Printer',
    subtitle: 'Create barcode and product labels for office, retail, dispatch, laboratory and light industrial labeling requirements.',
    category: 'printers',
    subTypes: ['desktop-printers'],
    categoryName: 'Printers',
    oem: 'Brady',
    brand: 'brady',
    accentColor: '#0071ba',
    badgeText: 'Compact Desktop',
    videoUrl: '/assets/videos/printer_desktop_360.mp4',
    tags: ['Desktop barcode printer', 'Lab & dispatch labels', '300 DPI crisp'],
    specs: [
      { label: 'Print Speed', val: 8, suffix: ' ips' },
      { label: 'Resolution', val: 300, suffix: ' DPI' },
      { label: 'Print Width', val: 108, suffix: ' mm' },
      { label: 'Footprint', val: 100, suffix: '% Compact' }
    ],
    blueprint: {
      controller: 'Compact Dual-Mode Thermal Transfer & Direct Thermal Engine',
      connectivity: 'USB, Ethernet, RS-232, Optional Bluetooth & Wi-Fi',
      protocols: 'ZPL, EPL, TSPL, Windows / Linux / Cloud Label Drivers',
      roiMetric: 'Ideal space-saving barcode printer for packing desks and labs'
    }
  },
  {
    id: 'vid-hw-printer-idcard',
    title: 'HID Fargo HDP6600',
    subtitle: 'Support secure ID card issuance with a high-definition retransfer card printing solution for employee identification and access control.',
    category: 'printers',
    subTypes: ['card-printers'],
    categoryName: 'Printers',
    oem: 'HID Fargo',
    brand: 'other',
    accentColor: '#475569',
    badgeText: '600 DPI Retransfer ID',
    videoUrl: '/assets/videos/printer_idcard_360.mp4',
    tags: ['HID Fargo HDP6600', '600 DPI retransfer', 'Smart card encoding'],
    specs: [
      { label: 'Resolution', val: 600, suffix: ' DPI' },
      { label: 'Card Speed', val: 230, suffix: ' cards/hr' },
      { label: 'Warm-Up', val: 60, suffix: ' sec' },
      { label: 'Security', val: 256, suffix: '-bit AES' }
    ],
    blueprint: {
      controller: 'HID iON Smart Temperature High-Definition Retransfer Engine',
      connectivity: 'USB 2.0, Internal Ethernet Server, Optional Dual-Sided Lamination',
      protocols: 'iCLASS, MIFARE, DESFire, Contact & Contactless Smart Cards',
      roiMetric: 'Delivers tamper-resistant, over-the-edge 600 DPI corporate badges'
    }
  },

  // MOBILE COMPUTERS
  {
    id: 'vid-hw-mobility-enterprise',
    title: 'Honeywell Enterprise Mobile Computer',
    subtitle: 'Support mobile workflows across warehouses, manufacturing facilities and field operations with an enterprise Android handheld computer.',
    category: 'mobility',
    subTypes: ['enterprise-touch'],
    categoryName: 'Mobile Computers',
    oem: 'Honeywell',
    brand: 'honeywell',
    accentColor: '#dc2626',
    badgeText: 'Enterprise Android',
    videoUrl: '/assets/videos/mobility_enterprise_360.mp4',
    tags: ['Enterprise mobile computing', 'Android handheld PDA', 'Warehouse workflows'],
    specs: [
      { label: 'Scan Rate', val: 1200, suffix: ' scans/s' },
      { label: 'Drop Spec', val: 2.0, suffix: ' m' },
      { label: 'Battery Run', val: 16, suffix: ' hrs' },
      { label: 'Ingress Protect', val: 67, prefix: 'IP', suffix: '' }
    ],
    blueprint: {
      controller: 'Mobility Edge Octa-Core Enterprise Android Platform',
      connectivity: 'Wi-Fi 6, 4G/5G LTE, Bluetooth 5.1 & NFC',
      protocols: 'Integrated 2D Imager, SAP / WMS / ERP Mobile Applications',
      roiMetric: 'Streamlines inventory, picking, and dispatch across enterprise floors'
    }
  },
  {
    id: 'vid-hw-mobility-field',
    title: 'CipherLab Field Mobility Device',
    subtitle: 'Help field teams access business applications and capture operational data for service, inspection, delivery and field inventory workflows.',
    category: 'mobility',
    subTypes: ['ultra-rugged-mobile'],
    categoryName: 'Mobile Computers',
    oem: 'CipherLab',
    brand: 'cipherlab',
    accentColor: '#2563eb',
    badgeText: 'Field Mobility',
    videoUrl: '/assets/videos/mobility_field_360.mp4',
    tags: ['CipherLab field mobility', 'Rugged handheld', 'Delivery & inspection'],
    specs: [
      { label: 'Screen Size', val: 5.0, suffix: ' inch' },
      { label: 'Battery Life', val: 14, suffix: ' hrs' },
      { label: 'Drop Rating', val: 1.5, suffix: ' m' },
      { label: 'Ingress Protect', val: 65, prefix: 'IP', suffix: '' }
    ],
    blueprint: {
      controller: 'CipherLab Rugged Enterprise Android Processor with 2D Imager',
      connectivity: '4G LTE, Dual-Band Wi-Fi, Bluetooth 5.0 & GPS',
      protocols: '1D/2D Barcode Capture, Field Service, POD & Asset Inspection Apps',
      roiMetric: 'Keeps mobile service and logistics teams connected on the road'
    }
  },
  {
    id: 'vid-hw-mobility-tablet',
    title: 'ATPL Rugged Industrial Tablet',
    subtitle: 'Access digital workflows on the shopfloor with a rugged 10.1-inch sunlight-readable tablet for inspections, work instructions, and MES data.',
    category: 'mobility',
    subTypes: ['rugged-tablets'],
    categoryName: 'Mobile Computers',
    oem: 'ATPL',
    brand: 'other',
    accentColor: '#0071ba',
    badgeText: '10.1" 1000-Nit Sunlight',
    videoUrl: '/assets/videos/mobility_tablet_360.mp4',
    tags: ['Rugged industrial tablet', '10.1" 1000-Nit', 'Shopfloor MES & QC'],
    specs: [
      { label: 'Display', val: 10.1, suffix: '" FHD' },
      { label: 'Brightness', val: 1000, suffix: ' nits' },
      { label: 'Ingress Protect', val: 65, prefix: 'IP', suffix: '' },
      { label: 'Battery', val: 10000, suffix: ' mAh' }
    ],
    blueprint: {
      controller: 'Industrial Octa-Core Android / Windows Rugged Tablet Platform',
      connectivity: 'Wi-Fi 6, 4G/5G, Bluetooth 5.2, Vehicle Dock & Forklift Mount',
      protocols: 'Integrated 2D Barcode Scanner, NFC, MES, QMS & Digital SOPs',
      roiMetric: 'Replaces paper checklists and clipboards on manufacturing floors'
    }
  },

  // DPM & LASER MARKING
  {
    id: 'vid-hw-marking-fiber',
    title: 'Forbes Macsa Fiber Laser Marking',
    subtitle: 'Mark serial numbers, 2D DataMatrix codes, logos and product information directly onto metals and industrial parts.',
    category: 'marking',
    subTypes: ['fiber-laser'],
    categoryName: 'DPM Marking',
    oem: 'Forbes Macsa',
    brand: 'other',
    accentColor: '#0284c7',
    badgeText: 'High-Speed Fiber Laser',
    videoUrl: '/assets/videos/laser_marker_360.mp4',
    tags: ['Fiber laser marking', 'Permanent metal DPM', 'Zero consumables'],
    specs: [
      { label: 'Laser Power', val: 30, suffix: ' W' },
      { label: 'Source Life', val: 100000, suffix: ' hrs' },
      { label: 'Mark Speed', val: 7000, suffix: ' mm/s' },
      { label: 'Wavelength', val: 1064, suffix: ' nm' }
    ],
    blueprint: {
      controller: 'Pulsed Ytterbium Fiber Laser with High-Speed Galvo Head',
      connectivity: 'Ethernet TCP/IP, RS-232, PLC Encoder & Trigger I/O',
      protocols: 'DataMatrix, QR, Code 128, Serialized Part Traceability',
      roiMetric: 'Permanent, zero-consumable part marking for automotive & aerospace'
    }
  },
  {
    id: 'vid-hw-marking-uv',
    title: 'Telesis UV Laser Marking',
    subtitle: 'Create fine, high-contrast cold marks on plastics, glass, electronics, and medical components without thermal damage.',
    category: 'marking',
    subTypes: ['uv-laser'],
    categoryName: 'DPM Marking',
    oem: 'Telesis',
    brand: 'other',
    accentColor: '#6366f1',
    badgeText: '355nm Cold UV Laser',
    videoUrl: '/assets/videos/uv_laser_360.mp4',
    tags: ['UV laser marking', 'Cold-marking plastics & glass', 'Micro-codes'],
    specs: [
      { label: 'Wavelength', val: 355, suffix: ' nm' },
      { label: 'Spot Size', val: 15, suffix: ' µm' },
      { label: 'Mark Speed', val: 6000, suffix: ' mm/s' },
      { label: 'Precision', val: 99.9, suffix: '%' }
    ],
    blueprint: {
      controller: '355nm Diode-Pumped Solid-State Cold UV Laser Engine',
      connectivity: 'Ethernet, PROFINET, EtherNet/IP, Digital I/O & Vision Align',
      protocols: 'UDI Medical Codes, Micro DataMatrix, PCB & Pharma Packaging',
      roiMetric: 'Zero-burn micro-marking on heat-sensitive plastics and medical devices'
    }
  },
  {
    id: 'vid-hw-marking-dotpeen',
    title: 'Pin Marking',
    subtitle: 'Permanently identify metal components, chassis, and castings with deep alphanumeric text, serial numbers and 2D codes.',
    category: 'marking',
    subTypes: ['dot-peen'],
    categoryName: 'DPM Marking',
    oem: 'ATPL / Telesis',
    brand: 'other',
    accentColor: '#475569',
    badgeText: 'Deep Dot-Peen DPM',
    videoUrl: '/assets/videos/dotpeen_360.mp4',
    tags: ['Dot-peen marking', 'Deep metal VIN/serial', 'Heavy industrial'],
    specs: [
      { label: 'Mark Depth', val: 0.5, suffix: ' mm' },
      { label: 'Hardness', val: 62, suffix: ' HRC' },
      { label: 'Cycle Time', val: 2.5, suffix: ' sec' },
      { label: 'Stylus Life', val: 1000000, suffix: '+ hits' }
    ],
    blueprint: {
      controller: 'Pneumatic / Electromagnetic Carbide Stylus Dot-Peen Controller',
      connectivity: 'Ethernet, RS-232, USB & Automated PLC Line Integration',
      protocols: 'VIN, Serial Numbers, ECC200 2D DataMatrix on Rough Castings',
      roiMetric: 'Marks survive painting, galvanizing, and harsh outdoor lifetimes'
    }
  },

  // TOUCH, KIOSKS & VOICE
  {
    id: 'vid-hw-touch-industrial',
    title: 'Advantech Industrial Touch System',
    subtitle: 'Provide operators with a rugged fanless touch-enabled HMI interface for production MES, machine workflows, and shopfloor apps.',
    category: 'touch',
    subTypes: ['touch-systems'],
    categoryName: 'Touch Systems',
    oem: 'Advantech',
    brand: 'other',
    accentColor: '#0071ba',
    badgeText: 'Fanless IP66 Panel PC',
    videoUrl: '/assets/videos/touch_computer_360.mp4',
    tags: ['Advantech Panel PC', 'Shopfloor MES HMI', 'IP66 front bezel'],
    specs: [
      { label: 'Display', val: 15.6, suffix: '" PCAP' },
      { label: 'Front Seal', val: 66, prefix: 'IP', suffix: '' },
      { label: 'MTBF', val: 50000, suffix: ' hrs' },
      { label: 'Input Power', val: 24, suffix: 'V DC' }
    ],
    blueprint: {
      controller: 'Industrial Fanless Intel Core / Celeron Multi-Touch Panel PC',
      connectivity: 'Dual Gigabit LAN, RS-232/422/485, USB 3.2 & VESA / Panel Mount',
      protocols: 'Windows IoT / Linux, OPC-UA, Modbus, SCADA & ATPL MES Ready',
      roiMetric: 'Brings real-time digital work instructions and OEE right to the machine'
    }
  },
  {
    id: 'vid-hw-kiosk-modular',
    title: 'Interactive Kiosk System',
    subtitle: 'Deploy a dedicated modular self-service kiosk for guided workflows, visitor check-in, dispatch verification, or operational data entry.',
    category: 'touch',
    subTypes: ['kiosk-systems'],
    categoryName: 'Kiosks',
    oem: 'ATPL',
    brand: 'other',
    accentColor: '#0071ba',
    badgeText: 'Modular Self-Service',
    videoUrl: '/assets/videos/kiosk_360.mp4',
    tags: ['Interactive kiosk', 'Visitor & gate check-in', 'Integrated scanner & printer'],
    specs: [
      { label: 'Display', val: 21.5, suffix: '" FHD' },
      { label: 'Touch Points', val: 10, suffix: '-pt PCAP' },
      { label: 'Duty Cycle', val: 24, suffix: '/7' },
      { label: 'Peripherals', val: 4, suffix: '+ Built-in' }
    ],
    blueprint: {
      controller: 'Modular Industrial Kiosk Frame with Integrated 2D Scanner & Thermal Printer',
      connectivity: 'Ethernet, Wi-Fi 6, Bluetooth, RFID Card Reader & Camera Module',
      protocols: 'Android / Windows Kiosk Mode, ERP Gate-Entry & Visitor Management',
      roiMetric: 'Automates driver check-in, visitor badges, and self-service dispatch'
    }
  },
  {
    id: 'vid-hw-voice-headset',
    title: 'Vocollect SRX3 Wearable Voice Headset',
    subtitle: 'Support hands-free communication and voice-directed warehouse picking workflows with an industrial noise-canceling headset.',
    category: 'touch',
    subTypes: ['voice-headsets'],
    categoryName: 'Wearable Voice',
    oem: 'Honeywell / Vocollect',
    brand: 'honeywell',
    accentColor: '#dc2626',
    badgeText: 'Speech Recognition 99.9%',
    videoUrl: '/assets/videos/voice_headset_360.mp4',
    tags: ['Vocollect SRX3', 'Voice-directed picking', '110dB noise cancel'],
    specs: [
      { label: 'Noise Cancel', val: 110, suffix: ' dB' },
      { label: 'Pick Boost', val: 35, prefix: '+', suffix: '%' },
      { label: 'Battery Shift', val: 16, suffix: ' hrs' },
      { label: 'Languages', val: 40, suffix: '+ Supported' }
    ],
    blueprint: {
      controller: 'Dual Beamforming Noise-Cancellation Acoustic DSP Engine',
      connectivity: 'Encrypted Industrial BLE 5.1 with Fast Reconnect',
      protocols: 'Vocollect Voice Interface, SAP EWM Voice Direct, WMS Bridge',
      roiMetric: 'Hands-free, eyes-free picking boosts order accuracy to 99.99%'
    }
  }
];
