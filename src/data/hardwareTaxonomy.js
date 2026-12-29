// Official ATPL Hardware Navigation Structure (11 Categories & 61 Subcategories with descriptions)
export const HARDWARE_CATEGORIES = [
  {
    id: 'barcode-scanners',
    label: 'Barcode Scanners',
    description: 'General purpose, rugged, ultra-rugged, multi-plane, healthcare, and fixed-mount 1D/2D barcode scanners.',
    subTypes: [
      { id: 'general-purpose-scanners', label: 'General Purpose Scanners', tagline: 'Fast, reliable 1D/2D handheld scanners for retail counters, packing benches, and everyday dispatch.', previewImage: '/assets/images/hardware/voyager-1470g/voyager-1470g-1.webp' },
      { id: 'rugged-scanners', label: 'Rugged Scanners', tagline: 'Cordless and impact-resistant 2D barcode scanners built for active warehouse and logistics floors.', previewImage: '/assets/images/hardware/voyager-1472g/voyager-1472g-1.webp' },
      { id: 'ultra-rugged-scanners', label: 'Ultra-Rugged Scanners', tagline: 'IP67/IP68 heavy-duty scanners engineered for 3m drops, sub-zero docks, and damaged industrial labels.', previewImage: '/assets/images/hardware/granit-ultra-2100i/granit-ultra-2100i-1.webp' },
      { id: 'multi-plane-scanners', label: 'Multi-Plane Scanners', tagline: 'High-speed hands-free presentation and vertical scanners for rapid two-handed item sweep capture.', previewImage: '/assets/images/hardware/solaris-7990g/solaris-7990g-1.webp' },
      { id: 'healthcare-scanners', label: 'Healthcare Scanners', tagline: 'Disinfectant-ready clinical 2D scanners with silent vibration alerts for hospitals, labs, and pharma.', previewImage: '/assets/images/hardware/xenon-ultra-1960h/xenon-ultra-1960h-2.webp' },
      { id: 'fixed-mount-scanners', label: 'Fixed-Mount Scanners', tagline: 'Compact OEM and hands-free fixed-mount 2D imagers for kiosks, jigs, and automated workcells.', previewImage: '/assets/images/hardware/vuquest-3320g/vuquest-3320g-1.webp' }
    ]
  },
  {
    id: 'mobile-computers',
    label: 'Mobile Computers',
    description: 'Handheld, rugged keypad, healthcare, vehicle-mounted, wearable, and RFID-enabled enterprise mobile computers.',
    subTypes: [
      { id: 'handheld-computers', label: 'Handheld Computers', tagline: 'Sleek enterprise Android touch computers with integrated 2D scanning for retail, T&L, and warehousing.', previewImage: '/assets/images/hardware/ct32/ct32-1.webp' },
      { id: 'rugged-handheld-computers', label: 'Rugged Handheld Computers', tagline: 'Physical keypad and pistol-grip warehouse terminals built for all-shift picking and inventory control.', previewImage: '/assets/images/hardware/ck62/ck62-1.webp' },
      { id: 'healthcare-mobile-computers', label: 'Healthcare Mobile Computers', tagline: 'Disinfectant-ready enterprise Android handhelds for patient ID, specimen tracking, and clinical care.', previewImage: '/assets/images/hardware/ct37/ct37-1.webp' },
      { id: 'vehicle-mounted-computers', label: 'Vehicle-Mounted Computers', tagline: 'Heavy-duty forklift and yard terminals with long-range scanning for distribution and cold-chain fleets.', previewImage: '/assets/images/hardware/ck67/ck67-1.webp' },
      { id: 'wearable-computers', label: 'Wearable Computers', tagline: 'Wrist-mounted and voice-directed hands-free computing systems that boost warehouse picking speed.', previewVideo: '/assets/videos/voice_headset_360.mp4' },
      { id: 'handheld-rfid-computers', label: 'Handheld RFID Computers', tagline: 'Rugged mobile computers paired with UHF RFID capture for high-speed item and pallet traceability.', previewImage: '/assets/images/hardware/ct47/ct47-1.webp' }
    ]
  },
  {
    id: 'tablets',
    label: 'Tablets',
    description: 'Rugged, industrial, enterprise, and healthcare tablets built for demanding shopfloor and field workflows.',
    subTypes: [
      { id: 'rugged-tablets', label: 'Rugged Tablets', tagline: 'Drop-tested 8-inch and 10-inch enterprise Android tablets with integrated barcode scanning and Wi-Fi 6.', previewImage: '/assets/images/hardware/zebra/et40.webp' },
      { id: 'industrial-tablets', label: 'Industrial Tablets', tagline: 'Sunlight-readable 1000-nit shopfloor tablets for MES, digital SOPs, inspections, and forklift docks.', previewVideo: '/assets/videos/mobility_tablet_360.mp4' },
      { id: 'enterprise-tablets', label: 'Enterprise Tablets', tagline: 'Thin-and-light business tablets with multi-year security lifecycles for retail, POS, and field service.', previewImage: '/assets/images/hardware/zebra/et40.webp' },
      { id: 'healthcare-tablets', label: 'Healthcare Tablets', tagline: 'Sanitizable clinical tablets designed for bedside documentation, pharmacy rounds, and lab workflows.', previewVideo: '/assets/videos/touch_computer_360.mp4' }
    ]
  },
  {
    id: 'printers',
    label: 'Printers',
    description: 'Desktop, industrial, mobile, RFID, card printers, and high-speed OEM print engines.',
    subTypes: [
      { id: 'desktop-printers', label: 'Desktop Printers', tagline: 'Compact thermal transfer and direct thermal label printers for dispatch desks, retail, and labs.', previewVideo: '/assets/videos/printer_desktop_360.mp4' },
      { id: 'industrial-printers', label: 'Industrial Printers', tagline: '24/7 all-metal industrial printers with up to 600 DPI precision and inline barcode verification.', previewVideo: '/assets/videos/px940_printer_360.mp4' },
      { id: 'mobile-printers', label: 'Mobile Printers', tagline: 'Rugged belt-worn portable printers for on-the-spot shelf, receiving, and field delivery labeling.', previewVideo: '/assets/videos/printer_mobile_360.mp4' },
      { id: 'rfid-printers', label: 'RFID Printers', tagline: 'High-speed UHF RFID printers that encode and print standard and on-metal smart labels in one pass.', previewVideo: '/assets/videos/printer_rfid_360.mp4' },
      { id: 'card-printers', label: 'Card Printers', tagline: 'High-definition single- and dual-sided ID badge and smart access card printers for enterprises.', previewVideo: '/assets/videos/printer_idcard_360.mp4' },
      { id: 'print-engines', label: 'Print Engines', tagline: 'OEM high-duty thermal print engines built for automated print-and-apply packaging lines.', previewVideo: '/assets/videos/printer_highperf_360.mp4' }
    ]
  },
  {
    id: 'printing-supplies',
    label: 'Printing Supplies',
    description: 'Industrial barcode labels, thermal transfer ribbons, wristbands, tags, OEM printheads, and printer accessories.',
    subTypes: [
      { id: 'labels', label: 'Labels', tagline: 'Paper, polyester, cryogenic, and tamper-evident barcode labels engineered for harsh environments.', previewVideo: '/assets/videos/printer_midrange_360.mp4' },
      { id: 'thermal-ribbons', label: 'Thermal Ribbons', tagline: 'Wax, wax-resin, and full-resin thermal transfer ribbons for smudge- and chemical-resistant prints.', previewVideo: '/assets/videos/printer_highperf_360.mp4' },
      { id: 'wristbands', label: 'Wristbands', tagline: 'Durable direct-thermal patient, visitor, and event wristbands for accurate on-person identification.', previewVideo: '/assets/videos/printer_desktop_360.mp4' },
      { id: 'tags', label: 'Tags', tagline: 'Heavy-duty hang tags, pallet tags, and industrial asset tags for manufacturing and logistics.', previewVideo: '/assets/videos/rfid_antenna_360.mp4' },
      { id: 'printer-printheads', label: 'Printer Printheads', tagline: 'Genuine OEM replacement thermal printheads (203/300/600 DPI) for crisp, zero-void barcodes.', previewVideo: '/assets/videos/px940_printer_360.mp4' },
      { id: 'supplies-printer-accessories', label: 'Printer Accessories', tagline: 'External rewinders, peelers, cutters, platen rollers, and cleaning kits for peak printer uptime.', previewVideo: '/assets/videos/printer_mobile_360.mp4' }
    ]
  },
  {
    id: 'rfid-solutions',
    label: 'RFID Solutions',
    description: 'Handheld and fixed UHF RFID readers, antennas, on-metal tags, smart labels, encoders, and portal infrastructure.',
    subTypes: [
      { id: 'handheld-rfid-readers', label: 'Handheld RFID Readers', tagline: 'Ergonomic UHF RFID sleds capturing 1,300+ tags/sec for rapid store and warehouse cycle counts.', previewImage: '/assets/images/hardware/zebra/rfd40.webp' },
      { id: 'fixed-rfid-readers', label: 'Fixed RFID Readers', tagline: '4-port and 8-port industrial UHF RFID readers for automated dock doors and conveyor portals.', previewImage: '/assets/images/hardware/zebra/fx9600.webp' },
      { id: 'rfid-antennas', label: 'RFID Antennas', tagline: 'High-gain circular and linear polarized UHF RFID antennas for wide-area dock and zone coverage.', previewVideo: '/assets/videos/rfid_antenna_360.mp4' },
      { id: 'rfid-tags', label: 'RFID Tags', tagline: 'Rugged on-metal, high-temperature, and returnable transport item (RTI) UHF RFID hard tags.', previewVideo: '/assets/videos/rfid_antenna_360.mp4' },
      { id: 'rfid-labels', label: 'RFID Labels', tagline: 'Printable smart UHF RFID inlays and adhesive labels for carton, pallet, and item-level tracking.', previewVideo: '/assets/videos/printer_rfid_360.mp4' },
      { id: 'rfid-encoders', label: 'RFID Encoders', tagline: 'Desktop and inline UHF RFID encoding stations for serialized EPC Gen2 commissioning.', previewImage: '/assets/images/hardware/zebra/fxr90.webp' },
      { id: 'rfid-infrastructure', label: 'RFID Infrastructure', tagline: 'Turnkey dock-door RFID portals, light stacks, GPIO sensors, and overhead transition readers.', previewImage: '/assets/images/hardware/zebra/fx9600.webp' }
    ]
  },
  {
    id: 'fixed-industrial-scanners',
    label: 'Fixed Industrial Scanners',
    description: 'Fixed-mount barcode scanners, industrial readers, high-speed conveyor scanners, and track-and-trace systems.',
    subTypes: [
      { id: 'fixed-mount-barcode-scanners', label: 'Fixed-Mount Barcode Scanners', tagline: 'Compact IP65 fixed-mount 2D and DPM readers built for PCB lines and automated assembly cells.', previewImage: '/assets/images/hardware/hf800/hf800-1.webp' },
      { id: 'industrial-barcode-readers', label: 'Industrial Barcode Readers', tagline: 'Autofocus industrial readers with PROFINET, EtherNet/IP, and Modbus TCP PLC connectivity.', previewImage: '/assets/images/hardware/hf810/hf810-1.webp' },
      { id: 'high-speed-scanners', label: 'High-Speed Scanners', tagline: 'Ultra-fast conveyor scanners reading multi-code cartons and moving parcels at up to 3.5 m/s.', previewVideo: '/assets/videos/scanner_conveyor_360.mp4' },
      { id: 'track-and-trace-scanners', label: 'Track-and-Trace Scanners', tagline: 'Automated serialization and aggregation readers ensuring 100% end-to-end line traceability.', previewImage: '/assets/images/hardware/hf810/hf810-1.webp' }
    ]
  },
  {
    id: 'machine-vision-systems',
    label: 'Machine Vision Systems',
    description: 'Smart cameras, vision sensors, industrial cameras, automated vision inspection systems, and accessories.',
    subTypes: [
      { id: 'smart-cameras', label: 'Smart Cameras', tagline: 'All-in-one industrial smart cameras for automated barcode decoding, OCR, and defect inspection.', previewVideo: '/assets/videos/scanner_conveyor_360.mp4' },
      { id: 'vision-sensors', label: 'Vision Sensors', tagline: 'Compact presence/absence, label alignment, and part orientation sensors for high-speed lines.', previewImage: '/assets/images/hardware/hf800/hf800-1.webp' },
      { id: 'industrial-cameras', label: 'Industrial Cameras', tagline: 'High-resolution GigE and USB3 industrial cameras engineered for precision quality control.', previewImage: '/assets/images/hardware/hf810/hf810-1.webp' },
      { id: 'vision-inspection-systems', label: 'Vision Inspection Systems', tagline: 'Turnkey inline AI vision and laser verification rigs for zero-defect manufacturing compliance.', previewVideo: '/assets/videos/laser_marker_360.mp4' },
      { id: 'machine-vision-accessories', label: 'Machine Vision Accessories', tagline: 'C-mount lenses, ring/bar LED illuminators, optical filters, and industrial mounting brackets.', previewVideo: '/assets/videos/uv_laser_360.mp4' }
    ]
  },
  {
    id: 'interactive-kiosks',
    label: 'Interactive Kiosks',
    description: 'Self-service, self-checkout, customer service, information, digital signage, and touchscreen kiosk systems.',
    subTypes: [
      { id: 'self-service-kiosks', label: 'Self-Service Kiosks', tagline: 'Modular self-service kiosks with integrated 2D scanners and thermal printers for fast check-ins.', previewVideo: '/assets/videos/kiosk_360.mp4' },
      { id: 'self-checkout-kiosks', label: 'Self-Checkout Kiosks', tagline: 'Streamlined retail and canteen self-checkout terminals engineered to eliminate queue times.', previewVideo: '/assets/videos/kiosk_360.mp4' },
      { id: 'customer-service-kiosks', label: 'Customer Service Kiosks', tagline: 'Interactive reception, driver gate-entry, and visitor badge issuance kiosks for enterprise sites.', previewVideo: '/assets/videos/kiosk_360.mp4' },
      { id: 'information-kiosks', label: 'Information Kiosks', tagline: 'Interactive wayfinding, HR self-service, and plant floor SOP lookup touchscreen terminals.', previewVideo: '/assets/videos/touch_computer_360.mp4' },
      { id: 'digital-signage-kiosks', label: 'Digital Signage Kiosks', tagline: 'High-brightness commercial display kiosks for live factory KPIs, safety alerts, and promotions.', previewVideo: '/assets/videos/touch_computer_360.mp4' },
      { id: 'touchscreen-kiosks', label: 'Touchscreen Kiosks', tagline: 'Rugged 10-point capacitive touchscreen kiosks built for 24/7 commercial and industrial operation.', previewVideo: '/assets/videos/kiosk_360.mp4' }
    ]
  },
  {
    id: 'point-of-sale',
    label: 'Point of Sale (POS)',
    description: 'Enterprise POS terminals, all-in-one touchscreen POS systems, customer displays, and retail peripherals.',
    subTypes: [
      { id: 'pos-terminals', label: 'POS Terminals', tagline: 'Reliable retail and warehouse counter billing terminals built for continuous daily transactions.', previewVideo: '/assets/videos/touch_computer_360.mp4' },
      { id: 'all-in-one-pos', label: 'All-in-One POS Systems', tagline: 'Fanless all-in-one POS workstations combining compute, touchscreen, and peripheral ports.', previewVideo: '/assets/videos/touch_computer_360.mp4' },
      { id: 'touchscreen-pos', label: 'Touchscreen POS Systems', tagline: 'Responsive industrial-grade multi-touch POS monitors sealed against dust and counter spills.', previewVideo: '/assets/videos/touch_computer_360.mp4' },
      { id: 'customer-displays', label: 'Customer Displays', tagline: 'Crisp secondary customer-facing pole and rear displays for order verification and QR payments.', previewVideo: '/assets/videos/kiosk_360.mp4' },
      { id: 'pos-peripherals', label: 'POS Peripherals', tagline: 'Cash drawers, receipt printers, hands-free barcode scanners, and magnetic/RFID card readers.', previewImage: '/assets/images/hardware/genesis-xp-7680g/genesis-xp-7680g-1.webp' }
    ]
  },
  {
    id: 'accessories',
    label: 'Accessories',
    description: 'OEM cradles, docks, batteries, power supplies, mounting solutions, and cables for scanners, printers, and mobile computers.',
    subTypes: [
      { id: 'scanner-accessories', label: 'Scanner Accessories', tagline: 'Presentation stands, holsters, protective rubber boots, and replacement scanner bases.', previewImage: '/assets/images/hardware/voyager-1472g/voyager-1472g-3.webp' },
      { id: 'printer-accessories', label: 'Printer Accessories', tagline: 'Media spindles, peel-and-present modules, rotary cutters, and Ethernet/Wi-Fi upgrade cards.', previewVideo: '/assets/videos/printer_midrange_360.mp4' },
      { id: 'mobile-computer-accessories', label: 'Mobile Computer Accessories', tagline: 'Snap-on trigger handles, hand straps, rugged cases, and screen protectors for handhelds.', previewImage: '/assets/images/hardware/ck62/ck62-2.webp' },
      { id: 'charging-cradles-docks', label: 'Charging Cradles & Docks', tagline: 'Single-slot and 4/5-bay multi-device charging cradles and Ethernet communication docks.', previewImage: '/assets/images/hardware/voyager-1472g/voyager-1472g-4.webp' },
      { id: 'batteries-power-supplies', label: 'Batteries & Power Supplies', tagline: 'Genuine OEM extended-life hot-swap batteries, quad battery chargers, and power adapters.', previewImage: '/assets/images/hardware/ct45/ct45-2.webp' },
      { id: 'mounting-solutions', label: 'Mounting Solutions', tagline: 'Heavy-duty RAM forklift mounts, conveyor brackets, wall mounts, and VESA arms.', previewImage: '/assets/images/hardware/hf810/hf810-4.webp' },
      { id: 'cables-connectivity', label: 'Cables & Connectivity Accessories', tagline: 'Shielded USB, RS-232 serial, M12 industrial Ethernet, and coiled power/data cables.', previewImage: '/assets/images/hardware/hf810/hf810-1.webp' }
    ]
  }
];

