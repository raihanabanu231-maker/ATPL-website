import React, { useState, useRef, useMemo, useEffect } from 'react';
import { fetchPublicHardware, normalizeCustomProduct } from '../../services/hardwareService';
import { DOWNLOADED_HARDWARE_PRODUCTS } from '../../data/downloadedHardwareProducts';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { ArrowRight, Maximize2, X, Search } from 'lucide-react';
import { NumberTicker } from '../ui/number-ticker';

// Master catalog of all authentic 360° video products
const ALL_HARDWARE_VIDEO_PRODUCTS = [
  // 1. SCANNERS
  {
    id: 'vid-hw-scanner-wired',
    title: 'Brady Wired Scanner 1D / 2D',
    subtitle: 'Capture 1D and 2D barcodes reliably at assembly lines, packing benches, and dispatch counters with a rugged wired handheld scanner.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Brady / Zebra / Datalogic',
    accentColor: '#00f0ff',
    badgeText: '1D / 2D High Speed',
    videoUrl: '/assets/videos/scanner_360.mp4',
    fpsTarget: 60,
    tags: ['Wired 1D/2D scanning', 'Barcode data capture', 'Packing station scanner', 'Rugged business use'],
    specs: [
      { label: 'Scan Rate', val: 1200, suffix: ' scans/s' },
      { label: 'Drop Spec', val: 2.0, suffix: 'm to concrete' },
      { label: 'Resolution', val: 1280, prefix: '', suffix: 'p' },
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
    id: 'vid-hw-scanner-cordless',
    title: 'Zebra Wireless Scanner 1D / 2D',
    subtitle: 'Capture 1D and 2D barcodes with a wireless scanner designed for point-of-work mobility across retail, warehouse and logistics.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Zebra / Newland / Datalogic',
    accentColor: '#00f0ff',
    badgeText: '100m Bluetooth 5.2',
    videoUrl: '/assets/videos/scanner_cordless_360.mp4',
    fpsTarget: 60,
    tags: ['1D and 2D barcode scanning', 'Wireless operation', 'Handheld scanning', 'Business data capture'],
    specs: [
      { label: 'Wireless Range', val: 100, suffix: ' m' },
      { label: 'Battery Life', val: 18, suffix: ' hrs' },
      { label: 'Drop Spec', val: 1.8, suffix: 'm' },
      { label: 'Offline Buffer', val: 8000, suffix: ' barcodes' }
    ],
    blueprint: {
      controller: 'Ultra-Low Latency Bluetooth BLE 5.2 Micro-Transceiver',
      connectivity: 'Dual-Contact Inductive Base Cradle with Host USB Uplink',
      protocols: 'HID Keyboard, SPP Serial, BLE Custom Factory Protocol',
      roiMetric: 'Untethered scanning efficiency for loading bays and packing tables'
    }
  },
  {
    id: 'vid-hw-scanner-highperf',
    title: 'Datalogic Industrial High-Performance Scanner',
    subtitle: 'Decode damaged, poorly printed, and long-range industrial barcodes in harsh manufacturing and warehouse environments.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Datalogic / Zebra',
    accentColor: '#00f0ff',
    badgeText: 'Ultra-Rugged IP67',
    videoUrl: '/assets/videos/scanner_highperf_360.mp4',
    fpsTarget: 60,
    tags: ['Industrial high-performance scanning', 'Long-range 2D capture', 'Damaged barcode decode', 'Shopfloor scanning'],
    specs: [
      { label: 'Read Range', val: 15, suffix: ' m' },
      { label: 'Drop Spec', val: 2.4, suffix: 'm to concrete' },
      { label: 'Ingress Protect', val: 67, prefix: 'IP', suffix: '' },
      { label: 'Operating Temp', val: -30, prefix: '', suffix: '°C' }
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
    categoryName: 'Scanning',
    oem: 'Newland / Zebra',
    accentColor: '#00f0ff',
    badgeText: 'Omnidirectional Handsfree',
    videoUrl: '/assets/videos/scanner_handsfree_360.mp4',
    fpsTarget: 60,
    tags: ['Handsfree presentation scanning', '1D/2D screen & label decode', 'Dispatch counter', 'High-throughput'],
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
    categoryName: 'Scanning',
    oem: 'CipherLab / Zebra',
    accentColor: '#00f0ff',
    badgeText: 'Hands-Free Ring',
    videoUrl: '/assets/videos/scanner_wearable_360.mp4',
    fpsTarget: 60,
    tags: ['Wearable ring scanner', 'Hands-free picking', 'Bluetooth BLE', 'Warehouse ergonomics'],
    specs: [
      { label: 'Unit Weight', val: 48, suffix: ' g' },
      { label: 'Battery Shift', val: 12, suffix: ' hrs' },
      { label: 'BT Range', val: 30, suffix: ' m' },
      { label: 'Drop Spec', val: 1.8, suffix: 'm' }
    ],
    blueprint: {
      controller: 'Ultra-Compact 2D Wearable Imager with NFC Tap-to-Pair',
      connectivity: 'Bluetooth 5.0 BLE / Class 1 to Android & Windows Hosts',
      protocols: 'HID, SPP, BLE GATT Direct WMS Integration',
      roiMetric: 'Boosts pick-and-pack speed by freeing both operator hands'
    }
  },
  {
    id: 'vid-hw-scanner-dpm',
    title: 'Datalogic DPM Scanner',
    subtitle: 'Read directly marked codes on components and products where conventional labels may not be suitable.',
    category: 'scanners',
    categoryName: 'Scanning',
    oem: 'Datalogic / Brady / Zebra',
    accentColor: '#a855f7',
    badgeText: 'DPM Glare Suppression',
    videoUrl: '/assets/videos/scanner_dpm_360.mp4',
    fpsTarget: 60,
    tags: ['Direct part marking code reading', 'Component identification', 'Manufacturing traceability', 'Industrial scanning'],
    specs: [
      { label: 'Dot Peen Read', val: 100, suffix: '%' },
      { label: 'Laser Etch Acc', val: 99.8, suffix: '%' },
      { label: 'Diffuser Modes', val: 4, suffix: ' quadrants' },
      { label: 'Operating Temp', val: 50, prefix: '+', suffix: '°C' }
    ],
    blueprint: {
      controller: 'Multi-Quadrant LED Cognitive Illumination Controller',
      connectivity: 'Heavy-Duty Oil-Resistant Molded Polyurethane Cable',
      protocols: 'ISO/IEC 15415 & AS9132 DPM Quality Verification',
      roiMetric: '100% Powertrain and Aerospace Engine Part Serialization'
    }
  },
  {
    id: 'vid-hw-scanner-conveyor',
    title: 'Fixed Conveyor & Vision Scanner',
    subtitle: 'Automate barcode capture on conveyor and production lines with fixed scanning and vision equipment for high-throughput identification.',
    category: 'plc',
    categoryName: 'Machine Vision',
    oem: 'Datalogic / Cognex / Keyence',
    accentColor: '#3b82f6',
    badgeText: '5.0 m/s Line Speed',
    videoUrl: '/assets/videos/scanner_conveyor_360.mp4',
    fpsTarget: 60,
    tags: ['Fixed-mount scanning', 'Conveyor barcode capture', 'Automated identification', 'Production-line data capture'],
    specs: [
      { label: 'Conveyor Speed', val: 5.0, suffix: ' m/s' },
      { label: 'Frame Rate', val: 120, suffix: ' FPS' },
      { label: 'Field of View', val: 650, suffix: ' mm' },
      { label: 'Ingress Protect', val: 67, prefix: 'IP', suffix: '' }
    ],
    blueprint: {
      controller: 'Embedded AI Vision Pipeline with Liquid Lens Focal Control',
      connectivity: 'PROFINET, EtherNet/IP, TCP/IP Gigabit M12 Industrial Ports',
      protocols: 'OPC-UA, Modbus TCP, Discrete Optical Sensor Triggering',
      roiMetric: 'High-velocity 5m/s conveyor sorting without package rotation stops'
    }
  },

  // 2. PRINTERS
  {
    id: 'vid-hw-printer-industrial',
    title: 'Brady Industrial Mid-Range Printer',
    subtitle: 'Print durable, high-quality barcode labels for production, inventory, shipping and product identification.',
    category: 'printers',
    categoryName: 'Printers',
    oem: 'Brady / Zebra / TSC',
    accentColor: '#10b981',
    badgeText: '24/7 Cast Aluminum',
    videoUrl: '/assets/videos/printer_midrange_360.mp4',
    fpsTarget: 60,
    tags: ['Industrial label printing', 'Barcode label printing', 'Production identification', 'Warehouse labeling'],
    specs: [
      { label: 'Print Speed', val: 14, suffix: ' ips' },
      { label: 'Resolution', val: 600, suffix: ' DPI' },
      { label: 'Ribbon Length', val: 450, suffix: ' m' },
      { label: 'Duty Cycle', val: 24, suffix: '/7 Cont' }
    ],
    blueprint: {
      controller: 'Arm Cortex High-Speed Thermal Drive with Edge Heat Sensor',
      connectivity: 'Gigabit LAN, Dual USB Host, RS-232, GPIO Applicator Port',
      protocols: 'ZPL II, EPL, DPL, SAP NetWeaver Auto-Connect, XML Direct',
      roiMetric: 'Zero barcode line-stops with 100% in-line verification'
    }
  },
  {
    id: 'vid-hw-printer-highperf',
    title: 'TSC Printronix High-Performance Industrial Printer',
    subtitle: '24/7 mission-critical thermal transfer printing with inline barcode verification for high-volume manufacturing and distribution.',
    category: 'printers',
    categoryName: 'Printers',
    oem: 'TSC Printronix / Zebra',
    accentColor: '#10b981',
    badgeText: 'High-Volume 24/7',
    videoUrl: '/assets/videos/printer_highperf_360.mp4',
    fpsTarget: 60,
    tags: ['High-performance industrial printing', 'Inline barcode verification', 'Print & apply ready', 'Continuous duty'],
    specs: [
      { label: 'Print Speed', val: 14, suffix: ' ips' },
      { label: 'Resolution', val: 600, suffix: ' DPI' },
      { label: 'Ribbon Length', val: 600, suffix: ' m' },
      { label: 'Duty Cycle', val: 24, suffix: '/7 Cont' }
    ],
    blueprint: {
      controller: 'Die-Cast Aluminum Industrial Print Engine with ODV Verifier',
      connectivity: 'Gigabit Ethernet, USB Host, Serial RS-232, GPIO Applicator',
      protocols: 'ZPL, TSPL, PGL, XML, SAP SmartForms Native',
      roiMetric: 'Eliminates bad-barcode compliance chargebacks automatically'
    }
  },
  {
    id: 'vid-hw-printer-rfid',
    title: 'Printronix RFID Printer',
    subtitle: 'Encode and print RFID labels for applications that require item identification, inventory visibility and traceability.',
    category: 'printers',
    categoryName: 'Printers',
    oem: 'TSC Printronix / Zebra',
    accentColor: '#fbbf24',
    badgeText: 'RFID Encoded',
    videoUrl: '/assets/videos/printer_rfid_360.mp4',
    fpsTarget: 60,
    tags: ['RFID label printing', 'RFID encoding', 'Item identification', 'Inventory tracking'],
    specs: [
      { label: 'Encoding Speed', val: 12, suffix: ' ips' },
      { label: 'RFID Standard', text: 'ISO 18000-6C', val: 18000, prefix: 'ISO ', suffix: '-6C' },
      { label: 'Tag Pitch Min', val: 16, suffix: ' mm' },
      { label: 'Reprint Acc', val: 100, suffix: '%' }
    ],
    blueprint: {
      controller: 'Adaptive Antenna Array Engine with Auto-Pitch Calibration',
      connectivity: 'Industrial Ethernet, USB 2.0, Centronics, Wireless 802.11ac',
      protocols: 'RFID Gen2, ZPL RFID Extensions, EPC Class 1 Gen 2',
      roiMetric: 'Automated simultaneous print and verify on pallet-level assets'
    }
  },
  {
    id: 'vid-hw-printer-mobile',
    title: 'Brady Mobile Printer',
    subtitle: 'Print labels and receipts at the point of activity with a portable printer for receiving, picking, dispatch or field service.',
    category: 'printers',
    categoryName: 'Printers',
    oem: 'Brady / Zebra',
    accentColor: '#10b981',
    badgeText: 'Drop-Proof IP54',
    videoUrl: '/assets/videos/printer_mobile_360.mp4',
    fpsTarget: 60,
    tags: ['Portable printing', 'Mobile label printing', 'On-site printing', 'Workflow mobility'],
    specs: [
      { label: 'Print Width', val: 4, suffix: ' inch' },
      { label: 'Battery Run', val: 24, suffix: ' hrs' },
      { label: 'Drop Rating', val: 2.1, suffix: 'm' },
      { label: 'Weight', val: 680, suffix: ' g' }
    ],
    blueprint: {
      controller: 'Power-Optimized Mobile Thermal Head Controller',
      connectivity: 'NFC Tap-to-Pair, Dual-Mode Bluetooth 5.0, Wi-Fi 6',
      protocols: 'CPCL, ZPL, ESC/POS, Android & iOS Native SDKs',
      roiMetric: 'Cuts forklift operator travel time by printing labels at pallet drop'
    }
  },
  {
    id: 'vid-hw-printer-desktop',
    title: 'Brady Desktop Printer',
    subtitle: 'Create barcode and product labels for office, retail, dispatch, laboratory and light industrial labeling requirements.',
    category: 'printers',
    categoryName: 'Printers',
    oem: 'Brady / TSC',
    accentColor: '#10b981',
    badgeText: 'Compact Clamshell',
    videoUrl: '/assets/videos/printer_desktop_360.mp4',
    fpsTarget: 60,
    tags: ['Desktop label printing', 'Barcode label printing', 'Product identification', 'Compact printer'],
    specs: [
      { label: 'Print Speed', val: 8, suffix: ' ips' },
      { label: 'Max Width', val: 108, suffix: ' mm' },
      { label: 'Memory', val: 128, suffix: ' MB' },
      { label: 'Resolution', val: 300, suffix: ' DPI' }
    ],
    blueprint: {
      controller: 'High-Torque Clamshell Stepper Motor with Gap/BlackMark Sensor',
      connectivity: 'USB 2.0 Host/Device, 10/100 Ethernet, Serial RS-232',
      protocols: 'TSPL-EZ, ZPL, EPL, Windows & Linux CUPS Drivers',
      roiMetric: 'Low TCO compact shipping label workstation'
    }
  },
  {
    id: 'vid-hw-printer-idcard',
    title: 'HID Fargo HDP6600',
    subtitle: 'Support secure ID card issuance with a card printing solution for employee identification, visitor credentials and access applications.',
    category: 'printers',
    categoryName: 'Printers',
    oem: 'HID Fargo / ATPL',
    accentColor: '#10b981',
    badgeText: 'Over-the-Edge Retransfer',
    videoUrl: '/assets/videos/printer_idcard_360.mp4',
    fpsTarget: 60,
    tags: ['ID card printing', 'Employee identification', 'Credential issuance', 'Card personalization'],
    specs: [
      { label: 'Card Throughput', val: 150, suffix: ' cards/h' },
      { label: 'Resolution', val: 600, suffix: ' DPI' },
      { label: 'Hopper Capacity', val: 200, suffix: ' cards' },
      { label: 'Lamination', val: 100, suffix: '% Edge' }
    ],
    blueprint: {
      controller: 'Thermal Retransfer Micro-Engine with Inline RFID Programmer',
      connectivity: 'Secure AES-256 Gigabit Ethernet, USB 2.0 Host',
      protocols: 'MIFARE DESFire, HID iCLASS SE, ISO 7816 Smart Card',
      roiMetric: 'Instant corporate badge issuance with zero delamination'
    }
  },

  // 3. MOBILITY
  {
    id: 'vid-hw-mobility-enterprise',
    title: 'Enterprise Mobile Computer',
    subtitle: 'Support mobile workflows across warehouses, manufacturing facilities and field operations with an enterprise Android handheld computer.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'Zebra / CipherLab / ATPL',
    accentColor: '#00f0ff',
    badgeText: 'Android Enterprise',
    videoUrl: '/assets/videos/mobility_enterprise_360.mp4',
    fpsTarget: 60,
    tags: ['Enterprise mobile computing', 'Android handheld PDA', 'Warehouse workflows', 'PerfectEdge MDM ready'],
    specs: [
      { label: 'Scan Rate', val: 1200, suffix: ' scans/s' },
      { label: 'Drop Spec', val: 2.0, suffix: 'm' },
      { label: 'Battery Run', val: 16, suffix: ' hrs' },
      { label: 'IP Sealing', val: 67, prefix: 'IP', suffix: '' }
    ],
    blueprint: {
      controller: 'Qualcomm Octa-Core Enterprise Mobile Processor',
      connectivity: 'Wi-Fi 6, Bluetooth 5.2, 4G LTE, NFC',
      protocols: 'Android Enterprise Recommended, PerfectEdge MDM, SAP/WMS',
      roiMetric: 'Standardizes mobile picking, receiving, and dispatch workflows'
    }
  },
  {
    id: 'vid-hw-mobility-rugged',
    title: 'Zebra Rugged Device',
    subtitle: 'Equip frontline teams with rugged mobile devices for data capture and business applications in warehouses, manufacturing and field sites.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'Zebra / CipherLab',
    accentColor: '#00f0ff',
    badgeText: '15.2m Extreme Range',
    videoUrl: '/assets/videos/mobility_360.mp4',
    fpsTarget: 60,
    tags: ['Rugged mobile computing', 'Enterprise data capture', 'Warehouse mobility', 'Industrial operations'],
    specs: [
      { label: 'Read Distance', val: 15.2, suffix: ' m' },
      { label: 'Battery Capacity', val: 7000, suffix: ' mAh' },
      { label: 'Drop Spec', val: 3.0, suffix: 'm' },
      { label: 'Drop Cycles', val: 2000, suffix: ' tumbles' }
    ],
    blueprint: {
      controller: 'Qualcomm Snapdragon Octa-Core 2.2GHz with AI Engine',
      connectivity: 'Wi-Fi 6E, 5G NR Dual SIM, Bluetooth 5.2, NFC',
      protocols: 'Android Enterprise Recommended, SOTI MobiControl, MDM',
      roiMetric: 'High-rack forklift scanning without operator dismounting'
    }
  },
  {
    id: 'vid-hw-mobility-field',
    title: 'CipherLab Field Mobility Device',
    subtitle: 'Help field teams access business applications and capture operational data for service, inspection, delivery and field inventory workflows.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'CipherLab / Newland',
    accentColor: '#00f0ff',
    badgeText: 'Qualcomm Octa-Core',
    videoUrl: '/assets/videos/mobility_field_360.mp4',
    fpsTarget: 60,
    tags: ['Field mobility', 'Mobile data capture', 'Wireless connectivity', 'Workforce applications'],
    specs: [
      { label: 'Screen Size', val: 5.0, suffix: ' inch' },
      { label: 'Battery Life', val: 14, suffix: ' hrs' },
      { label: 'Drop Rating', val: 1.5, suffix: 'm' },
      { label: 'OS Upgradeable', val: 4, suffix: ' generations' }
    ],
    blueprint: {
      controller: 'Qualcomm Octa-Core with Enterprise Mobility Engine',
      connectivity: 'WLAN 802.11ac/ax, Bluetooth 5.0, 4G LTE Worldwide, GPS',
      protocols: 'Android 11 upgradable to 14, PerfectEdge MDM Ready',
      roiMetric: 'Sleek consumer ergonomics with enterprise lifecycle longevity'
    }
  },
  {
    id: 'vid-hw-mobility-cold-storage',
    title: 'Zebra Cold Storage Device',
    subtitle: 'Support barcode-based workflows in temperature-controlled storage and cold-chain environments with mobile hardware.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'Zebra / ATPL Specialized',
    accentColor: '#06b6d4',
    badgeText: '-30°C Freezer Ready',
    videoUrl: '/assets/videos/mobility_cold_storage_360.mp4',
    fpsTarget: 60,
    tags: ['Cold-storage operations', 'Warehouse barcode scanning', 'Rugged mobile computing', 'Inventory identification'],
    specs: [
      { label: 'Min Temp', val: 30, prefix: '-', suffix: '°C' },
      { label: 'Heater Coils', val: 3, suffix: ' zones' },
      { label: 'Speaker Vol', val: 105, suffix: ' dB' },
      { label: 'IP Sealing', val: 68, prefix: 'IP', suffix: '' }
    ],
    blueprint: {
      controller: 'Microprocessor-Controlled Thermal Defrost Engine',
      connectivity: 'Freezer-Tuned Extended Diversity Wi-Fi Antennas',
      protocols: 'ATEX Zone 2, IECEx, Class I Div 2 Non-Incendive',
      roiMetric: 'Eliminates optical fogging downtime in blast freezers'
    }
  },
  {
    id: 'vid-hw-mobility-tablet',
    title: 'ATPL Rugged Industrial Tablet',
    subtitle: 'Access digital workflows on the shopfloor with a rugged tablet for inspections, work instructions, inventory checks and production data.',
    category: 'mobility',
    categoryName: 'Mobile Computers',
    oem: 'ATPL Solutions',
    accentColor: '#00f0ff',
    badgeText: '10.1" 1000-Nit Sunlight',
    videoUrl: '/assets/videos/mobility_tablet_360.mp4',
    fpsTarget: 60,
    tags: ['Rugged tablet', 'Industrial tablet computing', 'Shopfloor mobility', 'Industrial data access'],
    specs: [
      { label: 'Display Nits', val: 1000, suffix: ' nits' },
      { label: 'Screen Res', val: 1920, suffix: 'x1200' },
      { label: 'Drop Spec', val: 1.8, suffix: 'm' },
      { label: 'Hot-Swap', val: 100, suffix: '% seamless' }
    ],
    blueprint: {
      controller: 'Intel Core i5 / Qualcomm Hexagon Platform with TPM 2.0',
      connectivity: 'Pass-through RF Antennas for GPS/WWAN/WLAN on Forklift Dock',
      protocols: 'MIL-STD-810H Vibration, IP65 Waterproof, OPC-UA Client',
      roiMetric: 'Real-time MES job card dispatch directly from forklift cab'
    }
  },

  // 4. RFID
  {
    id: 'vid-hw-rfid-antenna',
    title: 'Zebra RFID Antenna & Omni-ID Max Tags',
    subtitle: 'Build RFID identification and tracking applications with compatible RFID antennas and on-metal tags.',
    category: 'rfid',
    categoryName: 'RFID Portals',
    oem: 'Zebra / Omni-ID / Brady',
    accentColor: '#f59e0b',
    badgeText: '9 dBi Circular Gain',
    videoUrl: '/assets/videos/rfid_antenna_360.mp4',
    fpsTarget: 60,
    tags: ['RFID antennas', 'On-metal RFID tags', 'UHF RFID identification', 'Asset tracking'],
    specs: [
      { label: 'Antenna Gain', val: 9.0, suffix: ' dBic' },
      { label: 'Portal Read Acc', val: 99.9, suffix: '%' },
      { label: 'Tag Temp Max', val: 250, prefix: '+', suffix: '°C' },
      { label: 'Read Distance', val: 12, suffix: ' m' }
    ],
    blueprint: {
      controller: 'UHF Circular Polarized Low-Axial-Ratio Planar Radome Array',
      connectivity: 'Low-Loss N-Type Coaxial Cable to 8-Port RAIN Reader Engine',
      protocols: 'EPCglobal Gen2 (ISO 18000-63), RFID Standard',
      roiMetric: 'Automated dock-door pallet verification with zero manual scan'
    }
  },

  // 5. MARKING / DPM
  {
    id: 'vid-hw-marking-fiber',
    title: 'Forbes Macsa Fiber Laser Marking',
    subtitle: 'Mark serial numbers, codes, logos and product information directly onto suitable materials using fiber laser marking equipment.',
    category: 'marking',
    categoryName: 'DPM Marking',
    oem: 'Forbes Macsa / Telesis',
    accentColor: '#c084fc',
    badgeText: '100,000h Diode Life',
    videoUrl: '/assets/videos/laser_marker_360.mp4',
    fpsTarget: 60,
    tags: ['Permanent product marking', 'Serial number marking', 'Industrial laser marking', 'Product traceability'],
    specs: [
      { label: 'Laser Power', val: 50, suffix: ' W' },
      { label: 'Marking Speed', val: 9000, suffix: ' mm/s' },
      { label: 'Laser Lifetime', val: 100000, suffix: ' hrs' },
      { label: 'Wavelength', val: 1064, suffix: ' nm' }
    ],
    blueprint: {
      controller: 'High-Precision Dual-Axis Digital Galvo Scanning Head with MOPA',
      connectivity: 'Isolated Industrial I/O, Ethernet TCP/IP, PLC Handshake',
      protocols: 'Direct DataMatrix GS1 Serialization, Vector Engraving, DXF',
      roiMetric: 'Permanent lifetime traceability surviving shot-blasting and heat treat'
    }
  },
  {
    id: 'vid-hw-marking-uv',
    title: 'Telesis UV Laser Marking',
    subtitle: 'Create fine, high-contrast marks on suitable materials and components with UV laser marking technology.',
    category: 'marking',
    categoryName: 'DPM Marking',
    oem: 'Telesis / Forbes Macsa',
    accentColor: '#c084fc',
    badgeText: '355nm Zero Heat',
    videoUrl: '/assets/videos/uv_laser_360.mp4',
    fpsTarget: 60,
    tags: ['Precision laser marking', 'Component identification', 'Product coding', 'Industrial traceability'],
    specs: [
      { label: 'Wavelength', val: 355, suffix: ' nm' },
      { label: 'Beam Spot Size', val: 15, suffix: ' µm' },
      { label: 'Heat Spread', val: 0, suffix: ' µm' },
      { label: 'Frequency Rate', val: 200, suffix: ' kHz' }
    ],
    blueprint: {
      controller: 'Triple Harmonic Frequency-Tripled Diode Pumped Solid State UV',
      connectivity: 'Ethernet, Interlock Safety Circuit, Industrial Fume Extraction',
      protocols: 'FDA UDI 21 CFR Part 11 Compliance, ISO 13485 Medical Track',
      roiMetric: 'Marks sterile plastics without surface deformation or material leach'
    }
  },
  {
    id: 'vid-hw-marking-dotpeen',
    title: 'Pin Marking',
    subtitle: 'Permanently identify components with alphanumeric text, serial numbers and codes using pin marking technology.',
    category: 'marking',
    categoryName: 'DPM Marking',
    oem: 'Bradma / ATPL Heavy',
    accentColor: '#c084fc',
    badgeText: 'Tungsten Carbide 92 HRC',
    videoUrl: '/assets/videos/dotpeen_360.mp4',
    fpsTarget: 60,
    tags: ['Permanent component marking', 'Serial number marking', 'Part identification', 'Traceability marking'],
    specs: [
      { label: 'Indentation Depth', val: 0.8, suffix: ' mm' },
      { label: 'Pin Hardness', val: 92, suffix: ' HRC' },
      { label: 'Marking Window', val: 160, suffix: 'x100mm' },
      { label: 'Impact Rate', val: 300, suffix: ' impacts/s' }
    ],
    blueprint: {
      controller: 'Heavy-Duty Solenoid Pulse Driver with Micro-Stepped Ball Screws',
      connectivity: 'RS-232, USB, Ethernet, Factory Discrete Air Interlock',
      protocols: 'Direct Part Mark 2D DataMatrix, Human-Readable Font Specs',
      roiMetric: 'Mark survives heavy powder coating, galvanized zinc, and weather'
    }
  },

  // 6. TOUCH & AUTOMATION
  {
    id: 'vid-hw-touch-industrial',
    title: 'Advantech Industrial Touch System',
    subtitle: 'Provide operators with a touch-enabled interface for accessing production information, machine workflows and shopfloor applications.',
    category: 'touch',
    categoryName: 'Touch Systems',
    oem: 'Advantech / Posiflex / ATPL',
    accentColor: '#fb7185',
    badgeText: 'Fanless IP66 Bezel',
    videoUrl: '/assets/videos/touch_computer_360.mp4',
    fpsTarget: 60,
    tags: ['Industrial touch display', 'Shopfloor interface', 'Operator interaction', 'Industrial computing'],
    specs: [
      { label: 'Screen Diagonal', val: 15.6, suffix: ' inch' },
      { label: 'Touch Points', val: 10, suffix: '-point' },
      { label: 'MTBF Rating', val: 50000, suffix: ' hrs' },
      { label: 'Operating Temp', val: 60, prefix: '+', suffix: '°C' }
    ],
    blueprint: {
      controller: 'Intel Industrial Embedded Processor with Fanless Fin Chassis',
      connectivity: 'Dual Gigabit LAN, 4x Isolated COM Ports, 4x USB 3.2, PCIe slot',
      protocols: 'OPC-DA, SCADA Web Client, Modbus, Windows IoT Enterprise',
      roiMetric: 'Eliminates dust fan failure and oil vapor infiltration on lines'
    }
  },
  {
    id: 'vid-hw-kiosk-modular',
    title: 'Kiosk System',
    subtitle: 'Deploy a dedicated kiosk interface for guided workflows such as information access, visitor processes or operational data entry.',
    category: 'kiosk',
    categoryName: 'Kiosks',
    oem: 'ATPL Kiosks',
    accentColor: '#fb7185',
    badgeText: 'Heavy Gauge Mild Steel',
    videoUrl: '/assets/videos/kiosk_360.mp4',
    fpsTarget: 60,
    tags: ['Kiosk system', 'Industrial kiosk', 'Self-service terminal', 'Touchscreen kiosk'],
    specs: [
      { label: 'Touch Display', val: 21.5, suffix: ' inch' },
      { label: 'Chassis Gauge', val: 2.0, suffix: ' mm Steel' },
      { label: 'Vandal Rating', val: 10, prefix: 'IK', suffix: '' },
      { label: 'Uptime SLA', val: 99.9, suffix: '%' }
    ],
    blueprint: {
      controller: 'Embedded Industrial PC with Lockable Heavy Access Panel',
      connectivity: 'Optical Fiber Uplink, Industrial Wi-Fi 6, 4G Router Failover',
      protocols: 'PerfectEdge MDM Lockdown, SAP Gate Pass Web Interface',
      roiMetric: 'Cuts driver weighbridge and gate turnaround time by 75%'
    }
  },

  // 7. WEARABLE VOICE
  {
    id: 'vid-hw-voice-headset',
    title: 'Vocollect SRX3 Wearable Voice Headset',
    subtitle: 'Support hands-free communication and voice-directed warehouse workflows with a wearable enterprise headset.',
    category: 'voice',
    categoryName: 'Wearable Voice',
    oem: 'Vocollect / Zebra / ATPL',
    accentColor: '#818cf8',
    badgeText: 'Speech Recognition 99.9%',
    videoUrl: '/assets/videos/voice_headset_360.mp4',
    fpsTarget: 60,
    tags: ['Wearable voice headset', 'Hands-free warehouse workflows', 'Voice-directed operations', 'Workforce mobility'],
    specs: [
      { label: 'Noise Cancel', val: 110, suffix: ' dB' },
      { label: 'Pick Rate Boost', val: 35, prefix: '+', suffix: '%' },
      { label: 'Battery Shift', val: 16, suffix: ' hrs' },
      { label: 'Languages', val: 40, prefix: '', suffix: '+ Supported' }
    ],
    blueprint: {
      controller: 'Dual Beamforming Noise-Cancellation Acoustic DSP Engine',
      connectivity: 'Encrypted Industrial BLE 5.1 with Fast Reconnect',
      protocols: 'Vocollect Voice Interface, SAP EWM Voice Direct, WMS Bridge',
      roiMetric: 'Hands-free, eyes-free picking boosts order accuracy to 99.99%'
    }
  }
];

/**
 * Global Hardware Decoder Manager
 * Chrome/Chromium limits concurrent active video decoder sessions.
 * This manager caps concurrent mounted <video> elements to 6.
 * Off-screen or waiting cards display the static first-frame .jpg poster.
 */
const MAX_ACTIVE_DECODERS = 9;
const activeDecoderIds = new Set();
const decoderChangeListeners = new Set();

function notifyDecoderChange() {
  decoderChangeListeners.forEach((listener) => {
    try {
      listener();
    } catch (e) {
      // ignore
    }
  });
}

function requestDecoderSlot(id, isModal = false) {
  if (activeDecoderIds.has(id)) return true;
  if (isModal || activeDecoderIds.size < MAX_ACTIVE_DECODERS) {
    activeDecoderIds.add(id);
    notifyDecoderChange();
    return true;
  }
  return false;
}

function releaseDecoderSlot(id) {
  if (activeDecoderIds.has(id)) {
    activeDecoderIds.delete(id);
    notifyDecoderChange();
  }
}

/**
 * TurntableVideoPlayer
 * 360° video turntable player with viewport-aware mounting,
 * decoder slot limiting, and isolated playback speed updates.
 */
const TurntableVideoPlayer = ({
  src = '/assets/videos/rotating_optimized.mp4',
  poster,
  playbackSpeed = 1,
  inModal = false,
  title = ''
}) => {
  const instanceId = useRef(Math.random().toString(36).substring(2, 9)).current;
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const leaveTimeoutRef = useRef(null);

  const speedRef = useRef(playbackSpeed);
  speedRef.current = playbackSpeed;

  const [inView, setInView] = useState(inModal);
  const [hasSlot, setHasSlot] = useState(inModal);
  const [posterError, setPosterError] = useState(false);

  const posterUrl = useMemo(() => {
    if (poster) return poster;
    if (!src || !src.startsWith('/assets/videos/')) return '';
    return src.replace('/assets/videos/', '/assets/videos/posters/').replace(/\.mp4$/, '.jpg');
  }, [poster, src]);

  // Visible-only IntersectionObserver
  useEffect(() => {
    if (inModal) {
      setInView(true);
      return;
    }

    const container = containerRef.current;
    if (!container || !window.IntersectionObserver) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (leaveTimeoutRef.current) {
              clearTimeout(leaveTimeoutRef.current);
              leaveTimeoutRef.current = null;
            }
            setInView(true);
            if (videoRef.current && videoRef.current.paused) {
              videoRef.current.play().catch(() => { });
            }
          } else {
            if (videoRef.current && !videoRef.current.paused) {
              try {
                videoRef.current.pause();
              } catch (e) { }
            }
            if (leaveTimeoutRef.current) {
              clearTimeout(leaveTimeoutRef.current);
            }
            leaveTimeoutRef.current = setTimeout(() => {
              setInView(false);
              leaveTimeoutRef.current = null;
            }, 600);
          }
        });
      },
      { root: null, rootMargin: '0px', threshold: 0.15 }
    );

    observer.observe(container);
    return () => {
      if (leaveTimeoutRef.current) {
        clearTimeout(leaveTimeoutRef.current);
        leaveTimeoutRef.current = null;
      }
      observer.disconnect();
    };
  }, [inModal]);

  // Decoder slot manager subscription
  useEffect(() => {
    if (inModal) {
      requestDecoderSlot(instanceId, true);
      setHasSlot(true);
      return () => {
        releaseDecoderSlot(instanceId);
      };
    }

    const syncSlot = () => {
      if (inView) {
        if (activeDecoderIds.has(instanceId)) {
          setHasSlot(true);
        } else {
          const granted = requestDecoderSlot(instanceId, false);
          setHasSlot(granted);
        }
      } else {
        releaseDecoderSlot(instanceId);
        setHasSlot(false);
      }
    };

    syncSlot();
    decoderChangeListeners.add(syncSlot);

    return () => {
      decoderChangeListeners.delete(syncSlot);
      releaseDecoderSlot(instanceId);
    };
  }, [inView, inModal, instanceId]);

  const shouldMountVideo = ((inView && hasSlot) || posterError) && Boolean(src);

  // Video playback lifecycle
  useEffect(() => {
    if (!shouldMountVideo) return;
    const v = videoRef.current;
    if (!v) return;

    v.defaultMuted = true;
    v.muted = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.playbackRate = speedRef.current;

    const playPromise = v.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => { });
    }

    return () => {
      try {
        v.pause();
      } catch (e) { }

      setTimeout(() => {
        if (!v.isConnected) {
          try {
            v.removeAttribute('src');
            v.load();
          } catch (e) { }
        }
      }, 0);
    };
  }, [shouldMountVideo, src]);

  // Playback rate sync without reloading
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed]);

  return (
    <div
      ref={containerRef}
      data-turntable-player="true"
      data-title={title}
      data-mounted={shouldMountVideo}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: inModal ? '16px' : '12px'
      }}
    >
      {shouldMountVideo ? (
        <video
          ref={videoRef}
          key={src}
          src={src}
          poster={posterError ? undefined : posterUrl}
          autoPlay={inModal || inView}
          loop
          muted
          playsInline
          preload={inModal || posterError ? 'metadata' : 'auto'}
          onLoadedMetadata={() => {
            if (videoRef.current) {
              videoRef.current.playbackRate = speedRef.current;
            }
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'translateZ(0) scale(1.18)',
            transformOrigin: '25% 25%',
            willChange: 'transform',
            borderRadius: inModal ? '16px' : '12px',
            position: 'relative',
            zIndex: 2,
            pointerEvents: 'none'
          }}
        />
      ) : (
        <img
          src={posterUrl}
          alt={title || 'Product 360 preview'}
          loading="lazy"
          onError={() => setPosterError(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'translateZ(0) scale(1.18)',
            transformOrigin: '25% 25%',
            borderRadius: inModal ? '16px' : '12px',
            position: 'relative',
            zIndex: 2,
            pointerEvents: 'none',
            userSelect: 'none'
          }}
        />
      )}
    </div>
  );
};

