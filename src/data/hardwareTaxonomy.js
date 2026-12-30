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
    seoTitle: 'Industrial Tablets & Rugged Tablets in India | Archery Technocrats',
    seoDescription: 'Explore industrial tablets, rugged Android tablets and lightweight enterprise tablets from Archery Technocrats for manufacturing, warehousing, logistics and healthcare in India.',
    seoBody: 'Archery Technocrats provides industrial tablets, rugged Android tablets and lightweight enterprise tablet solutions for manufacturing, warehousing, logistics, healthcare and field operations. Our tablet portfolio supports mobile computing, barcode scanning, inventory management and real-time operational data access across business environments.',
    description: 'Rugged Unitech and Honeywell RT10A tablets, lightweight ScanPal EDA10A enterprise tablets, and healthcare tablets for shop-floor and field workflows.',
    subTypes: [
      { id: 'rugged-tablets', label: 'Rugged Tablets', tagline: '10.1-inch optically bonded rugged tablets including Honeywell RT10A (FlexRange dual-lens imager) and Unitech RT112 / TB85 built for shop-floor and field workflows.', seoBody: 'Durable rugged tablets designed for demanding industrial environments, warehouse operations, field service and mobile workforce applications — delivering reliable barcode scanning and all-shift performance.', imageAlt: 'Rugged Android tablets for industrial and warehouse operations', previewImage: '/assets/images/hardware/first5-combined/tab-rugged.jpg?v=3' },
      { id: 'lightweight-tablets', label: 'Lightweight Tablets', tagline: 'Rugged yet lightweight 10-inch enterprise tablets including Honeywell ScanPal EDA10A (5G, Wi-Fi 6, high-resolution screen) and Newland SD100 for retail and field service.', seoBody: 'Lightweight enterprise tablets supporting business applications, 5G and Wi-Fi 6 mobile workforce management, inventory tracking and connected retail and field service operations.', imageAlt: 'Lightweight enterprise tablets for business mobility applications', previewImage: '/assets/images/hardware/first5-combined/tab-lightweight.jpg?v=1' },
      { id: 'healthcare-tablets', label: 'Healthcare Tablets', tagline: 'Sanitizable clinical tablets designed for bedside documentation, pharmacy rounds, and lab workflows.', seoBody: 'Healthcare tablets designed for clinical documentation, patient information access, pharmacy operations and disinfectant-ready healthcare workflows.', imageAlt: 'Healthcare tablets for clinical and medical workflows', previewImage: '/assets/images/hardware/first5-combined/tab-healthcare.jpg?v=2' }
    ]
  },
  {
    id: 'printers',
    label: 'Printers',
    categoryImage: '/assets/images/hardware/collages/printers.jpg?v=5',
    seoTitle: 'Industrial Barcode Printers, Desktop & RFID Printers | ATPL',
    seoDescription: 'Explore desktop, industrial, mobile, RFID, card barcode printers and OEM print engines from TSC, Zebra, Honeywell and HID Fargo at Archery Technocrats.',
    seoBody: 'Our printer range spans compact desktop label printers (TSC TE210, TSC TTP-244 Pro, Zebra ZD230, Honeywell PC42E-T) to enterprise-grade 24/7 industrial printers with inline barcode verification and RFID encoding — supporting compliance labeling, asset tagging and high-volume print runs.',
    description: 'Desktop (TSC, Zebra, Honeywell), industrial, mobile, RFID, card printers, and high-speed OEM print engines.',
    subTypes: [
      { id: 'desktop-printers', label: 'Desktop Printers', tagline: 'Compact thermal transfer and direct thermal desktop printers including TSC TE210, TSC TTP-244 Pro, Zebra ZD230, and Honeywell PC42E-T.', seoBody: 'Compact 4-inch desktop barcode label printers designed for dispatch desks, retail counters, labs and light industrial printing with reliable direct thermal and thermal transfer output.', imageAlt: 'Desktop thermal transfer barcode label printers', previewImage: '/assets/images/hardware/first5-combined/pr-desktop.jpg?v=2' },
      { id: 'industrial-printers', label: 'Industrial Printers', tagline: '24/7 all-metal industrial printers with up to 600 DPI precision and inline barcode verification.', seoBody: 'Heavy-duty all-metal industrial barcode printers engineered for continuous 24/7 high-volume manufacturing, warehouse compliance labeling and high-precision 600 DPI print jobs.', imageAlt: 'Heavy-duty industrial barcode label printers', previewImage: '/assets/images/hardware/first5-combined/pr-industrial.jpg' },
      { id: 'mobile-printers', label: 'Mobile Printers', tagline: 'Rugged belt-worn portable printers for on-the-spot shelf, receiving, and field delivery labeling.', seoBody: 'Compact, drop-resistant portable barcode and receipt printers built for mobile field service, direct store delivery, receiving docks and on-the-spot shelf labeling.', imageAlt: 'Rugged portable mobile barcode label printers', previewImage: '/assets/images/hardware/first5-combined/pr-mobile.jpg' },
      { id: 'rfid-printers', label: 'RFID Printers', tagline: 'High-speed UHF RFID printers that encode and print standard and on-metal smart labels in one pass.', seoBody: 'Industrial UHF RFID smart label printers capable of printing and encoding EPC Gen2 standard and on-metal RFID labels in a single automated pass for item and pallet traceability.', imageAlt: 'Industrial UHF RFID smart label printers and encoders', previewImage: '/assets/images/hardware/first5-combined/pr-rfid.jpg' },
      { id: 'card-printers', label: 'Card Printers', tagline: 'High-definition single- and dual-sided ID badge and smart access card printers for enterprises.', seoBody: 'Enterprise single- and dual-sided ID card and smart access badge printers delivering crisp edge-to-edge printing, lamination and contactless card encoding.', imageAlt: 'Enterprise ID badge and smart access card printers', previewImage: '/assets/images/hardware/first5-combined/pr-card.jpg' },
      { id: 'print-engines', label: 'Print Engines', tagline: 'OEM high-duty thermal print engines built for automated print-and-apply packaging lines.', seoBody: 'High-duty OEM thermal print engines engineered for integration into automated print-and-apply carton and pallet labeling machinery on high-speed packaging lines.', imageAlt: 'OEM thermal print engines for print-and-apply packaging lines', previewImage: '/assets/images/hardware/first5-combined/pr-engines.jpg' }
    ]
  },
  {
    id: 'printing-supplies',
    label: 'Printing Supplies',
    categoryImage: '/assets/images/hardware/collages/printing-supplies.jpg?v=4',
    seoTitle: 'Industrial Barcode Labels, Ribbons & Printing Supplies | ATPL',
    seoDescription: 'Explore industrial barcode labels, thermal transfer ribbons, custom tags, printer printheads and accessories from Archery Technocrats.',
    seoBody: 'Explore industrial barcode labels, thermal transfer ribbons, custom tags, printer printheads and printer accessories for reliable product identification and labelling operations. Our printing supplies support manufacturing, warehousing, logistics, healthcare and retail applications.',
    description: 'Color and transparent barcode labels, thermal transfer ribbons, ATPL custom tags, OEM printheads, and printer accessories.',
    subTypes: [
      { id: 'labels', label: 'Labels', tagline: 'Pre-printed multi-color barcode stickers and clear transparent BOPP/polyester labels engineered for retail, automotive, logistics, and industrial environments.', seoBody: 'Industrial barcode labels for product identification, inventory tracking, shipping and warehouse management. Available in pre-printed multi-color, plain and clear transparent BOPP/polyester materials to support different operational and environmental requirements.', imageAlt: 'Industrial barcode labels for product identification', previewImage: '/assets/images/hardware/first5-combined/sup-labels.jpg?v=5' },
      { id: 'thermal-ribbons', label: 'Thermal Ribbons', tagline: 'Wax, wax-resin, and full-resin thermal transfer ribbons for smudge- and chemical-resistant prints.', seoBody: 'Thermal transfer ribbons designed for barcode and product label printing. Choose suitable wax, wax-resin or full-resin ribbon grades based on label material, printing application and durability requirements.', imageAlt: 'Thermal transfer ribbons for industrial barcode printers', previewImage: '/assets/images/hardware/first5-combined/sup-ribbons.jpg?v=2' },
      { id: 'tags', label: 'Tags', tagline: 'ATPL custom industrial barcode hang tags, waterproof pallet tags, and heavy-duty asset tags for manufacturing and logistics.', seoBody: 'Barcode and industrial asset tags for equipment identification, inventory management and product tracking. Suitable for applications requiring reliable tear-resistant identification and traceability across operational workflows.', imageAlt: 'ATPL industrial barcode hang tags and asset tags', previewImage: '/assets/images/hardware/first5-combined/sup-tags.jpg?v=4' },
      { id: 'printer-printheads', label: 'Printer Printheads', tagline: 'Genuine OEM replacement thermal printheads (203/300/600 DPI) for crisp, zero-void barcodes.', seoBody: 'Replacement printer printheads for compatible barcode and industrial label printers. Support consistent print quality and help maintain peak performance of printing equipment.', imageAlt: 'Replacement printheads for industrial barcode printers', previewImage: '/assets/images/hardware/first5-combined/sup-printheads.jpg?v=2' },
      { id: 'supplies-printer-accessories', label: 'Printer Accessories', tagline: 'Genuine thermal printheads (headers), 24V power adapters & power supplies, thermal ribbons, and precision stepper motors.', seoBody: 'Essential printer accessories and replacement components — including thermal printheads, 24V power adapters, power supplies, thermal ribbons and stepper motors — to support uninterrupted barcode printing operations.', imageAlt: 'Industrial barcode printer accessories and components', previewImage: '/assets/images/hardware/first5-combined/sup-accessories.jpg?v=3' }
    ]
  },
  {
    id: 'rfid-solutions',
    label: 'RFID Solutions',
    categoryImage: '/assets/images/hardware/collages/rfid-solutions.jpg?v=3',
    seoTitle: 'Industrial RFID Readers, Tags & RFID Solutions | Archery Technocrats',
    seoDescription: 'Explore industrial RFID readers, RFID tags, RFID labels, antennas, encoders and RFID infrastructure from Archery Technocrats for inventory tracking, warehousing and manufacturing.',
    seoBody: 'Explore industrial RFID readers, antennas, tags, labels, encoders and RFID infrastructure for accurate identification and real-time tracking. Archery Technocrats offers RFID hardware for inventory management, warehouse operations, manufacturing, logistics and asset-tracking applications.',
    description: 'Handheld and fixed UHF RFID readers, antennas, on-metal tags, smart labels, encoders, and portal infrastructure.',
    subTypes: [
      { id: 'handheld-rfid-readers', label: 'Handheld RFID Readers', tagline: 'Ergonomic UHF RFID sleds capturing 1,300+ tags/sec for rapid store and warehouse cycle counts.', seoBody: 'Capture RFID tag data while moving through warehouses, production areas and field operations. Handheld RFID readers support mobile inventory checks, asset verification and item-level tracking.', imageAlt: 'Handheld RFID reader for mobile inventory and asset tracking', previewImage: '/assets/images/hardware/first5-combined/rfid-handheld.jpg' },
      { id: 'fixed-rfid-readers', label: 'Fixed RFID Readers', tagline: '4-port and 8-port industrial UHF RFID readers for automated dock doors and conveyor portals.', seoBody: 'Deploy fixed RFID readers at workstations, dock doors, conveyor points and controlled access areas. They support automated tag detection and continuous tracking across defined operational zones.', imageAlt: 'Fixed industrial RFID reader for dock doors and conveyor systems', previewImage: '/assets/images/hardware/first5-combined/rfid-fixed.jpg?v=2' },
      { id: 'rfid-antennas', label: 'RFID Antennas', tagline: 'High-gain circular and linear polarized UHF RFID antennas for wide-area dock and zone coverage.', seoBody: 'RFID antennas help establish the required read zones for fixed reader installations. Select antenna configurations based on the application, mounting position, coverage area and operating environment.', imageAlt: 'UHF RFID antenna for industrial identification systems', previewImage: '/assets/images/hardware/first5-combined/rfid-antennas.jpg' },
      { id: 'rfid-tags', label: 'RFID Tags', tagline: 'Rugged on-metal, high-temperature, and returnable transport item (RTI) UHF RFID hard tags.', seoBody: 'Use RFID tags to identify and track products, returnable transport items, pallets, equipment and assets. Select tag formats and materials according to the item surface, environment and tracking application.', imageAlt: 'RFID tags for inventory, asset and product tracking', previewImage: '/assets/images/hardware/first5-combined/rfid-tags.jpg?v=6' },
      { id: 'rfid-labels', label: 'RFID Labels', tagline: 'ATPL-supplied plain white and color-coded printable UHF RFID smart labels for carton, pallet, and item-level tracking.', seoBody: 'RFID labels combine item identification with wireless data capture for suitable product, carton and pallet applications. Supplied by ATPL in plain white and color-coded formats to support inventory visibility and supply chain traceability.', imageAlt: 'RFID labels for product, carton and pallet identification', previewImage: '/assets/images/hardware/first5-combined/rfid-labels.jpg?v=5' },
      { id: 'rfid-encoders', label: 'RFID Encoders', tagline: 'Desktop and inline UHF RFID encoding stations for serialized EPC Gen2 commissioning.', seoBody: 'RFID encoders write and verify data on compatible RFID tags and labels. They support tag commissioning and encoding workflows used in product identification, labelling and asset-management operations.', imageAlt: 'RFID encoder for encoding and commissioning compatible RFID tags', previewImage: '/assets/images/hardware/first5-combined/rfid-encoders.jpg' },
      { id: 'rfid-infrastructure', label: 'RFID Infrastructure', tagline: 'Turnkey dock-door RFID portals, light stacks, GPIO sensors, and overhead transition readers.', seoBody: 'Build RFID coverage across operational areas with infrastructure such as dock-door portals, light stacks, GPIO sensors and overhead transition readers selected to suit your facility layout and tracking workflow.', imageAlt: 'Industrial RFID infrastructure for dock doors and warehouse tracking', previewImage: '/assets/images/hardware/first5-combined/rfid-infrastructure.jpg' }
    ]
  },
  {
    id: 'fixed-industrial-scanners',
    label: 'Fixed Industrial Scanners',
    categoryImage: '/assets/images/hardware/collages/fixed-industrial-scanners.jpg?v=4',
    seoTitle: 'Industrial Barcode Scanners & Fixed Readers | Archery Technocrats',
    seoDescription: 'Explore fixed industrial barcode scanners, industrial barcode readers and high-speed scanning solutions from Archery Technocrats for production lines, conveyors and track-and-trace applications.',
    seoBody: 'Improve automated product identification with fixed industrial barcode scanners and readers designed for manufacturing, warehousing and logistics operations. These scanning solutions capture product and component codes at defined points across conveyor systems, production lines and material-handling workflows.',
    description: 'Fixed-mount barcode scanners, industrial readers, high-speed conveyor scanners, and track-and-trace systems.',
    subTypes: [
      { id: 'fixed-mount-barcode-scanners', label: 'Fixed-Mount Barcode Scanners', tagline: 'Compact IP65 fixed-mount 2D and DPM readers built for PCB lines and automated assembly cells.', seoBody: 'Capture product and component barcodes at a fixed scanning point on production lines, conveyor systems and automated workstations. Fixed-mount barcode scanners support consistent identification in applications where items move through a defined scan area.', imageAlt: 'Fixed-mount industrial barcode scanner for automated product identification', previewImage: '/assets/images/hardware/last5-combined/fixed-mount-barcode-scanners.jpg?v=2' },
      { id: 'industrial-barcode-readers', label: 'Industrial Barcode Readers', tagline: 'Autofocus industrial readers with PROFINET, EtherNet/IP, and Modbus TCP PLC connectivity.', seoBody: 'Read product, package and component codes within industrial workflows. Industrial barcode readers can be deployed at workstations and process checkpoints to support identification, sorting and production data capture.', imageAlt: 'Industrial barcode reader for manufacturing and production-line code capture', previewImage: '/assets/images/hardware/last5-combined/industrial-barcode-readers.jpg?v=2' },
      { id: 'high-speed-scanners', label: 'High-Speed Scanners', tagline: 'Ultra-fast conveyor scanners reading multi-code cartons and moving parcels at up to 3.5 m/s.', seoBody: 'Support barcode capture in fast-moving material-handling and production environments. High-speed scanners are intended for applications where products or parcels pass through scanning points at operational pace.', imageAlt: 'High-speed industrial barcode scanner for conveyor and parcel identification', previewImage: '/assets/images/hardware/last5-combined/high-speed-scanners.jpg?v=2' },
      { id: 'track-and-trace-scanners', label: 'Track-and-Trace Scanners', tagline: 'Automated serialization and aggregation readers ensuring 100% end-to-end line traceability.', seoBody: 'Connect barcode scanning with serialization and aggregation workflows to help maintain product identity through manufacturing and distribution, supporting code capture at defined production stages.', imageAlt: 'Track-and-trace barcode scanner for product serialization and traceability', previewImage: '/assets/images/hardware/last5-combined/track-and-trace-scanners.jpg?v=2' }
    ]
  },
  {
    id: 'machine-vision-systems',
    label: 'Machine Vision Systems',
    categoryImage: '/assets/images/hardware/collages/machine-vision.jpg?v=5',
    seoTitle: 'Machine Vision Systems & Industrial Vision Cameras | Archery Technocrats',
    seoDescription: 'Explore industrial machine vision systems, smart cameras, vision sensors and automated inspection solutions from Archery Technocrats for barcode reading, quality inspection and manufacturing automation.',
    seoBody: 'Archery Technocrats offers industrial machine vision systems designed to support automated inspection, barcode reading, product identification and quality control across manufacturing, warehousing and logistics operations. Our portfolio includes smart cameras, vision sensors, industrial cameras, vision inspection systems and machine vision accessories.',
    description: 'Smart cameras, vision sensors, industrial cameras, automated vision inspection systems, and accessories.',
    subTypes: [
      { id: 'smart-cameras', label: 'Smart Cameras', tagline: 'All-in-one industrial smart cameras for automated barcode decoding, OCR, and defect inspection.', seoBody: 'Industrial smart cameras combine image capture and onboard processing for automated barcode decoding, OCR, object detection and defect inspection in production and logistics environments.', imageAlt: 'Industrial smart camera for automated barcode reading and inspection', previewImage: '/assets/images/hardware/last5-combined/smart-cameras.jpg?v=4' },
      { id: 'vision-sensors', label: 'Vision Sensors', tagline: 'Compact presence/absence, label alignment, and part orientation sensors for high-speed lines.', seoBody: 'Industrial vision sensors support presence detection, label alignment, part orientation and high-speed inspection tasks, helping manufacturers verify product position and process conditions on automated lines.', imageAlt: 'Industrial vision sensor for product detection and part orientation', previewImage: '/assets/images/hardware/last5-combined/vision-sensors.jpg?v=2' },
      { id: 'industrial-cameras', label: 'Industrial Cameras', tagline: 'High-resolution GigE and USB3 industrial cameras engineered for precision quality control.', seoBody: 'Industrial cameras capture high-resolution images for machine vision applications, including product inspection, measurement and quality control, integrating cleanly with lighting, optics and vision software.', imageAlt: 'Industrial camera for machine vision and quality inspection', previewImage: '/assets/images/hardware/last5-combined/industrial-cameras.jpg?v=2' },
      { id: 'vision-inspection-systems', label: 'Vision Inspection Systems', tagline: 'Turnkey inline AI vision and laser verification rigs for zero-defect manufacturing compliance.', seoBody: 'Automated vision inspection systems help identify surface defects, verify components, check product dimensions and support manufacturing quality assurance configured around your line requirements.', imageAlt: 'Automated vision inspection system for manufacturing quality control', previewImage: '/assets/images/hardware/last5-combined/vision-inspection-systems.jpg?v=2' },
      { id: 'machine-vision-accessories', label: 'Machine Vision Accessories', tagline: 'C-mount lenses, ring/bar LED illuminators, optical filters, and industrial mounting brackets.', seoBody: 'Machine vision accessories such as lenses, lighting, illumination units, optical filters, mounts and brackets help configure a complete industrial vision system for consistent image capture and inspection.', imageAlt: 'Machine vision accessories including industrial lighting and illumination', previewImage: '/assets/images/hardware/last5-combined/machine-vision-accessories.jpg?v=3' }
    ]
  },
  {
    id: 'interactive-kiosks',
    label: 'Interactive Kiosks',
    categoryImage: '/assets/images/hardware/collages/interactive-kiosks.jpg?v=4',
    seoTitle: 'Interactive Kiosks & Self-Service Kiosk Solutions | Archery Technocrats',
    seoDescription: 'Explore interactive kiosks, self-service kiosks, self-checkout terminals, customer service kiosks and digital signage systems from Archery Technocrats for retail, enterprise and industrial environments.',
    seoBody: 'Archery Technocrats provides interactive kiosk solutions that help businesses streamline customer interactions, self-service transactions, information access and visitor management. Our kiosk portfolio includes self-service kiosks, self-checkout kiosks, customer service kiosks, information kiosks, digital signage kiosks and touchscreen kiosks.',
    description: 'Self-service, self-checkout, customer service, information, digital signage, and touchscreen kiosks from Datalogic, Zebra, TVS, Newland, Unitech & Advantech.',
    subTypes: [
      { id: 'self-service-kiosks', label: 'Self-Service Kiosks', tagline: 'Modular self-service kiosks from Datalogic and Advantech with integrated 2D scanners and thermal printers for fast check-ins.', seoBody: 'Self-service kiosks allow customers to complete routine tasks independently, such as check-in, registration, ticketing and information requests, configured with touch displays, barcode scanners and thermal printers.', imageAlt: 'Self-service interactive kiosk with touchscreen display and barcode scanner', previewImage: '/assets/images/hardware/last5-combined/self-service-kiosks.jpg?v=3' },
      { id: 'self-checkout-kiosks', label: 'Self-Checkout Kiosks', tagline: 'Datalogic Magellan 9600i and TVS Electronics self-checkout terminals engineered to eliminate retail and canteen queue times.', seoBody: 'Self-checkout kiosks support customer-led checkout processes in retail and service environments, configured with barcode scanning, payment peripherals and receipt printing to streamline transactions.', imageAlt: 'Self-checkout kiosk terminal for retail customer transactions', previewImage: '/assets/images/hardware/last5-combined/self-checkout-kiosks.jpg?v=3' },
      { id: 'customer-service-kiosks', label: 'Customer Service Kiosks', tagline: 'Datalogic Joya Touch and Newland NQuire interactive reception, driver gate-entry, and visitor kiosks for enterprise sites.', seoBody: 'Customer service kiosks provide interactive access to service information, digital forms, visitor registration and queue or service workflows across reception areas and enterprise facilities.', imageAlt: 'Customer service kiosk for visitor reception and digital service access', previewImage: '/assets/images/hardware/last5-combined/customer-service-kiosks.jpg?v=3' },
      { id: 'information-kiosks', label: 'Information Kiosks', tagline: 'Newland NQuire 1000 and Unitech interactive wayfinding, HR self-service, and plant floor SOP lookup touchscreen terminals.', seoBody: 'Information kiosks provide interactive wayfinding, directories, service details and digital information access suited for public spaces, campuses, hospitals, commercial buildings and enterprise facilities.', imageAlt: 'Interactive information kiosk for wayfinding and directory lookup', previewImage: '/assets/images/hardware/last5-combined/information-kiosks.jpg?v=4' },
      { id: 'digital-signage-kiosks', label: 'Digital Signage Kiosks', tagline: 'TVS Electronics and Advantech UTK high-brightness commercial display kiosks for live factory KPIs, safety alerts, and promotions.', seoBody: 'Digital signage kiosks combine high-brightness displays with interactive or scheduled content to communicate announcements, promotions, directions and service information in customer-facing and plant-floor environments.', imageAlt: 'Digital signage kiosk with high-brightness commercial display', previewImage: '/assets/images/hardware/last5-combined/digital-signage-kiosks.jpg?v=4' },
      { id: 'touchscreen-kiosks', label: 'Touchscreen Kiosks', tagline: 'Rugged 10-point capacitive touchscreen kiosks from Unitech and Zebra built for 24/7 commercial and industrial operation.', seoBody: 'Touchscreen kiosks offer an accessible interface for self-service applications, information lookup and interactive workflows, configured for continuous operation in commercial and industrial settings.', imageAlt: 'Touchscreen kiosk terminal for commercial and industrial self-service applications', previewImage: '/assets/images/hardware/last5-combined/touchscreen-kiosks.jpg?v=3' }
    ]
  },
  {
    id: 'point-of-sale',
    label: 'Point of Sale (POS)',
    categoryImage: '/assets/images/hardware/collages/point-of-sale.jpg?v=3',
    seoTitle: 'POS Systems & Terminals | Enterprise POS Hardware – Archery Technocrats',
    seoDescription: 'Explore enterprise POS terminals, all-in-one POS systems, touchscreen POS systems, customer displays and POS peripherals from Archery Technocrats. Find POS hardware for retail, billing and business operations.',
    seoBody: 'Archery Technocrats provides enterprise POS hardware solutions designed to support efficient billing, retail transactions and customer-facing operations. Our portfolio includes POS terminals, all-in-one POS systems, touchscreen POS systems, customer displays and POS peripherals.',
    description: 'Enterprise POS terminals, all-in-one touchscreen POS systems, customer displays, and retail peripherals.',
    subTypes: [
      { id: 'pos-terminals', label: 'POS Terminals', tagline: 'Reliable retail and warehouse counter billing terminals built to support continuous daily transactions.', seoBody: 'Reliable enterprise POS billing terminals engineered for retail counters and warehouse dispatch desks that require continuous, high-uptime daily transaction processing.', imageAlt: 'Enterprise POS terminal for retail billing and checkout operations', previewImage: '/assets/images/hardware/last5-combined/pos-terminals.jpg?v=2' },
      { id: 'all-in-one-pos', label: 'All-in-One POS Systems', tagline: 'Compact all-in-one POS workstations combining computing, touchscreen functionality and essential peripheral connectivity.', seoBody: 'Compact fanless all-in-one POS workstations combining enterprise computing, multi-touch displays and essential peripheral ports for streamlined business checkout counters.', imageAlt: 'All-in-one touchscreen POS system for business checkout counters', previewImage: '/assets/images/hardware/last5-combined/all-in-one-pos.jpg?v=2' },
      { id: 'touchscreen-pos', label: 'Touchscreen POS Systems', tagline: 'Responsive touchscreen POS systems designed to support intuitive billing and point of sale operations.', seoBody: 'Responsive industrial-grade multi-touch POS systems sealed against dust and counter spills to support intuitive billing and fast retail point of sale operations.', imageAlt: 'Touchscreen POS system for retail point of sale operations', previewImage: '/assets/images/hardware/last5-combined/touchscreen-pos.jpg?v=2' },
      { id: 'customer-displays', label: 'Customer Displays', tagline: 'Customer-facing displays for showing transaction details, order information and payment prompts at the checkout counter.', seoBody: 'Crisp secondary customer-facing pole and rear displays for showing itemized transaction details, order verification and QR payment prompts at the checkout counter.', imageAlt: 'Customer-facing display for point of sale transactions', previewImage: '/assets/images/hardware/last5-combined/customer-displays.jpg?v=2' },
      { id: 'pos-peripherals', label: 'POS Peripherals', tagline: 'POS accessories and peripherals such as cash drawers, receipt printers, hands-free barcode scanners and card readers to support checkout workflows.', seoBody: 'Complete checkout peripherals including heavy-duty cash drawers, thermal receipt printers, hands-free barcode scanners and magnetic or RFID card readers built for retail workflows.', imageAlt: 'POS peripherals including receipt printers, cash drawers and barcode scanners', previewImage: '/assets/images/hardware/last5-combined/pos-peripherals.jpg?v=2' }
    ]
  },
  {
    id: 'accessories',
    label: 'Accessories',
    categoryImage: '/assets/images/hardware/collages/accessories.jpg?v=5',
    seoTitle: 'Industrial Barcode Scanner, Printer & Mobile Computer Accessories | Archery Technocrats',
    seoDescription: 'Explore industrial hardware accessories from Archery Technocrats, including scanner stands, printer modules, mobile computer accessories, charging cradles, batteries, mounting solutions and connectivity cables.',
    seoBody: 'Archery Technocrats offers a range of industrial hardware accessories designed to support the reliable operation of barcode scanners, printers and mobile computers — including scanner stands, printer accessories, mobile computer accessories, charging cradles, batteries, power supplies, mounting solutions and connectivity cables.',
    description: 'OEM cradles, docks, batteries, power supplies, mounting solutions, and cables for scanners, printers, and mobile computers.',
    subTypes: [
      { id: 'scanner-accessories', label: 'Scanner Accessories', tagline: 'Presentation stands, holders, protective rubber boots and replacement scanner bases designed to support convenient scanner use and protection.', seoBody: 'Presentation stands, holsters, protective rubber boots and replacement scanner bases engineered to extend scanner durability and support hands-free bench workflows.', imageAlt: 'Barcode scanner stand and accessories for industrial scanning devices', previewImage: '/assets/images/hardware/last5-combined/acc-scanner-accessories.jpg?v=3' },
      { id: 'printer-accessories', label: 'Printer Accessories', tagline: 'Thermal printheads (headers), 24V power adapters & power supplies, thermal ribbons, and precision stepper motors.', seoBody: 'Genuine printer spare parts and accessories including thermal printheads, 24V power adapters and power supplies, thermal ribbons and precision stepper motors for compatible industrial printers.', imageAlt: 'Industrial printer accessories and spare components', previewImage: '/assets/images/hardware/last5-combined/acc-printer-accessories.jpg?v=2' },
      { id: 'mobile-computer-accessories', label: 'Mobile Computer Accessories', tagline: 'Snap-on trigger handles, hand straps, rugged cases and screen protectors for compatible mobile computers and handheld devices.', seoBody: 'Ergonomic snap-on pistol-grip trigger handles, hand straps, protective rugged boots and tempered screen protectors built for enterprise mobile computers and handheld terminals.', imageAlt: 'Accessories for rugged industrial mobile computers and handheld devices', previewImage: '/assets/images/hardware/last5-combined/acc-mobile-computer-accessories.jpg' },
      { id: 'charging-cradles-docks', label: 'Charging Cradles & Docks', tagline: 'Single-slot and multi-device charging cradles and communication docks designed to keep compatible devices charged and connected.', seoBody: 'Single-slot and 4/5-bay multi-device charging cradles and Ethernet communication docks built to keep enterprise handheld fleets charged, synced and ready for every shift.', imageAlt: 'Charging cradle and communication dock for industrial handheld devices', previewImage: '/assets/images/hardware/last5-combined/acc-charging-cradles-docks.jpg' },
      { id: 'batteries-power-supplies', label: 'Batteries & Power Supplies', tagline: 'Genuine or compatible extended-life batteries, quad battery chargers and power adapters for supported industrial devices.', seoBody: 'Genuine extended-life hot-swap batteries, multi-bay battery chargers and industrial power adapters engineered for reliable all-shift uptime across supported AIDC devices.', imageAlt: 'Replacement batteries and power supplies for industrial mobile devices', previewImage: '/assets/images/hardware/last5-combined/acc-batteries-power-supplies.jpg?v=3' },
      { id: 'mounting-solutions', label: 'Mounting Solutions', tagline: 'Heavy-duty RAM mounts for forklift use, conveyor brackets, wall mounts and VESA arms for industrial device installations.', seoBody: 'Heavy-duty RAM forklift mounts, conveyor brackets, wall mounts and VESA arms built to secure tablets, vehicle computers and fixed scanners in demanding industrial environments.', imageAlt: 'Industrial mounting brackets and device mounting solutions', previewImage: '/assets/images/hardware/last5-combined/acc-mounting-solutions.jpg?v=2' },
      { id: 'cables-connectivity', label: 'Cables & Connectivity Accessories', tagline: 'Shielded USB, RS-232 serial, M12 industrial Ethernet and other cable options for reliable power and data connectivity.', seoBody: 'Shielded USB, RS-232 serial, M12 industrial Ethernet and coiled power/data cables engineered for dependable power delivery and zero-drop data connectivity on the shop floor.', imageAlt: 'Industrial USB serial and Ethernet cables for device connectivity', previewImage: '/assets/images/hardware/last5-combined/acc-cables-connectivity.jpg?v=2' }
    ]
  }
];