export const HARDWARE_BRANDS = [
  { id: 'honeywell', name: 'Honeywell', tagline: 'Industrial Scanners, Mobility Edge & Smart Printing', accent: '#dc2626' },
  { id: 'zebra', name: 'Zebra', tagline: 'Enterprise AIDC, Barcode, RFID & Mobile Computing', accent: '#0f172a' },
  { id: 'brady', name: 'Brady', tagline: 'Industrial Labeling, Printers & Identification', accent: '#0071ba' },
  { id: 'datalogic', name: 'Datalogic', tagline: 'Industrial Barcode, DPM & Machine Vision Systems', accent: '#0284c7' },
  { id: 'printronix', name: 'TSC / Printronix', tagline: 'Mission-Critical 24/7 Industrial & RFID Printing', accent: '#0369a1' },
  { id: 'newland', name: 'Newland', tagline: 'High-Value 2D Presentation & Handheld Scanning', accent: '#0d9488' },
  { id: 'cipherlab', name: 'CipherLab', tagline: 'Rugged Field Mobility & Wearable Ring Scanners', accent: '#2563eb' },
  { id: 'other', name: 'ATPL & Specialist OEMs', tagline: 'HID Fargo, Advantech, Forbes Macsa, Telesis & Vocollect', accent: '#475569' }
];

