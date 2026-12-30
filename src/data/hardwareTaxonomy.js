// Official ATPL Hardware Navigation Structure (11 Categories & 61 Subcategories with descriptions)
export const HARDWARE_CATEGORIES = [
  {
    id: 'barcode-scanners',
    label: 'Barcode Scanners',
    categoryImage: '/assets/images/hardware/collages/barcode-scanners.jpg?v=3',
    seoTitle: 'Barcode Scanners — General, Rugged & Fixed-Mount | ATPL',
    seoDescription: 'Shop general-purpose, rugged, ultra-rugged, multi-plane, healthcare and fixed-mount 1D/2D barcode scanners for retail, warehouse and industrial use. Enquire now.',
    seoBody: 'From entry-level 1D laser scanners to ultra-rugged 2D imagers built for drop-heavy warehouse use, our barcode scanner range covers retail checkout, light industrial and heavy-duty manufacturing environments — including Bluetooth cordless and traditional corded models.',
    description: 'General-purpose, rugged, ultra-rugged, multi-plane, healthcare, and fixed-mount 1D/2D barcode scanners.',
    subTypes: [
      { id: 'general-purpose-scanners', label: 'General Purpose Scanners', tagline: 'Fast, reliable 1D/2D corded and Bluetooth cordless handheld scanners for retail counters, packing benches, and everyday dispatch.', seoBody: 'Ideal for retail checkout counters, packing stations and light-duty dispatch operations, our general-purpose 1D/2D corded and Bluetooth cordless scanners deliver fast, accurate reads at an affordable price point for everyday barcode scanning needs.', previewImage: '/assets/images/hardware/scanners-combined/general-purpose-scanners.jpg?v=2' },
      { id: 'rugged-scanners', label: 'Rugged Scanners', tagline: 'Cordless and impact-resistant 2D barcode scanners from TVS, Newland, and Honeywell built for active warehouse and logistics floors.', seoBody: 'Built to survive daily drops and bumps on busy warehouse and logistics floors, our rugged 2D scanners from TVS Electronics, Newland, and Honeywell combine extended wireless range with impact-resistant housings for reliable all-shift performance.', previewImage: '/assets/images/hardware/scanners-combined/rugged-scanners.jpg?v=4' },
      { id: 'ultra-rugged-scanners', label: 'Ultra-Rugged Scanners', tagline: 'IP67/IP68 heavy-duty scanners engineered for 3m drops, sub-zero docks, and damaged industrial labels.', seoBody: 'Engineered for the harshest environments, our IP67/IP68 ultra-rugged scanners withstand 3-metre drops, sub-zero cold-storage docks and heavily damaged or poorly printed industrial labels without missing a read.', previewImage: '/assets/images/hardware/scanners-combined/ultra-rugged-scanners.jpg?v=3' },
      { id: 'multi-plane-scanners', label: 'Multi-Plane Scanners', tagline: 'High-speed hands-free presentation and vertical scanners for rapid two-handed item sweep capture.', seoBody: 'Speed up checkout and sortation with hands-free multi-plane presentation scanners that read barcodes from multiple angles instantly, enabling rapid two-handed item sweeps without re-orienting products.', previewImage: '/assets/images/hardware/scanners-combined/multi-plane-scanners.jpg' },
      { id: 'healthcare-scanners', label: 'Healthcare Scanners', tagline: 'Disinfectant-ready clinical 2D scanners with silent vibration alerts for hospitals, labs, and pharma.', seoBody: 'Purpose-built for clinical environments, our disinfectant-ready healthcare scanners support patient ID, specimen tracking and medication verification with silent vibration alerts suited to hospitals, labs and pharma settings.', previewImage: '/assets/images/hardware/scanners-combined/healthcare-scanners.jpg?v=3' },
      { id: 'fixed-mount-scanners', label: 'Fixed-Mount Scanners', tagline: 'Compact OEM and hands-free fixed-mount 2D imagers from Zebra and Honeywell for kiosks, jigs, and automated workcells.', seoBody: 'Integrate compact OEM fixed-mount 2D imagers from Zebra and Honeywell into kiosks, assembly jigs and automated workcells for continuous, hands-free barcode capture in self-service and production-line applications.', previewImage: '/assets/images/hardware/scanners-combined/fixed-mount-scanners.jpg?v=2' }
    ]
  },
  {
    id: 'mobile-computers',
    label: 'Mobile Computers',
    categoryImage: '/assets/images/hardware/collages/mobile-computers.jpg?v=3',
    seoTitle: 'Rugged Mobile Computers (HHD) — Handheld & RFID | ATPL',
    seoDescription: 'Enterprise mobile computers (HHDs): handheld, rugged keypad, healthcare, vehicle-mounted, wearable, and RFID-enabled devices for warehousing, retail and field ops.',
    seoBody: 'Equip field and warehouse teams with Android rugged handhelds, vehicle-mounted forklift terminals and wearable computers engineered for continuous scanning, real-time data capture and all-shift battery life in demanding industrial conditions.',
    description: 'Handheld, rugged keypad, healthcare, vehicle-mounted, wearable, and RFID-enabled enterprise mobile computers.',
    subTypes: [
      { id: 'handheld-computers', label: 'Handheld Computers', tagline: 'Sleek enterprise Android touch computers from Newland and TVS Electronics with integrated 2D scanning for retail, T&L, and warehousing.', seoBody: 'Combine smartphone-style usability with integrated 2D barcode scanning in our enterprise Android handheld computers from Newland and TVS Electronics — built for retail associates, transport & logistics teams and general warehouse data capture.', previewImage: '/assets/images/hardware/first5-combined/mc-handheld.jpg?v=2' },
      { id: 'rugged-handheld-computers', label: 'Rugged Handheld Computers', tagline: 'Honeywell CT70 and Zebra physical-keypad warehouse terminals built for all-shift picking and inventory control.', seoBody: 'Keep pickers productive all shift long with rugged handheld computers including Honeywell CT70 and Zebra pistol-grip terminals engineered for continuous scanning, drop resistance and reliable inventory control on the warehouse floor.', previewImage: '/assets/images/hardware/first5-combined/mc-rugged.jpg?v=2' },
      { id: 'healthcare-mobile-computers', label: 'Healthcare Mobile Computers', tagline: 'White disinfectant-ready enterprise Android handhelds for patient ID, specimen tracking, and clinical care.', seoBody: 'Support safe, compliant clinical workflows with white disinfectant-ready Android mobile computers purpose-built for patient identification, specimen tracking and point-of-care data capture in hospitals and labs.', previewImage: '/assets/images/hardware/first5-combined/mc-healthcare.jpg?v=2' },
      { id: 'vehicle-mounted-computers', label: 'Vehicle-Mounted Computers', tagline: 'Heavy-duty forklift and yard terminals with long-range scanning for distribution and cold-chain fleets.', seoBody: 'Equip forklifts and yard vehicles with heavy-duty vehicle-mounted computers offering long-range scanning and rugged sealing for distribution centers and cold-chain fleet operations.', previewImage: '/assets/images/hardware/first5-combined/mc-vehicle.jpg' },
      { id: 'wearable-computers', label: 'Wearable Computers', tagline: 'Wrist-mounted computers (Honeywell CW45) and hand-mounted ring scanners (Zebra RS6100) that boost warehouse picking speed.', seoBody: 'Boost picking speed and accuracy with wrist-mounted wearable computers and back-of-hand ring scanners from Honeywell and Zebra that let warehouse staff work completely hands-free during pick, pack and put-away tasks.', previewImage: '/assets/images/hardware/first5-combined/mc-wearable.jpg?v=3' },
      { id: 'handheld-rfid-computers', label: 'Handheld RFID Computers', tagline: 'Zebra MC3300xR and UHF RFID mobile computers for high-speed item and pallet traceability.', seoBody: 'Capture item- and pallet-level data in seconds with integrated UHF RFID handheld computers like the Zebra MC3300xR — enabling high-speed cycle counts, receiving and traceability across your supply chain.', previewImage: '/assets/images/hardware/first5-combined/mc-rfid.jpg?v=2' }
    ]
  },
  {
    id: 'tablets',
    label: 'Tablets',
    categoryImage: '/assets/images/hardware/collages/tablets.jpg?v=4',
    seoBody: 'Deploy IP65-rated Unitech, Newland, and Honeywell Android and Windows tablets for shop-floor data entry, field service documentation and clinical workflows — built to survive drops, dust and disinfectant cleaning cycles.',
    description: 'Rugged Unitech tablets, lightweight EDA10A-class enterprise tablets, and healthcare tablets for shop-floor and field workflows.',
    subTypes: [
      { id: 'rugged-tablets', label: 'Rugged Tablets', tagline: '10.1-inch optically bonded rugged tablets including Honeywell RT10A (FlexRange dual-lens imager) and Unitech RT112 / TB85 built for shop-floor and field workflows.', previewImage: '/assets/images/hardware/first5-combined/tab-rugged.jpg?v=3' },
      { id: 'lightweight-tablets', label: 'Lightweight Tablets', tagline: 'Rugged yet lightweight 10-inch enterprise tablets including Honeywell ScanPal EDA10A (5G, Wi-Fi 6, high-resolution screen) and Newland SD100 for retail and field service.', previewImage: '/assets/images/hardware/first5-combined/tab-lightweight.jpg?v=1' },
      { id: 'healthcare-tablets', label: 'Healthcare Tablets', tagline: 'Sanitizable clinical tablets designed for bedside documentation, pharmacy rounds, and lab workflows.', previewImage: '/assets/images/hardware/first5-combined/tab-healthcare.jpg?v=2' }
    ]
  },
  {
    id: 'printers',
    label: 'Printers',
    categoryImage: '/assets/images/hardware/collages/printers.jpg?v=5',
    seoBody: 'Our printer range spans compact desktop label printers (TSC TE210, TSC TTP-244 Pro, Zebra ZD230, Honeywell PC42E-T) to enterprise-grade 24/7 industrial printers with inline barcode verification and RFID encoding.',
    description: 'Desktop (TSC, Zebra, Honeywell), industrial, mobile, RFID, card printers, and high-speed OEM print engines.',
    subTypes: [
      { id: 'desktop-printers', label: 'Desktop Printers', tagline: 'Compact thermal transfer and direct thermal desktop printers including TSC TE210, TSC TTP-244 Pro, Zebra ZD230, and Honeywell PC42E-T.', previewImage: '/assets/images/hardware/first5-combined/pr-desktop.jpg?v=2' },
      { id: 'industrial-printers', label: 'Industrial Printers', tagline: '24/7 all-metal industrial printers with up to 600 DPI precision and inline barcode verification.', previewImage: '/assets/images/hardware/first5-combined/pr-industrial.jpg' },
      { id: 'mobile-printers', label: 'Mobile Printers', tagline: 'Rugged belt-worn portable printers for on-the-spot shelf, receiving, and field delivery labeling.', previewImage: '/assets/images/hardware/first5-combined/pr-mobile.jpg' },
      { id: 'rfid-printers', label: 'RFID Printers', tagline: 'High-speed UHF RFID printers that encode and print standard and on-metal smart labels in one pass.', previewImage: '/assets/images/hardware/first5-combined/pr-rfid.jpg' },
      { id: 'card-printers', label: 'Card Printers', tagline: 'High-definition single- and dual-sided ID badge and smart access card printers for enterprises.', previewImage: '/assets/images/hardware/first5-combined/pr-card.jpg' },
      { id: 'print-engines', label: 'Print Engines', tagline: 'OEM high-duty thermal print engines built for automated print-and-apply packaging lines.', previewImage: '/assets/images/hardware/first5-combined/pr-engines.jpg' }
    ]
  },
  {
    id: 'printing-supplies',
    label: 'Printing Supplies',
    categoryImage: '/assets/images/hardware/collages/printing-supplies.jpg?v=4',
    seoBody: 'Keep your print operations running with color and transparent barcode labels, genuine thermal transfer ribbons, custom ATPL industrial tags, OEM printheads, power adapters, and printer spare parts.',
    description: 'Color and transparent barcode labels, thermal transfer ribbons, ATPL custom tags, OEM printheads, and printer accessories.',
    subTypes: [
      { id: 'labels', label: 'Labels', tagline: 'Pre-printed multi-color barcode stickers and clear transparent BOPP/polyester labels engineered for retail, automotive, logistics, and industrial environments.', previewImage: '/assets/images/hardware/first5-combined/sup-labels.jpg?v=5' },
      { id: 'thermal-ribbons', label: 'Thermal Ribbons', tagline: 'Wax, wax-resin, and full-resin thermal transfer ribbons for smudge- and chemical-resistant prints.', previewImage: '/assets/images/hardware/first5-combined/sup-ribbons.jpg?v=2' },
      { id: 'tags', label: 'Tags', tagline: 'ATPL custom industrial barcode hang tags, waterproof pallet tags, and heavy-duty asset tags for manufacturing and logistics.', previewImage: '/assets/images/hardware/first5-combined/sup-tags.jpg?v=4' },
      { id: 'printer-printheads', label: 'Printer Printheads', tagline: 'Genuine OEM replacement thermal printheads (203/300/600 DPI) for crisp, zero-void barcodes.', previewImage: '/assets/images/hardware/first5-combined/sup-printheads.jpg?v=2' },
      { id: 'supplies-printer-accessories', label: 'Printer Accessories', tagline: 'Genuine thermal printheads (headers), 24V power adapters & power supplies, thermal ribbons, and precision stepper motors.', previewImage: '/assets/images/hardware/first5-combined/sup-accessories.jpg?v=3' }
    ]
  },
  {
    id: 'rfid-solutions',
    label: 'RFID Solutions',
    categoryImage: '/assets/images/hardware/collages/rfid-solutions.jpg?v=3',
    seoBody: 'Enable real-time inventory visibility and automated track-and-trace with UHF RFID handheld readers, fixed portal antennas, on-metal and smart label tags, and RFID-enabled printers/encoders for retail, logistics and manufacturing.',
    description: 'Handheld and fixed UHF RFID readers, antennas, on-metal tags, smart labels, encoders, and portal infrastructure.',
    subTypes: [
      { id: 'handheld-rfid-readers', label: 'Handheld RFID Readers', tagline: 'Ergonomic UHF RFID sleds capturing 1,300+ tags/sec for rapid store and warehouse cycle counts.', previewImage: '/assets/images/hardware/first5-combined/rfid-handheld.jpg' },
      { id: 'fixed-rfid-readers', label: 'Fixed RFID Readers', tagline: '4-port and 8-port industrial UHF RFID readers for automated dock doors and conveyor portals.', previewImage: '/assets/images/hardware/first5-combined/rfid-fixed.jpg?v=2' },
      { id: 'rfid-antennas', label: 'RFID Antennas', tagline: 'High-gain circular and linear polarized UHF RFID antennas for wide-area dock and zone coverage.', previewImage: '/assets/images/hardware/first5-combined/rfid-antennas.jpg' },
      { id: 'rfid-tags', label: 'RFID Tags', tagline: 'Rugged on-metal, high-temperature, and returnable transport item (RTI) UHF RFID hard tags.', previewImage: '/assets/images/hardware/first5-combined/rfid-tags.jpg?v=6' },
      { id: 'rfid-labels', label: 'RFID Labels', tagline: 'ATPL-supplied plain white and color-coded printable UHF RFID smart labels for carton, pallet, and item-level tracking.', previewImage: '/assets/images/hardware/first5-combined/rfid-labels.jpg?v=5' },
      { id: 'rfid-encoders', label: 'RFID Encoders', tagline: 'Desktop and inline UHF RFID encoding stations for serialized EPC Gen2 commissioning.', previewImage: '/assets/images/hardware/first5-combined/rfid-encoders.jpg' },
      { id: 'rfid-infrastructure', label: 'RFID Infrastructure', tagline: 'Turnkey dock-door RFID portals, light stacks, GPIO sensors, and overhead transition readers.', previewImage: '/assets/images/hardware/first5-combined/rfid-infrastructure.jpg' }
    ]
  },
  {
    id: 'fixed-industrial-scanners',
    label: 'Fixed Industrial Scanners',
    categoryImage: '/assets/images/hardware/collages/fixed-industrial-scanners.jpg?v=4',
    seoBody: 'Automate identification on high-speed conveyor lines and packaging stations with fixed-mount 2D scanners engineered for continuous operation, DPM (direct part mark) reading and seamless line integration.',
    description: 'Fixed-mount barcode scanners, industrial readers, high-speed conveyor scanners, and track-and-trace systems.',
    subTypes: [
      { id: 'fixed-mount-barcode-scanners', label: 'Fixed-Mount Barcode Scanners', tagline: 'Compact IP65 fixed-mount 2D and DPM readers built for PCB lines and automated assembly cells.', previewImage: '/assets/images/hardware/last5-combined/fixed-mount-barcode-scanners.jpg?v=2' },
      { id: 'industrial-barcode-readers', label: 'Industrial Barcode Readers', tagline: 'Autofocus industrial readers with PROFINET, EtherNet/IP, and Modbus TCP PLC connectivity.', previewImage: '/assets/images/hardware/last5-combined/industrial-barcode-readers.jpg?v=2' },
      { id: 'high-speed-scanners', label: 'High-Speed Scanners', tagline: 'Ultra-fast conveyor scanners reading multi-code cartons and moving parcels at up to 3.5 m/s.', previewImage: '/assets/images/hardware/last5-combined/high-speed-scanners.jpg?v=2' },
      { id: 'track-and-trace-scanners', label: 'Track-and-Trace Scanners', tagline: 'Automated serialization and aggregation readers ensuring 100% end-to-end line traceability.', previewImage: '/assets/images/hardware/last5-combined/track-and-trace-scanners.jpg?v=2' }
    ]
  },
  {
    id: 'machine-vision-systems',
    label: 'Machine Vision Systems',
    categoryImage: '/assets/images/hardware/collages/machine-vision.jpg?v=5',
    seoBody: 'Improve quality control and traceability with smart cameras and vision inspection systems that combine high-resolution imaging with AI-assisted defect detection and OCR for automated production-line decisions.',
    description: 'Smart cameras, vision sensors, industrial cameras, automated vision inspection systems, and accessories.',
    subTypes: [
      { id: 'smart-cameras', label: 'Smart Cameras', tagline: 'All-in-one industrial smart cameras for automated barcode decoding, OCR, and defect inspection.', previewImage: '/assets/images/hardware/last5-combined/smart-cameras.jpg?v=4' },
      { id: 'vision-sensors', label: 'Vision Sensors', tagline: 'Compact presence/absence, label alignment, and part orientation sensors for high-speed lines.', previewImage: '/assets/images/hardware/last5-combined/vision-sensors.jpg?v=2' },
      { id: 'industrial-cameras', label: 'Industrial Cameras', tagline: 'High-resolution GigE and USB3 industrial cameras engineered for precision quality control.', previewImage: '/assets/images/hardware/last5-combined/industrial-cameras.jpg?v=2' },
      { id: 'vision-inspection-systems', label: 'Vision Inspection Systems', tagline: 'Turnkey inline AI vision and laser verification rigs for zero-defect manufacturing compliance.', previewImage: '/assets/images/hardware/last5-combined/vision-inspection-systems.jpg?v=2' },
      { id: 'machine-vision-accessories', label: 'Machine Vision Accessories', tagline: 'C-mount lenses, ring/bar LED illuminators, optical filters, and industrial mounting brackets.', previewImage: '/assets/images/hardware/last5-combined/machine-vision-accessories.jpg?v=3' }
    ]
  },
  {
    id: 'interactive-kiosks',
    label: 'Interactive Kiosks',
    categoryImage: '/assets/images/hardware/collages/interactive-kiosks.jpg?v=4',
    seoBody: 'Modernize customer-facing touchpoints with self-checkout kiosks, digital signage and interactive information terminals from Datalogic, Zebra, TVS Electronics, Newland, Unitech, and Advantech.',
    description: 'Self-service, self-checkout, customer service, information, digital signage, and touchscreen kiosks from Datalogic, Zebra, TVS, Newland, Unitech & Advantech.',
    subTypes: [
      { id: 'self-service-kiosks', label: 'Self-Service Kiosks', tagline: 'Modular self-service kiosks from Datalogic and Advantech with integrated 2D scanners and thermal printers for fast check-ins.', previewImage: '/assets/images/hardware/last5-combined/self-service-kiosks.jpg?v=3' },
      { id: 'self-checkout-kiosks', label: 'Self-Checkout Kiosks', tagline: 'Datalogic Magellan 9600i and TVS Electronics self-checkout terminals engineered to eliminate retail and canteen queue times.', previewImage: '/assets/images/hardware/last5-combined/self-checkout-kiosks.jpg?v=3' },
      { id: 'customer-service-kiosks', label: 'Customer Service Kiosks', tagline: 'Datalogic Joya Touch and Newland NQuire interactive reception, driver gate-entry, and visitor kiosks for enterprise sites.', previewImage: '/assets/images/hardware/last5-combined/customer-service-kiosks.jpg?v=3' },
      { id: 'information-kiosks', label: 'Information Kiosks', tagline: 'Newland NQuire 1000 and Unitech interactive wayfinding, HR self-service, and plant floor SOP lookup touchscreen terminals.', previewImage: '/assets/images/hardware/last5-combined/information-kiosks.jpg?v=4' },
      { id: 'digital-signage-kiosks', label: 'Digital Signage Kiosks', tagline: 'TVS Electronics and Advantech UTK high-brightness commercial display kiosks for live factory KPIs, safety alerts, and promotions.', previewImage: '/assets/images/hardware/last5-combined/digital-signage-kiosks.jpg?v=4' },
      { id: 'touchscreen-kiosks', label: 'Touchscreen Kiosks', tagline: 'Rugged 10-point capacitive touchscreen kiosks from Unitech and Zebra built for 24/7 commercial and industrial operation.', previewImage: '/assets/images/hardware/last5-combined/touchscreen-kiosks.jpg?v=3' }
    ]
  },
  {
    id: 'point-of-sale',
    label: 'Point of Sale (POS)',
    categoryImage: '/assets/images/hardware/collages/point-of-sale.jpg?v=3',
    seoBody: 'Run checkout operations smoothly with all-in-one touchscreen POS terminals, customer-facing displays and compatible retail peripherals built for high-transaction-volume environments.',
    description: 'Enterprise POS terminals, all-in-one touchscreen POS systems, customer displays, and retail peripherals.',
    subTypes: [
      { id: 'pos-terminals', label: 'POS Terminals', tagline: 'Reliable retail and warehouse counter billing terminals built for continuous daily transactions.', previewImage: '/assets/images/hardware/last5-combined/pos-terminals.jpg?v=2' },
      { id: 'all-in-one-pos', label: 'All-in-One POS Systems', tagline: 'Fanless all-in-one POS workstations combining compute, touchscreen, and peripheral ports.', previewImage: '/assets/images/hardware/last5-combined/all-in-one-pos.jpg?v=2' },
      { id: 'touchscreen-pos', label: 'Touchscreen POS Systems', tagline: 'Responsive industrial-grade multi-touch POS monitors sealed against dust and counter spills.', previewImage: '/assets/images/hardware/last5-combined/touchscreen-pos.jpg?v=2' },
      { id: 'customer-displays', label: 'Customer Displays', tagline: 'Crisp secondary customer-facing pole and rear displays for order verification and QR payments.', previewImage: '/assets/images/hardware/last5-combined/customer-displays.jpg?v=2' },
      { id: 'pos-peripherals', label: 'POS Peripherals', tagline: 'Cash drawers, receipt printers, hands-free barcode scanners, and magnetic/RFID card readers.', previewImage: '/assets/images/hardware/last5-combined/pos-peripherals.jpg?v=2' }
    ]
  },
  {
    id: 'accessories',
    label: 'Accessories',
    categoryImage: '/assets/images/hardware/collages/accessories.jpg?v=5',
    seoBody: 'Extend device uptime and simplify fleet management with OEM-matched charging cradles, docking stations, spare batteries, mounting hardware and cabling for your scanners, printers and mobile computers.',
    description: 'OEM cradles, docks, batteries, power supplies, mounting solutions, and cables for scanners, printers, and mobile computers.',
    subTypes: [
      { id: 'scanner-accessories', label: 'Scanner Accessories', tagline: 'Presentation stands, holsters, protective rubber boots, and replacement scanner bases.', previewImage: '/assets/images/hardware/last5-combined/acc-scanner-accessories.jpg?v=3' },
      { id: 'printer-accessories', label: 'Printer Accessories', tagline: 'Thermal printheads (headers), 24V power adapters & power supplies, thermal ribbons, and precision stepper motors.', previewImage: '/assets/images/hardware/last5-combined/acc-printer-accessories.jpg?v=2' },
      { id: 'mobile-computer-accessories', label: 'Mobile Computer Accessories', tagline: 'Snap-on trigger handles, hand straps, rugged cases, and screen protectors for handhelds.', previewImage: '/assets/images/hardware/last5-combined/acc-mobile-computer-accessories.jpg' },
      { id: 'charging-cradles-docks', label: 'Charging Cradles & Docks', tagline: 'Single-slot and 4/5-bay multi-device charging cradles and Ethernet communication docks.', previewImage: '/assets/images/hardware/last5-combined/acc-charging-cradles-docks.jpg' },
      { id: 'batteries-power-supplies', label: 'Batteries & Power Supplies', tagline: 'Genuine OEM extended-life hot-swap batteries, quad battery chargers, and power adapters.', previewImage: '/assets/images/hardware/last5-combined/acc-batteries-power-supplies.jpg?v=3' },
      { id: 'mounting-solutions', label: 'Mounting Solutions', tagline: 'Heavy-duty RAM forklift mounts, conveyor brackets, wall mounts, and VESA arms.', previewImage: '/assets/images/hardware/last5-combined/acc-mounting-solutions.jpg?v=2' },
      { id: 'cables-connectivity', label: 'Cables & Connectivity Accessories', tagline: 'Shielded USB, RS-232 serial, M12 industrial Ethernet, and coiled power/data cables.', previewImage: '/assets/images/hardware/last5-combined/acc-cables-connectivity.jpg?v=2' }
    ]
  }
];