export const HARDWARE_BRANDS = [
  { id: 'datalogic', name: 'Datalogic', tagline: 'Industrial Barcode, DPM, Kiosks & Machine Vision Systems', accent: '#0284c7' },
  { id: 'zebra', name: 'Zebra', tagline: 'Enterprise AIDC, Barcode, RFID & Mobile Computing', accent: '#0f172a' },
  { id: 'honeywell', name: 'Honeywell (Brady IPS)', tagline: 'Industrial Scanners, Mobility Edge & Smart Printing', accent: '#dc2626' },
  { id: 'printronix', name: 'TSC / Printronix', tagline: 'Desktop, Industrial & RFID Thermal Printing', accent: '#0369a1' },
  { id: 'newland', name: 'Newland', tagline: '2D Scanners, Android Mobile Computers, Tablets & Micro-Kiosks', accent: '#0d9488' },
  { id: 'unitech', name: 'Unitech', tagline: 'Rugged Enterprise Android & Windows Tablets and Terminals', accent: '#1d4ed8' },
  { id: 'tvs', name: 'TVS Electronics', tagline: 'Barcode Scanners, Rugged Handhelds, Self-Service Kiosks & POS', accent: '#b91c1c' },
  { id: 'brady', name: 'Brady', tagline: 'Industrial Labeling, Printers & Identification Supplies', accent: '#0071ba' },
  { id: 'csl', name: 'CSL (Convergence Systems)', tagline: 'UHF RFID Handheld Sleds, Fixed Readers & Antennas', accent: '#0369a1' },
  { id: 'advantech', name: 'Advantech', tagline: 'Interactive Self-Service Kiosks & Industrial POS Systems', accent: '#1e40af' },
  { id: 'hid', name: 'HID Fargo', tagline: 'Enterprise ID Badge & Smart Access Card Printers', accent: '#0f766e' },
  { id: 'axis', name: 'Axis Communications', tagline: 'Industrial IP Vision & Explosion-Protected Cameras', accent: '#ca8a04' },
  { id: 'raiser', name: 'Raiser Industrial', tagline: 'Industrial Barcode Labels, Color & Transparent Stickers, Tags & Ribbons', accent: '#0071ba' },
  { id: 'forbes-macsa', name: 'Forbes Macsa', tagline: 'Industrial Fiber & CO2 Laser Marking Systems', accent: '#475569' },
  { id: 'telesis', name: 'Telesis', tagline: 'Industrial Dot-Peen & UV Laser Direct Part Marking (DPM)', accent: '#334155' },
  { id: 'bradma', name: 'Bradma', tagline: 'Industrial Pin & Traceability Marking Systems', accent: '#475569' }
];