// Top-brand priority order per hardware category
export const CATEGORY_BRAND_PRIORITY = {
  'barcode-scanners': ['honeywell', 'zebra', 'datalogic', 'brady', 'newland', 'cipherlab', 'other'],
  'mobile-computers': ['honeywell', 'zebra', 'cipherlab', 'other'],
  'tablets': ['zebra', 'honeywell', 'other'],
  'printers': ['printronix', 'honeywell', 'brady', 'zebra', 'other'],
  'printing-supplies': ['brady', 'zebra', 'honeywell', 'printronix', 'other'],
  'rfid-solutions': ['zebra', 'printronix', 'honeywell', 'other'],
  'fixed-industrial-scanners': ['honeywell', 'zebra', 'datalogic', 'other'],
  'machine-vision-systems': ['honeywell', 'zebra', 'datalogic', 'other'],
  'interactive-kiosks': ['other', 'zebra', 'honeywell'],
  'point-of-sale': ['other', 'honeywell', 'zebra'],
  'accessories': ['honeywell', 'zebra', 'brady', 'printronix', 'datalogic', 'other']
};

export function getOrderedBrandsForCategory(categoryId) {
  const order = CATEGORY_BRAND_PRIORITY[categoryId] || HARDWARE_BRANDS.map((b) => b.id);
  const byId = Object.fromEntries(HARDWARE_BRANDS.map((b) => [b.id, b]));
  const ordered = order.map((id) => byId[id]).filter(Boolean);
  for (const b of HARDWARE_BRANDS) {
    if (!ordered.some((x) => x.id === b.id)) ordered.push(b);
  }
  return ordered;
}