export const HARDWARE_BRANDS = [
  { id: 'zebra', name: 'Zebra', tagline: 'Enterprise AIDC, Barcode, RFID & Mobile Computing', accent: '#0f172a' },
  { id: 'honeywell', name: 'Brady IPS (Honeywell)', tagline: 'Industrial Scanners, Mobility Edge & Smart Printing', accent: '#dc2626' },
  { id: 'brady', name: 'Brady', tagline: 'Industrial Labeling, Printers & Identification', accent: '#0071ba' },
  { id: 'datalogic', name: 'Datalogic', tagline: 'Industrial Barcode, DPM & Machine Vision Systems', accent: '#0284c7' },
  { id: 'printronix', name: 'TSC / Printronix', tagline: 'Mission-Critical 24/7 Industrial & RFID Printing', accent: '#0369a1' },
  { id: 'newland', name: 'Newland', tagline: 'High-Value 2D Presentation & Handheld Scanning', accent: '#0d9488' },
  { id: 'other', name: 'ATPL & Specialist OEMs', tagline: 'CSL, HID Fargo, Advantech, Forbes Macsa, Telesis & Raiser', accent: '#475569' }
];

// Top-brand priority order per hardware category (CipherLab removed per ATPL partner analysis)
export const CATEGORY_BRAND_PRIORITY = {
  'barcode-scanners': ['zebra', 'honeywell', 'newland', 'datalogic', 'brady', 'other'],
  'mobile-computers': ['honeywell', 'zebra', 'newland', 'other'],
  'tablets': ['other', 'newland', 'honeywell'],
  'printers': ['printronix', 'zebra', 'brady', 'other', 'honeywell'],
  'printing-supplies': ['brady', 'zebra', 'honeywell', 'printronix', 'other'],
  'rfid-solutions': ['other', 'zebra', 'printronix', 'honeywell'],
  'fixed-industrial-scanners': ['datalogic', 'zebra', 'honeywell', 'other'],
  'machine-vision-systems': ['datalogic', 'zebra', 'other'],
  'interactive-kiosks': ['datalogic', 'zebra', 'newland', 'other'],
  'point-of-sale': ['other', 'zebra', 'honeywell'],
  'accessories': ['zebra', 'honeywell', 'brady', 'printronix', 'datalogic', 'other']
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
  if (cat === 'tablets') return ['rugged-tablets', 'lightweight-tablets'];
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

// Top-selling OEM models per category (from ATPL_Brand_Category_Leadership_Analysis.xlsx)
export const TOP_OEM_ENQUIRY_MODELS = [
  // Barcode Scanners — Zebra, Brady IPS (Honeywell), Datalogic, Newland
  { id: 'oem-zebra-ds2200', title: 'Zebra DS2200 Series (DS2208 / DS2278)', category: 'barcode-scanners', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-ds3600', title: 'Zebra DS3600 Ultra-Rugged Series (DS3608 / DS3678)', category: 'barcode-scanners', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-ds8100', title: 'Zebra DS8100 Series (DS8108 / DS8178)', category: 'barcode-scanners', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-li', title: 'Zebra LI Series Linear Imagers (LI2208 / LI4278)', category: 'barcode-scanners', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-brady-granit-xp', title: 'Brady IPS Granit XP 1991iSR / 1991iXR (-20°C to 50°C)', category: 'barcode-scanners', brand: 'honeywell', oem: 'Brady IPS (Honeywell)' },
  { id: 'oem-brady-orbit', title: 'Brady IPS Orbit 7120 / 7180 Presentation Scanner', category: 'barcode-scanners', brand: 'honeywell', oem: 'Brady IPS (Honeywell)' },
  { id: 'oem-datalogic-ps9600', title: 'Datalogic PowerScan PS9600 Rugged Handheld', category: 'barcode-scanners', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-newland-hr32', title: 'Newland HR32 Marlin Rugged 2D Barcode Scanner', category: 'barcode-scanners', brand: 'newland', oem: 'Newland' },
  { id: 'oem-tvs-bs-c101', title: 'TVS Electronics BS-C101 / BS-i201G Rugged Barcode Scanner', category: 'barcode-scanners', brand: 'other', oem: 'TVS Electronics' },

  // Mobile Computers — Honeywell, Zebra, Newland, TVS Electronics
  { id: 'oem-zebra-mc9400', title: 'Zebra MC9400 / MC9450 Ultra-Rugged Mobile Computer', category: 'mobile-computers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-mc3300xr', title: 'Zebra MC3300xR / MC3330xR Integrated UHF RFID Mobile Computer', category: 'mobile-computers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-mc3400', title: 'Zebra MC3400 / MC3450 / MC3300x Keyed Handheld', category: 'mobile-computers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-tc52xhc', title: 'Zebra TC52x-HC White Healthcare Mobile Computer', category: 'mobile-computers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-wt6400', title: 'Zebra WT6400 Wearable Computer', category: 'mobile-computers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-newland-mt90', title: 'Newland MT90 Orca Android Handheld Mobile Computer', category: 'mobile-computers', brand: 'newland', oem: 'Newland' },
  { id: 'oem-tvs-hs65', title: 'TVS Electronics HS65 Rugged Android Handheld Mobile Computer', category: 'mobile-computers', brand: 'other', oem: 'TVS Electronics' },
  { id: 'oem-brady-ct70', title: 'Honeywell CT70 Rugged Enterprise Mobile Computer', category: 'mobile-computers', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-honeywell-cw45', title: 'Honeywell CW45 Wearable Computer', category: 'mobile-computers', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-brady-thor', title: 'Honeywell Thor VM1A / VM3A Vehicle-Mounted Computer', category: 'mobile-computers', brand: 'honeywell', oem: 'Honeywell' },

  // Tablets — Unitech, Newland, Honeywell RT10A & ScanPal EDA10A
  { id: 'oem-unitech-rt112', title: 'Unitech RT112 / TB85 / TB170 Rugged Enterprise Tablet', category: 'tablets', brand: 'other', oem: 'Unitech' },
  { id: 'oem-newland-sd100', title: 'Newland SD100 Orion Plus Enterprise Rugged Tablet', category: 'tablets', brand: 'newland', oem: 'Newland' },
  { id: 'oem-honeywell-rt10a', title: 'Honeywell RT10A 10.1" Rugged Tablet (FlexRange Imager)', category: 'tablets', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-honeywell-eda10a', title: 'Honeywell ScanPal EDA10A 10" Lightweight 5G / Wi-Fi 6 Tablet', category: 'tablets', brand: 'honeywell', oem: 'Honeywell' },

  // Printers — TSC OEM, TSC Printronix, Zebra, Honeywell, HID Fargo
  { id: 'oem-tsc-te210', title: 'TSC TE210 / TTP-244 Pro Desktop Barcode Printer', category: 'printers', brand: 'printronix', oem: 'TSC Auto ID' },
  { id: 'oem-tsc-t8000', title: 'TSC Printronix T8000 / T8000 ODV-2D 6-Inch Enterprise Printer', category: 'printers', brand: 'printronix', oem: 'TSC Printronix Auto ID' },
  { id: 'oem-tsc-t6000e', title: 'TSC Printronix T6000e Series (T6204e / T6304e / T6206e / T6306e)', category: 'printers', brand: 'printronix', oem: 'TSC Printronix Auto ID' },
  { id: 'oem-tsc-t4000', title: 'TSC Printronix T4000 (T4204 / T4204 RFID) Compact Industrial', category: 'printers', brand: 'printronix', oem: 'TSC Printronix Auto ID' },
  { id: 'oem-tsc-t800', title: 'TSC Printronix T800 / T800 RFID 4" Desktop Printer', category: 'printers', brand: 'printronix', oem: 'TSC Printronix Auto ID' },
  { id: 'oem-tsc-pex', title: 'TSC Printronix PEX Series OEM Print Engine', category: 'printers', brand: 'printronix', oem: 'TSC Printronix Auto ID' },
  { id: 'oem-zebra-zd230', title: 'Zebra ZD230 Desktop Thermal Transfer Barcode Printer', category: 'printers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-zt411', title: 'Zebra ZT411 / ZT610 Industrial Barcode & RFID Printer', category: 'printers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-zc300', title: 'Zebra ZC300 Enterprise ID Card Printer', category: 'printers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-ze511', title: 'Zebra ZE511 OEM Print Engine', category: 'printers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-honeywell-pc42et', title: 'Honeywell PC42E-T Desktop Thermal Label Printer', category: 'printers', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-brady-pm45', title: 'Brady IPS PM45 / PM65 Industrial Thermal Printer', category: 'printers', brand: 'honeywell', oem: 'Brady IPS (Honeywell)' },
  { id: 'oem-brady-pc45', title: 'Brady IPS PC45 Compact Desktop Printer', category: 'printers', brand: 'honeywell', oem: 'Brady IPS (Honeywell)' },
  { id: 'oem-brady-px', title: 'Brady IPS PX Series Enterprise Printer', category: 'printers', brand: 'honeywell', oem: 'Brady IPS (Honeywell)' },
  { id: 'oem-brady-i4311', title: 'Brady IPS i4311 Portable 4" Thermal Transfer Printer', category: 'printers', brand: 'honeywell', oem: 'Brady IPS (Honeywell)' },
  { id: 'oem-hid-fargo-dtc', title: 'HID Fargo DTC / INK1000 / HDP6600 ID Card Printer', category: 'printers', brand: 'other', oem: 'HID Global (Fargo)' },

  // Printing Supplies — Brady, Zebra, Raiser Industrial
  { id: 'oem-brady-labels', title: 'Brady Industrial Labels, Wire/Cable ID & Safety Signage', category: 'printing-supplies', brand: 'brady', oem: 'Brady Corporation' },
  { id: 'oem-brady-ribbons', title: 'Brady Thermal Transfer Ribbons (Wax / Wax-Resin / Resin)', category: 'printing-supplies', brand: 'brady', oem: 'Brady Corporation' },
  { id: 'oem-zebra-supplies', title: 'Zebra Genuine Labels, Wristbands & OEM Printheads', category: 'printing-supplies', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-raiser-supplies', title: 'Raiser Industrial Specialty Labels & Thermal Ribbons', category: 'printing-supplies', brand: 'other', oem: 'Raiser Industrial' },

  // RFID Solutions — CSL, Zebra, TSC Printronix
  { id: 'oem-csl-cs108', title: 'CSL CS108 Bluetooth UHF RFID Handheld Sled Reader', category: 'rfid-solutions', brand: 'other', oem: 'Convergence Systems Limited (CSL)' },
  { id: 'oem-csl-fixed', title: 'CSL CS-Series Fixed UHF RFID Readers & Antennas', category: 'rfid-solutions', brand: 'other', oem: 'Convergence Systems Limited (CSL)' },
  { id: 'oem-zebra-rfd40', title: 'Zebra RFD40 / RFD90 Ultra-Rugged UHF RFID Sled', category: 'rfid-solutions', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-fx9600', title: 'Zebra FX9600 / FXR90 Fixed UHF RFID Reader', category: 'rfid-solutions', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-tsc-t6000e-rfid', title: 'TSC Printronix T6204e / T6304e RFID Smart Label Printer', category: 'rfid-solutions', brand: 'printronix', oem: 'TSC Printronix Auto ID' },

  // Fixed Industrial Scanners — Datalogic, Brady IPS, Zebra
  { id: 'oem-datalogic-matrix', title: 'Datalogic Matrix 120 / 210N / 220 / 300N Fixed 2D Scanner', category: 'fixed-industrial-scanners', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-datalogic-ds5100', title: 'Datalogic DS5100 Industrial Laser Scanner (Subzero Cold-Storage Ready)', category: 'fixed-industrial-scanners', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-datalogic-dm5000', title: 'Datalogic DM5000-60P High-Speed Logistics Fixed Scanner', category: 'fixed-industrial-scanners', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-zebra-fs40', title: 'Zebra FS40 / FS20 Fixed Industrial Scanner (Aurora)', category: 'fixed-industrial-scanners', brand: 'zebra', oem: 'Zebra Technologies' },

  // Machine Vision Systems — Zebra, Datalogic, Axis
  { id: 'oem-zebra-aurora-cv60', title: 'Zebra Aurora / CV60 Industrial Machine Vision Camera', category: 'machine-vision-systems', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-datalogic-vision', title: 'Datalogic Smart Vision Camera & Inspection System', category: 'machine-vision-systems', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-axis-cameras', title: 'Axis Communications P / Q Series & ATEX Explosion-Protected Cameras', category: 'machine-vision-systems', brand: 'other', oem: 'Axis Communications' },

  // Interactive Kiosks & POS — Datalogic (#1), Zebra (#2), Newland, TVS, Unitech, Advantech
  { id: 'oem-datalogic-magellan', title: 'Datalogic Magellan 9600i / 3600VSi & Joya Touch Self-Checkout Kiosk', category: 'interactive-kiosks', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-zebra-kc50', title: 'Zebra KC50 / CC6000 Interactive Kiosk System', category: 'interactive-kiosks', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-newland-nquire', title: 'Newland NQuire 1000 Manta / NQuire 750 Stingray Micro Kiosk', category: 'interactive-kiosks', brand: 'newland', oem: 'Newland' },
  { id: 'oem-tvs-kiosk', title: 'TVS Electronics TK-Series Self-Service & Digital Signage Kiosk', category: 'interactive-kiosks', brand: 'other', oem: 'TVS Electronics' },
  { id: 'oem-advantech-utk', title: 'Advantech UTK-7000 / UTK-615 Self-Service Interactive Kiosk', category: 'interactive-kiosks', brand: 'other', oem: 'Advantech' },
  { id: 'oem-advantech-usc', title: 'Advantech USC-200 / USC-250 / TPC Industrial POS System', category: 'point-of-sale', brand: 'other', oem: 'Advantech' },
  { id: 'oem-zebra-pos', title: 'Zebra CC6000 / KC50 Touchscreen POS & Customer Display', category: 'point-of-sale', brand: 'zebra', oem: 'Zebra Technologies' },

  // Accessories — Zebra, Brady IPS
  { id: 'oem-zebra-cradles', title: 'Zebra ShareCradle, PowerPrecision+ Batteries, Trigger Handles & Mounts', category: 'accessories', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-brady-acc', title: 'Brady IPS Charging Docks, Vehicle Mounts & Spare Batteries', category: 'accessories', brand: 'honeywell', oem: 'Brady IPS (Honeywell)' }
];