// Top-brand priority order per hardware category (each real OEM listed individually — no ATPL placeholder)
export const CATEGORY_BRAND_PRIORITY = {
  'barcode-scanners': ['datalogic', 'zebra', 'honeywell', 'newland', 'tvs', 'brady'],
  'mobile-computers': ['honeywell', 'zebra', 'newland', 'tvs', 'datalogic'],
  'tablets': ['unitech', 'newland', 'honeywell', 'zebra'],
  'printers': ['printronix', 'zebra', 'honeywell', 'brady', 'hid'],
  'printing-supplies': ['brady', 'raiser', 'printronix', 'zebra', 'honeywell'],
  'rfid-solutions': ['csl', 'zebra', 'printronix', 'honeywell'],
  'fixed-industrial-scanners': ['datalogic', 'zebra', 'honeywell'],
  'machine-vision-systems': ['datalogic', 'zebra', 'axis'],
  'interactive-kiosks': ['datalogic', 'zebra', 'newland', 'tvs', 'unitech', 'advantech'],
  'point-of-sale': ['datalogic', 'zebra', 'tvs', 'advantech', 'honeywell'],
  'accessories': ['datalogic', 'zebra', 'honeywell', 'printronix', 'brady', 'unitech', 'newland']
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
  if (item.brand && item.brand !== 'other') return item.brand;
  const hay = `${item.oem || ''} ${item.title || ''}`.toLowerCase();
  if (hay.includes('datalogic')) return 'datalogic';
  if (hay.includes('zebra')) return 'zebra';
  if (hay.includes('honeywell')) return 'honeywell';
  if (hay.includes('printronix') || hay.includes('tsc')) return 'printronix';
  if (hay.includes('newland')) return 'newland';
  if (hay.includes('unitech')) return 'unitech';
  if (hay.includes('tvs')) return 'tvs';
  if (hay.includes('csl') || hay.includes('convergence')) return 'csl';
  if (hay.includes('advantech')) return 'advantech';
  if (hay.includes('fargo') || hay.includes('hid ')) return 'hid';
  if (hay.includes('axis')) return 'axis';
  if (hay.includes('brady')) return 'brady';
  if (hay.includes('raiser')) return 'raiser';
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

// Top-selling OEM models per category (each mapped to its exact real OEM brand)
export const TOP_OEM_ENQUIRY_MODELS = [
  // Barcode Scanners — Datalogic, Zebra, Honeywell, Newland, TVS Electronics
  { id: 'oem-datalogic-ps9600', title: 'Datalogic PowerScan PS9600 Ultra-Rugged Handheld Scanner', category: 'barcode-scanners', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-datalogic-qd2500', title: 'Datalogic QuickScan QD2500 2D General Purpose Scanner', category: 'barcode-scanners', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-zebra-ds2200', title: 'Zebra DS2208 / DS2278 Cordless Bluetooth 2D Scanner', category: 'barcode-scanners', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-ds3600', title: 'Zebra DS3608 / DS3678 Ultra-Rugged Industrial Scanner', category: 'barcode-scanners', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-ds8100', title: 'Zebra DS8108 / DS8178-HC Healthcare & Retail Scanner', category: 'barcode-scanners', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-fs40-fixed', title: 'Zebra FS40 / FS20 Fixed-Mount 2D Scanner', category: 'barcode-scanners', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-honeywell-xenon1962g', title: 'Honeywell Xenon Ultra 1962g Bluetooth Cordless Scanner', category: 'barcode-scanners', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-honeywell-voyager1472g', title: 'Honeywell Voyager 1472g Cordless Rugged Scanner', category: 'barcode-scanners', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-brady-granit-xp', title: 'Honeywell Granit Ultra 2105i / Granit XP 1991i Ultra-Rugged', category: 'barcode-scanners', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-honeywell-vuquest3320g', title: 'Honeywell Vuquest 3320g Fixed-Mount Area-Imaging Scanner', category: 'barcode-scanners', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-brady-orbit', title: 'Honeywell Orbit 7120 / 7180 Multi-Plane Presentation Scanner', category: 'barcode-scanners', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-newland-hr32', title: 'Newland HR32 Marlin Rugged 2D Barcode Scanner', category: 'barcode-scanners', brand: 'newland', oem: 'Newland' },
  { id: 'oem-tvs-bs-c101', title: 'TVS Electronics BS-C101 / BS-i201G Rugged Barcode Scanner', category: 'barcode-scanners', brand: 'tvs', oem: 'TVS Electronics' },

  // Mobile Computers — Honeywell, Zebra, Newland, TVS Electronics, Datalogic
  { id: 'oem-brady-ct70', title: 'Honeywell CT70 Rugged Enterprise Mobile Computer', category: 'mobile-computers', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-honeywell-ct30xphc', title: 'Honeywell CT30 XP White Healthcare Mobile Computer', category: 'mobile-computers', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-honeywell-cw45', title: 'Honeywell CW45 Wrist-Mounted Wearable Computer', category: 'mobile-computers', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-brady-thor', title: 'Honeywell Thor VM1A / VM3A Vehicle-Mounted Computer', category: 'mobile-computers', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-zebra-mc9400', title: 'Zebra MC9400 / MC9450 Ultra-Rugged Keypad Mobile Computer', category: 'mobile-computers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-mc3300xr', title: 'Zebra MC3300xR / MC3330xR Integrated UHF RFID Mobile Computer', category: 'mobile-computers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-tc52xhc', title: 'Zebra TC52x-HC White Healthcare Mobile Computer', category: 'mobile-computers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-rs6100', title: 'Zebra RS6100 Hand-Mounted & Ring Wearable Scanner', category: 'mobile-computers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-wt6400', title: 'Zebra WT6400 Wearable Computer', category: 'mobile-computers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-newland-mt90', title: 'Newland MT90 Orca Android Handheld Mobile Computer', category: 'mobile-computers', brand: 'newland', oem: 'Newland' },
  { id: 'oem-tvs-hs65', title: 'TVS Electronics HS65 Rugged Android Handheld Mobile Computer', category: 'mobile-computers', brand: 'tvs', oem: 'TVS Electronics' },

  // Tablets — Unitech, Newland, Honeywell, Zebra
  { id: 'oem-unitech-rt112', title: 'Unitech RT112 10.1" Rugged Android Tablet', category: 'tablets', brand: 'unitech', oem: 'Unitech' },
  { id: 'oem-unitech-tb85', title: 'Unitech TB85 8" Rugged Enterprise Tablet', category: 'tablets', brand: 'unitech', oem: 'Unitech' },
  { id: 'oem-unitech-tb170', title: 'Unitech TB170 10.1" Rugged Windows Tablet', category: 'tablets', brand: 'unitech', oem: 'Unitech' },
  { id: 'oem-newland-sd100', title: 'Newland SD100 Orion Plus Enterprise Tablet', category: 'tablets', brand: 'newland', oem: 'Newland' },
  { id: 'oem-honeywell-rt10a', title: 'Honeywell RT10A 10.1" Rugged Tablet (FlexRange Imager)', category: 'tablets', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-honeywell-eda10a', title: 'Honeywell ScanPal EDA10A 10" Lightweight 5G / Wi-Fi 6 Tablet', category: 'tablets', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-zebra-et45', title: 'Zebra ET40 / ET45 Enterprise Rugged Tablet', category: 'tablets', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-et60', title: 'Zebra ET60 / ET65 Industrial Rugged Tablet', category: 'tablets', brand: 'zebra', oem: 'Zebra Technologies' },

  // Printers — TSC / Printronix, Zebra, Honeywell, Brady, HID Fargo
  { id: 'oem-tsc-te210', title: 'TSC TE210 Desktop Barcode Label Printer', category: 'printers', brand: 'printronix', oem: 'TSC Auto ID' },
  { id: 'oem-tsc-ttp244pro', title: 'TSC TTP-244 Pro Desktop Thermal Transfer Printer', category: 'printers', brand: 'printronix', oem: 'TSC Auto ID' },
  { id: 'oem-tsc-t8000', title: 'TSC Printronix T8000 / T8000 ODV-2D Industrial Printer', category: 'printers', brand: 'printronix', oem: 'TSC Printronix Auto ID' },
  { id: 'oem-tsc-t6000e', title: 'TSC Printronix T6000e Series Industrial & RFID Printer', category: 'printers', brand: 'printronix', oem: 'TSC Printronix Auto ID' },
  { id: 'oem-tsc-pex', title: 'TSC Printronix PEX Series OEM Print Engine', category: 'printers', brand: 'printronix', oem: 'TSC Printronix Auto ID' },
  { id: 'oem-zebra-zd230', title: 'Zebra ZD230 Desktop Thermal Transfer Barcode Printer', category: 'printers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-zt411', title: 'Zebra ZT411 / ZT610 Industrial Barcode & RFID Printer', category: 'printers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-zc300', title: 'Zebra ZC300 Enterprise ID Card Printer', category: 'printers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-ze511', title: 'Zebra ZE511 OEM Print Engine', category: 'printers', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-honeywell-pc42et', title: 'Honeywell PC42E-T Desktop Thermal Label Printer', category: 'printers', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-brady-pm45', title: 'Honeywell PM45 / PM65 Industrial Thermal Printer', category: 'printers', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-brady-i4311', title: 'Brady i4311 / BBP Industrial Label Printer', category: 'printers', brand: 'brady', oem: 'Brady Corporation' },
  { id: 'oem-hid-fargo-dtc', title: 'HID Fargo HDP6600 / DTC / INK1000 ID Card Printer', category: 'printers', brand: 'hid', oem: 'HID Global (Fargo)' },

  // Printing Supplies — Brady, Raiser Industrial, TSC / Printronix, Zebra
  { id: 'oem-raiser-color-labels', title: 'Raiser Industrial Pre-Printed Multi-Color & Transparent BOPP Labels', category: 'printing-supplies', brand: 'raiser', oem: 'Raiser Industrial' },
  { id: 'oem-raiser-tags', title: 'Raiser Industrial Hang Tags, Pallet Tags & Thermal Ribbons', category: 'printing-supplies', brand: 'raiser', oem: 'Raiser Industrial' },
  { id: 'oem-brady-labels', title: 'Brady Industrial Wire/Cable ID & High-Temp Labels', category: 'printing-supplies', brand: 'brady', oem: 'Brady Corporation' },
  { id: 'oem-brady-ribbons', title: 'Brady Thermal Transfer Ribbons (Wax / Wax-Resin / Resin)', category: 'printing-supplies', brand: 'brady', oem: 'Brady Corporation' },
  { id: 'oem-tsc-parts', title: 'TSC Genuine Printheads, 24V Power Adapters, Ribbons & Stepper Motors', category: 'printing-supplies', brand: 'printronix', oem: 'TSC Auto ID' },
  { id: 'oem-zebra-supplies', title: 'Zebra Genuine OEM Printheads, Ribbons & Spare Parts', category: 'printing-supplies', brand: 'zebra', oem: 'Zebra Technologies' },

  // RFID Solutions — CSL, Zebra, TSC / Printronix
  { id: 'oem-csl-cs108', title: 'CSL CS108 Bluetooth UHF RFID Handheld Sled Reader', category: 'rfid-solutions', brand: 'csl', oem: 'CSL (Convergence Systems)' },
  { id: 'oem-csl-fixed', title: 'CSL CS468 / CS-Series Fixed UHF RFID Readers & Antennas', category: 'rfid-solutions', brand: 'csl', oem: 'CSL (Convergence Systems)' },
  { id: 'oem-zebra-rfd40', title: 'Zebra RFD40 / RFD90 Ultra-Rugged UHF RFID Sled', category: 'rfid-solutions', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-zebra-fx9600', title: 'Zebra FX9600 / FXR90 Fixed UHF RFID Reader', category: 'rfid-solutions', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-tsc-t6000e-rfid', title: 'TSC Printronix T6204e / T6304e RFID Smart Label Printer', category: 'rfid-solutions', brand: 'printronix', oem: 'TSC Printronix Auto ID' },

  // Fixed Industrial Scanners — Datalogic, Zebra, Honeywell
  { id: 'oem-datalogic-matrix', title: 'Datalogic Matrix 120 / 210N / 220 / 300N Fixed 2D Scanner', category: 'fixed-industrial-scanners', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-datalogic-ds5100', title: 'Datalogic DS5100 Industrial Laser Scanner (Subzero Ready)', category: 'fixed-industrial-scanners', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-datalogic-dm5000', title: 'Datalogic DM5000-60P High-Speed Logistics Fixed Scanner', category: 'fixed-industrial-scanners', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-zebra-fs40', title: 'Zebra FS40 / FS20 Fixed Industrial Scanner (Aurora)', category: 'fixed-industrial-scanners', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-honeywell-hf810', title: 'Honeywell HF810 Fixed Industrial Barcode Scanner', category: 'fixed-industrial-scanners', brand: 'honeywell', oem: 'Honeywell' },

  // Machine Vision Systems — Datalogic, Zebra, Axis Communications
  { id: 'oem-datalogic-vision', title: 'Datalogic P2x / A-Series Smart Vision Camera & Inspection System', category: 'machine-vision-systems', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-zebra-aurora-cv60', title: 'Zebra Aurora / CV60 / VS40 Industrial Machine Vision Camera', category: 'machine-vision-systems', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-axis-cameras', title: 'Axis Communications P / Q Series & ATEX Industrial Cameras', category: 'machine-vision-systems', brand: 'axis', oem: 'Axis Communications' },

  // Interactive Kiosks — Datalogic, Zebra, Newland, TVS Electronics, Unitech, Advantech
  { id: 'oem-datalogic-magellan9600i', title: 'Datalogic Magellan 9600i Self-Checkout Kiosk Scanner', category: 'interactive-kiosks', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-datalogic-magellan3600vsi', title: 'Datalogic Magellan 3600VSi Self-Service Kiosk Imager', category: 'interactive-kiosks', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-datalogic-joyatouch', title: 'Datalogic Joya Touch 22 Customer Service Kiosk Terminal', category: 'interactive-kiosks', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-zebra-kc50', title: 'Zebra KC50 / CC6000 Interactive Touchscreen Kiosk', category: 'interactive-kiosks', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-newland-nquire1000', title: 'Newland NQuire 1000 Manta 10.1" Information Micro-Kiosk', category: 'interactive-kiosks', brand: 'newland', oem: 'Newland' },
  { id: 'oem-newland-nquire750', title: 'Newland NQuire 750 Stingray II Customer Service Kiosk', category: 'interactive-kiosks', brand: 'newland', oem: 'Newland' },
  { id: 'oem-tvs-kiosk', title: 'TVS Electronics TK-Series Self-Service & Digital Signage Kiosk', category: 'interactive-kiosks', brand: 'tvs', oem: 'TVS Electronics' },
  { id: 'oem-unitech-kiosk', title: 'Unitech RT112 / TB170 Interactive Information Kiosk Terminal', category: 'interactive-kiosks', brand: 'unitech', oem: 'Unitech' },
  { id: 'oem-advantech-utk', title: 'Advantech UTK-7000 / UTK-615 Self-Service Interactive Kiosk', category: 'interactive-kiosks', brand: 'advantech', oem: 'Advantech' },

  // Point of Sale (POS) — Datalogic, Zebra, TVS Electronics, Advantech
  { id: 'oem-datalogic-pos', title: 'Datalogic Magellan In-Counter & On-Counter POS Scanners', category: 'point-of-sale', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-zebra-pos', title: 'Zebra CC6000 / KC50 Touchscreen POS & Customer Display', category: 'point-of-sale', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-tvs-tp482c', title: 'TVS Electronics TP482C All-in-One Touch POS Terminal', category: 'point-of-sale', brand: 'tvs', oem: 'TVS Electronics' },
  { id: 'oem-advantech-usc', title: 'Advantech USC-200 / USC-250 / TPC Industrial POS System', category: 'point-of-sale', brand: 'advantech', oem: 'Advantech' },

  // Accessories — Datalogic, Zebra, Honeywell, TSC / Printronix, Brady, Unitech, Newland
  { id: 'oem-datalogic-acc', title: 'Datalogic Scanner Stands, Charging Cradles & Industrial Cables', category: 'accessories', brand: 'datalogic', oem: 'Datalogic' },
  { id: 'oem-zebra-cradles', title: 'Zebra ShareCradle, PowerPrecision+ Batteries, Trigger Handles & Mounts', category: 'accessories', brand: 'zebra', oem: 'Zebra Technologies' },
  { id: 'oem-brady-acc', title: 'Honeywell Charging Docks, Vehicle Mounts & Spare Batteries', category: 'accessories', brand: 'honeywell', oem: 'Honeywell' },
  { id: 'oem-tsc-acc', title: 'TSC Thermal Printheads, 24V Power Adapters, Ribbons & Stepper Motors', category: 'accessories', brand: 'printronix', oem: 'TSC Auto ID' },
  { id: 'oem-unitech-acc', title: 'Unitech Tablet Cradles, Hand Straps & Vehicle Docks', category: 'accessories', brand: 'unitech', oem: 'Unitech' },
  { id: 'oem-newland-acc', title: 'Newland Scanner Stands, Charging Docks & Replacement Batteries', category: 'accessories', brand: 'newland', oem: 'Newland' }
];