export function resolveProductBrand(item) {
  if (item.brand) return item.brand;
  const hay = `${item.oem || ''} ${item.title || ''}`.toLowerCase();
  if (hay.includes('honeywell')) return 'honeywell';
  if (hay.includes('zebra')) return 'zebra';
  if (hay.includes('brady')) return 'brady';
  if (hay.includes('datalogic')) return 'datalogic';
  if (hay.includes('printronix') || hay.includes('tsc')) return 'printronix';
  if (hay.includes('newland')) return 'newland';
  if (hay.includes('cipherlab')) return 'cipherlab';
  return 'other';
}

export function resolveProductCategory(item) {
  const c = (item.category || '').toLowerCase();
  const id = (item.id || '').toLowerCase();
  if (c === 'scanners' || c === 'barcode-scanners') return 'barcode-scanners';
  if (c === 'mobility' || c === 'mobile-computers') {
    if (id.includes('tablet') || id.includes('et40')) return 'tablets';
    return 'mobile-computers';
  }
  if (c === 'tablets') return 'tablets';
  if (c === 'printers') return 'printers';
  if (c === 'rfid' || c === 'rfid-solutions') return 'rfid-solutions';
  if (c === 'plc' || c === 'fixed-industrial-scanners') return 'fixed-industrial-scanners';
  if (c === 'marking' || c === 'machine-vision-systems') return 'machine-vision-systems';
  if (c === 'kiosk' || c === 'interactive-kiosks') return 'interactive-kiosks';
  if (c === 'touch') {
    if (id.includes('kiosk')) return 'interactive-kiosks';
    if (id.includes('voice')) return 'mobile-computers';
    return 'point-of-sale';
  }
  if (c === 'voice') return 'mobile-computers';
  return c || 'barcode-scanners';
}