export const HardwareVideoMatrixGrid = ({
  activeCategory: externalCategory,
  onCategoryChange,
  hideHeader = false
}) => {
  const { openDemoModal } = useApp();
  const [internalCategory, setInternalCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const selectedCategory = externalCategory !== undefined ? externalCategory : internalCategory;
  const handleCategorySelect = (catId) => {
    setInternalCategory(catId);
    if (onCategoryChange) onCategoryChange(catId);
  };
  const [searchQuery, setSearchQuery] = useState('');
  const [playbackSpeed] = useState(1);
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  const [modalImageIdx, setModalImageIdx] = useState(0);
  const [customProducts, setCustomProducts] = useState([]);
  useEffect(() => { setModalImageIdx(0); }, [activeModalProduct?.id]);
  useEffect(() => {
    let live = true;
    fetchPublicHardware().then((list) => { if (live) setCustomProducts(list.map(normalizeCustomProduct)); });
    return () => { live = false; };
  }, []);

  useEffect(() => {
    const applyTarget = (target) => {
      if (!target) return;
      if (typeof target === 'string' && target.startsWith('brand:')) {
        const brandId = target.slice(6) || 'all';
        setSelectedBrand(brandId);
        handleCategorySelect('all');
      } else {
        setSelectedBrand('all');
        handleCategorySelect(target);
      }
      setTimeout(() => {
        const el = document.getElementById('hardware-video-matrix');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    };

    try {
      const raw = sessionStorage.getItem('atpl_nav_target');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.view === 'hardware' && parsed?.target) {
          sessionStorage.removeItem('atpl_nav_target');
          applyTarget(parsed.target);
        }
      }
    } catch {}

    const onSelectFilter = (e) => {
      if (e.detail?.view === 'hardware' && e.detail?.target) {
        try { sessionStorage.removeItem('atpl_nav_target'); } catch {}
        applyTarget(e.detail.target);
      }
    };
    window.addEventListener('atpl:select-filter', onSelectFilter);
    return () => window.removeEventListener('atpl:select-filter', onSelectFilter);
  }, []);

  const categories = [
    { id: 'all', label: 'All Equipment' },
    { id: 'scanners', label: 'Scanning' },
    { id: 'printers', label: 'Printers' },
    { id: 'mobility', label: 'Mobile Computers' },
    { id: 'rfid', label: 'RFID Portals' },
    { id: 'marking', label: 'DPM Marking' },
    { id: 'plc', label: 'Machine Vision' },
    { id: 'touch', label: 'Touch Systems' },
    { id: 'kiosk', label: 'Kiosks' },
    { id: 'voice', label: 'Wearable Voice' }
  ];

  const brands = [
    { id: 'all', label: 'All Brands' },
    { id: 'honeywell', label: 'Honeywell' },
    { id: 'zebra', label: 'Zebra' },
    { id: 'brady', label: 'Brady' },
    { id: 'datalogic', label: 'Datalogic' },
    { id: 'printronix', label: 'TSC / Printronix' },
    { id: 'newland', label: 'Newland' },
    { id: 'cipherlab', label: 'CipherLab' },
    { id: 'other', label: 'Other Brands' }
  ];

  const matchesBrandFilter = (item, brandId) => {
    if (!brandId || brandId === 'all') return true;
    const hay = `${item.oem || ''} ${item.title || ''}`.toLowerCase();
    if (brandId === 'honeywell') return hay.includes('honeywell');
    if (brandId === 'zebra') return hay.includes('zebra');
    if (brandId === 'brady') return hay.includes('brady');
    if (brandId === 'datalogic') return hay.includes('datalogic');
    if (brandId === 'printronix') return hay.includes('printronix') || hay.includes('tsc');
    if (brandId === 'newland') return hay.includes('newland');
    if (brandId === 'cipherlab') return hay.includes('cipherlab');
    if (brandId === 'other') {
      return !['honeywell', 'zebra', 'brady', 'datalogic', 'printronix', 'tsc', 'newland', 'cipherlab'].some((b) => hay.includes(b));
    }
    return true;
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return [...DOWNLOADED_HARDWARE_PRODUCTS, ...ALL_HARDWARE_VIDEO_PRODUCTS, ...customProducts].filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesBrand = matchesBrandFilter(item, selectedBrand);
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.oem.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesBrand && matchesSearch;
    });
  }, [selectedCategory, selectedBrand, searchQuery, customProducts]);

  return (
    <div id="hardware-360-matrix" style={{ marginTop: '0.5rem', marginBottom: '4rem', position: 'relative' }}>

      {/* SECTION HEADER */}
      {!hideHeader && (
        <div style={{ textAlign: 'center', marginBottom: '2.5rem', position: 'relative' }}>
          <div
            style={{
              position: 'absolute',
              top: '-50%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'min(90vw, 750px)',
              height: '350px',
              background: 'radial-gradient(ellipse at center, rgba(0, 113, 186, 0.12) 0%, rgba(2, 132, 199, 0.05) 45%, transparent 70%)',
              filter: 'blur(50px)',
              pointerEvents: 'none',
              zIndex: 0
            }}
          />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{
              fontSize: 'clamp(2.1rem, 4vw, 3.2rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: '#0f172a',
              lineHeight: 1.15,
              margin: '0 0 0.85rem 0'
            }}>
              Every Industrial Rig. <span style={{ color: '#0071ba' }}>Full 360° Studio Showcase.</span>
            </h2>

            <p style={{
              color: '#475569',
              fontSize: 'clamp(0.95rem, 1.2vw, 1.08rem)',
              maxWidth: '820px',
              margin: '0 auto 1.5rem auto',
              lineHeight: 1.6
            }}>
              Inspect our flagship barcode scanners, industrial printers, rugged Android computers, RFID panels, and laser markers from every single angle in authentic 60 FPS slow-motion turntable capture.
            </p>
          </div>
        </div>
      )}

      {/* FILTER CONTROLS & SEARCH BAR */}
      <style>{`
        .hw-filter-scroll::-webkit-scrollbar { display: none; }
        @media (max-width: 768px) {
          .hw-filter-bar {
            padding: 0.65rem 0.75rem !important;
            margin-bottom: 1.25rem !important;
            border-radius: 14px !important;
          }
          .hw-filter-scroll {
            flex-wrap: nowrap !important;
            overflow-x: auto !important;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            gap: 0.4rem !important;
            padding-bottom: 2px;
          }
          .hw-filter-pill {
            white-space: nowrap !important;
            flex-shrink: 0 !important;
            padding: 0.4rem 0.85rem !important;
            font-size: 0.76rem !important;
          }
          .hw-matrix-grid {
            gap: 1rem !important;
          }
          .hw-product-card {
            padding: 0.95rem !important;
            border-radius: 16px !important;
          }
          .hw-media-box {
            height: 175px !important;
            margin-bottom: 0.75rem !important;
          }
          .hw-card-title {
            font-size: 1.05rem !important;
          }
          .hw-modal-backdrop {
            padding: 0.65rem !important;
          }
          .hw-modal-card {
            padding: 1.15rem !important;
            border-radius: 18px !important;
          }
          .hw-modal-close {
            top: 0.75rem !important;
            right: 0.75rem !important;
            z-index: 20 !important;
          }
          .hw-modal-grid {
            gap: 1rem !important;
          }
          .hw-modal-media {
            height: 210px !important;
            border-radius: 12px !important;
          }
          .hw-modal-title {
            font-size: 1.28rem !important;
          }
        }
      `}</style>
      <div className="hw-filter-bar" style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem',
        marginBottom: '2.5rem',
        padding: '1.15rem 1.4rem',
        borderRadius: '20px',
        background: '#ffffff',
        border: '1.5px solid #e2e8f0',
        boxShadow: '0 4px 20px rgba(0, 50, 100, 0.05)'
      }}>
        {/* Brand Filter Row */}
        <div className="hw-filter-scroll" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
          <span style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: '#64748b',
            marginRight: '0.25rem',
            flexShrink: 0
          }}>
            Brand:
          </span>
          {brands.map((brand) => {
            const isSelected = selectedBrand === brand.id;
            return (
              <button
                key={brand.id}
                type="button"
                className="hw-filter-pill"
                onClick={() => setSelectedBrand(brand.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.4rem 0.95rem',
                  borderRadius: '9999px',
                  fontSize: '0.80rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  border: isSelected ? '1.5px solid #0f172a' : '1px solid #e2e8f0',
                  background: isSelected ? '#0f172a' : '#f8fafc',
                  color: isSelected ? '#ffffff' : '#0f172a',
                  boxShadow: isSelected ? '0 3px 10px rgba(15, 23, 42, 0.2)' : 'none'
                }}
              >
                <span>{brand.label}</span>
              </button>
            );
          })}
        </div>

        <div style={{ height: '1px', background: '#f1f5f9', width: '100%' }} />

        {/* Category Filter Row */}
        <div className="hw-filter-scroll" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
          <span style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: '#64748b',
            marginRight: '0.25rem',
            flexShrink: 0
          }}>
            Category:
          </span>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                className="hw-filter-pill"
                onClick={() => handleCategorySelect(cat.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 1.05rem',
                  borderRadius: '9999px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                  border: isSelected ? '1.5px solid #005a96' : '1px solid #e2e8f0',
                  background: isSelected ? '#0071ba' : '#ffffff',
                  color: isSelected ? '#ffffff' : '#0f172a',
                  boxShadow: isSelected ? '0 4px 12px rgba(0, 113, 186, 0.25)' : '0 1px 3px rgba(0, 0, 0, 0.03)'
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.color = '#0071ba';
                    e.currentTarget.style.borderColor = '#bfdbfe';
                    e.currentTarget.style.background = '#eff6ff';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.color = '#0f172a';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.background = '#ffffff';
                  }
                }}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* PRODUCT VIDEO MATRIX GRID */}
      <div className="hw-matrix-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 310px), 1fr))',
        gap: '1.75rem',
        alignItems: 'stretch'
      }}>
        <AnimatePresence>
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.2) }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              style={{ display: 'flex', width: '100%' }}
            >
              <div
                className="hw-product-card"
                data-card-index={idx}
                data-card-title={product.title}
                style={{
                  borderRadius: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  overflow: 'hidden',
                  padding: '1.35rem',
                  position: 'relative',
                  background: '#ffffff',
                  border: '1.5px solid #e2e8f0',
                  boxShadow: '0 4px 18px rgba(0, 50, 100, 0.04)',
                  transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#0071ba';
                  e.currentTarget.style.boxShadow = '0 16px 36px rgba(0, 113, 186, 0.12)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.boxShadow = '0 4px 18px rgba(0, 50, 100, 0.04)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {/* CARD HEADER */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.9rem', position: 'relative', zIndex: 2 }}>
                  <span style={{
                    fontSize: '0.70rem',
                    fontWeight: 700,
                    letterSpacing: '0.03em',
                    color: '#047857',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: '#ecfdf5',
                    padding: '3px 9px',
                    borderRadius: '999px',
                    border: '1px solid #a7f3d0'
                  }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                    <span>{product.badgeText}</span>
                  </span>
                </div>

                {/* 360° VIDEO / PRODUCT IMAGE BOX */}
                <div
                  className="hw-media-box"
                  onClick={() => setActiveModalProduct(product)}
                  style={{
                    width: '100%',
                    height: '240px',
                    borderRadius: '14px',
                    background: '#f1f5f9',
                    border: '1px solid #e2e8f0',
                    padding: '6px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    marginBottom: '1rem'
                  }}
                  title={product.videoUrl ? 'Click to inspect full-screen 360° model' : 'Click to inspect product gallery & specs'}
                >
                  <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '10px',
                    background: product.videoUrl
                      ? 'linear-gradient(180deg, #1e293b 0%, #111827 100%)'
                      : 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)',
                    overflow: 'hidden',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    filter: product.videoUrl ? 'brightness(1.12) contrast(1.03)' : 'none'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      zIndex: 5,
                      background: 'rgba(255, 255, 255, 0.94)',
                      border: '1px solid rgba(226, 232, 240, 0.95)',
                      padding: '6px',
                      borderRadius: '8px',
                      color: '#0f172a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 8px rgba(15, 23, 42, 0.14)'
                    }}>
                      <Maximize2 size={12} />
                    </div>

                    {!product.videoUrl && product.gallery?.length > 1 && (
                      <div style={{
                        position: 'absolute',
                        bottom: '8px',
                        left: '8px',
                        zIndex: 5,
                        background: 'rgba(15, 23, 42, 0.78)',
                        color: '#ffffff',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        padding: '3px 8px',
                        borderRadius: '999px',
                        letterSpacing: '0.02em'
                      }}>
                        {product.gallery.length} Views
                      </div>
                    )}

                    {product.videoUrl ? (
                      <TurntableVideoPlayer
                        src={product.videoUrl}
                        poster={product.imageUrl || undefined}
                        playbackSpeed={playbackSpeed}
                        title={product.subtitle ? `${product.title} - ${product.subtitle}` : product.title}
                      />
                    ) : (
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          padding: '12px',
                          boxSizing: 'border-box',
                          userSelect: 'none',
                          pointerEvents: 'none'
                        }}
                      />
                    )}
                  </div>
                </div>

                {/* TITLE & SUBTITLE */}
                <h3 className="hw-card-title" style={{
                  fontSize: '1.18rem',
                  fontWeight: 900,
                  color: '#0f172a',
                  marginBottom: '0.35rem',
                  lineHeight: 1.25,
                  letterSpacing: '-0.015em'
                }}>
                  {product.title}
                </h3>
                <p style={{
                  fontSize: '0.84rem',
                  color: '#475569',
                  lineHeight: 1.5,
                  marginBottom: '0.85rem',
                  minHeight: '2.5rem'
                }}>
                  {product.subtitle}
                </p>

                {/* TAG PILLS */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.1rem' }}>
                  {product.tags.slice(0, 3).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        padding: '3px 8px',
                        borderRadius: '6px',
                        background: '#eff6ff',
                        border: '1px solid #bfdbfe',
                        color: '#0071ba'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* SPEC STATS */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.6rem',
                  padding: '0.85rem',
                  borderRadius: '12px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  marginBottom: '1.25rem'
                }}>
                  {product.specs.slice(0, 4).map((spec, sIdx) => (
                    <div key={sIdx}>
                      <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        {spec.label}
                      </div>
                      <div style={{ fontSize: '0.90rem', fontWeight: 900, color: '#0f172a', display: 'flex', alignItems: 'baseline', gap: '2px', marginTop: '2px' }}>
                        {spec.text ? (
                          <span>{spec.text}</span>
                        ) : (
                          <>
                            <span>{spec.prefix || ''}</span>
                            <NumberTicker value={spec.val} decimalPlaces={typeof spec.val === 'number' && spec.val % 1 !== 0 ? 1 : 0} />
                            <span style={{ fontSize: '0.75rem', color: '#0071ba', fontWeight: 700 }}>{spec.suffix}</span>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* ACTION ROW */}
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <a
                    href={`/contact?product=${encodeURIComponent(product.title)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openDemoModal({
                        mode: 'hardware',
                        product: product.title,
                        solution: `${product.title} (${product.oem})`,
                        category: product.category || 'Industrial Hardware',
                        notes: `Requesting enterprise quote & on-site deployment verification for ${product.title}.`
                      });
                    }}
                    style={{
                      flex: 1,
                      padding: '0.6rem 0.95rem',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      borderRadius: '10px',
                      textDecoration: 'none',
                      backgroundColor: '#0071ba',
                      color: '#ffffff',
                      border: 'none'
                    }}
                  >
                    <span>Enquiry Now</span>
                    <ArrowRight size={13} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveModalProduct(product)}
                    style={{
                      flex: 1,
                      padding: '0.6rem 0.95rem',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.45rem',
                      cursor: 'pointer',
                      borderRadius: '10px',
                      background: '#ffffff',
                      border: '1.5px solid #cbd5e1',
                      color: '#0f172a',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                      transition: 'all 0.18s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#0071ba';
                      e.currentTarget.style.color = '#0071ba';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#cbd5e1';
                      e.currentTarget.style.color = '#0f172a';
                    }}
                  >
                    <span>View More</span>
                    <Maximize2 size={13} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* FULLSCREEN 360 INSPECTION MODAL */}
      <AnimatePresence>
        {activeModalProduct && (
          <motion.div
            className="hw-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalProduct(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(15, 23, 42, 0.55)',
              backdropFilter: 'blur(12px)',
              zIndex: 99999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem'
            }}
          >
            <motion.div
              className="hw-modal-card"
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '920px',
                borderRadius: '24px',
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                boxShadow: '0 25px 60px rgba(15, 23, 42, 0.22)',
                padding: '2rem',
                position: 'relative',
                maxHeight: '92vh',
                overflowY: 'auto'
              }}
            >
              <button
                className="hw-modal-close"
                onClick={() => setActiveModalProduct(null)}
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  right: '1.25rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  color: '#0f172a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>

              <div className="hw-modal-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem', alignItems: 'center' }}>

                {/* Left: Big Turntable Video or Multi-Angle Image Gallery */}
                <div>
                  <div className="hw-modal-media" style={{
                    width: '100%',
                    height: '380px',
                    borderRadius: '16px',
                    background: activeModalProduct.videoUrl
                      ? 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)'
                      : 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)',
                    border: '1px solid #cbd5e1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    {activeModalProduct.videoUrl ? (
                      <TurntableVideoPlayer
                        src={activeModalProduct.videoUrl}
                        poster={activeModalProduct.imageUrl || undefined}
                        playbackSpeed={playbackSpeed}
                        inModal={true}
                        title={activeModalProduct.title}
                      />
                    ) : (
                      <img
                        src={(activeModalProduct.gallery && activeModalProduct.gallery[modalImageIdx]) || activeModalProduct.imageUrl}
                        alt={activeModalProduct.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          padding: '18px',
                          boxSizing: 'border-box'
                        }}
                      />
                    )}
                  </div>

                  {!activeModalProduct.videoUrl && activeModalProduct.gallery?.length > 1 && (
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                      {activeModalProduct.gallery.map((imgSrc, idx) => (
                        <button
                          key={imgSrc}
                          type="button"
                          onClick={() => setModalImageIdx(idx)}
                          style={{
                            width: '60px',
                            height: '60px',
                            padding: '4px',
                            borderRadius: '10px',
                            background: '#ffffff',
                            border: modalImageIdx === idx ? '2px solid #0071ba' : '1px solid #cbd5e1',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            overflow: 'hidden',
                            boxShadow: modalImageIdx === idx ? '0 0 0 2px rgba(0, 113, 186, 0.16)' : 'none'
                          }}
                          title={`View angle ${idx + 1}`}
                        >
                          <img
                            src={imgSrc}
                            alt={`${activeModalProduct.title} view ${idx + 1}`}
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Specs */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: '#0071ba',
                      textTransform: 'uppercase'
                    }}>
                      {activeModalProduct.oem}
                    </span>
                    <span style={{ color: '#cbd5e1' }}>•</span>
                    <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>{activeModalProduct.categoryName}</span>
                  </div>

                  <h3 className="hw-modal-title" style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0f172a', marginBottom: '0.5rem', lineHeight: 1.2 }}>
                    {activeModalProduct.title}
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {activeModalProduct.subtitle}
                  </p>

                  <div style={{
                    borderRadius: '12px',
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    padding: '1rem',
                    marginBottom: '1.25rem'
                  }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#0071ba', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                      FACTORY INTEGRATION SPECS
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.82rem' }}>
                      {[
                        { label: 'Controller', value: activeModalProduct.blueprint.controller, isRoi: false },
                        { label: 'Connectivity', value: activeModalProduct.blueprint.connectivity, isRoi: false },
                        { label: 'Protocols', value: activeModalProduct.blueprint.protocols, isRoi: false },
                        { label: 'ROI Impact', value: activeModalProduct.blueprint.roiMetric, isRoi: true }
                      ].map((row, rIdx, arr) => (
                        <div
                          key={row.label}
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '104px 1fr',
                            gap: '0.65rem',
                            alignItems: 'baseline',
                            paddingBottom: rIdx < arr.length - 1 ? '0.55rem' : 0,
                            borderBottom: rIdx < arr.length - 1 ? '1px solid #e2e8f0' : 'none'
                          }}
                        >
                          <span style={{
                            color: row.isRoi ? '#047857' : '#0071ba',
                            fontWeight: 800,
                            fontSize: '0.76rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.03em'
                          }}>
                            {row.label}
                          </span>
                          <span style={{
                            color: row.isRoi ? '#047857' : '#0f172a',
                            fontWeight: row.isRoi ? 700 : 600,
                            lineHeight: 1.45
                          }}>
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <a
                      href={`/contact?product=${encodeURIComponent(activeModalProduct.title)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const prod = activeModalProduct;
                        setActiveModalProduct(null);
                        openDemoModal({
                          mode: 'hardware',
                          product: prod.title,
                          solution: `${prod.title} (${prod.oem})`,
                          category: prod.category || 'Industrial Hardware',
                          notes: `Requesting enterprise quote & on-site deployment verification for ${prod.title}.`
                        });
                      }}
                      style={{
                        flex: 1,
                        padding: '0.75rem 1.25rem',
                        fontSize: '0.9rem',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        cursor: 'pointer',
                        borderRadius: '10px',
                        textDecoration: 'none',
                        backgroundColor: '#0071ba',
                        color: '#ffffff',
                        border: 'none'
                      }}
                    >
                      <span>Enquiry Now</span>
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HardwareVideoMatrixGrid;