export function resolveProductSubTypes(item) {
  const id = (item.id || '').toLowerCase();
  const cat = resolveProductCategory(item);

  if (cat === 'barcode-scanners') {
    if (id.includes('1960h') || id.includes('1962h')) return ['healthcare-scanners'];
    if (id.includes('granit') || id.includes('highperf') || id.includes('dpm')) return ['ultra-rugged-scanners'];
    if (id.includes('7680') || id.includes('7990') || id.includes('handsfree')) return ['multi-plane-scanners'];
    if (id.includes('3320')) return ['fixed-mount-scanners'];
    if (id.includes('1472') || id.includes('wearable')) return ['rugged-scanners'];
    return ['general-purpose-scanners'];
  }
  if (cat === 'mobile-computers') {
    if (id.includes('voice') || id.includes('wt6400')) return ['wearable-computers'];
    if (id.includes('ck62') || id.includes('ck67') || id.includes('ct47') || id.includes('field')) return ['rugged-handheld-computers'];
    if (id.includes('ct37')) return ['healthcare-mobile-computers', 'handheld-computers'];
    return ['handheld-computers'];
  }
  if (cat === 'tablets') return ['industrial-tablets', 'rugged-tablets'];
  if (cat === 'printers') {
    if (id.includes('desktop')) return ['desktop-printers'];
    if (id.includes('mobile')) return ['mobile-printers'];
    if (id.includes('rfid')) return ['rfid-printers'];
    if (id.includes('idcard')) return ['card-printers'];
    return ['industrial-printers'];
  }
  if (cat === 'fixed-industrial-scanners') {
    if (id.includes('conveyor')) return ['high-speed-scanners', 'track-and-trace-scanners'];
    if (id.includes('hf810')) return ['industrial-barcode-readers', 'track-and-trace-scanners'];
    return ['fixed-mount-barcode-scanners'];
  }
  if (cat === 'machine-vision-systems') return ['vision-inspection-systems'];
  if (cat === 'interactive-kiosks') return ['self-service-kiosks', 'touchscreen-kiosks'];
  if (cat === 'point-of-sale') return ['touchscreen-pos', 'pos-terminals'];
  return [];
}
