import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { MagneticButton } from '../components/ui/magnetic-button';
import { fetchPublicSoftware } from '../services/softwareService';
import { ProductOrbitShowcase } from '../components/ui/product-orbit-showcase';
import { SOFTWARE_CATALOG } from '../data/softwareCatalog';
import {
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  X,
  ZoomIn
} from 'lucide-react';

export const SoftwareView = () => {
  const { openDemoModal, navigateToSoftware } = useApp();
  const [selectedSpecProduct, setSelectedSpecProduct] = useState(null);
  const [activeSpecImage, setActiveSpecImage] = useState(null);
  const [zoomedImage, setZoomedImage] = useState(null);
  const [customSoftware, setCustomSoftware] = useState([]);
  useEffect(() => {
    let live = true;
    fetchPublicSoftware().then((l) => { if (live) setCustomSoftware(l); });
    return () => { live = false; };
  }, []);

  useEffect(() => {
    if (!selectedSpecProduct && !zoomedImage) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (zoomedImage) setZoomedImage(null);
        else setSelectedSpecProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSpecProduct]);

  useEffect(() => {
    const applySoftwareTarget = (target) => {
      if (!target) return;
      const match = softwareProducts.find((p) => p.id === target);
      if (match) setSelectedSpecProduct(match);
    };

    try {
      const raw = sessionStorage.getItem('atpl_nav_target');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.view === 'software' && parsed?.target) {
          sessionStorage.removeItem('atpl_nav_target');
          applySoftwareTarget(parsed.target);
        }
      }
    } catch {}

    const onSelectFilter = (e) => {
      if (e.detail?.view === 'software' && e.detail?.target) {
        try { sessionStorage.removeItem('atpl_nav_target'); } catch {}
        applySoftwareTarget(e.detail.target);
      }
    };
    window.addEventListener('atpl:select-filter', onSelectFilter);
    return () => window.removeEventListener('atpl:select-filter', onSelectFilter);
  }, []);

  const showcaseApps = [
    {
      id: 'mdm',
      name: 'PerfectEdge MDM',
      titlePrimary: 'PERFECTEDGE',
      titleSecondary: 'MDM',
      tagline: 'Smart Device Management Made Simple.',
      badge: '★ #1 TOP PRIORITY · ENTERPRISE FLEET SECURITY',
      color: '#0071ba',
      accentBg: '#eff6ff',
      theme: 'dark',
      ctaColor: '#dc2626',
      ctaHoverColor: '#b91c1c',
      image: '/assets/images/software_mdm.jpg',
      portalUrl: 'https://perfectedgemdm.atplgroup.org/',
      brochureUrl: '/assets/images/brochures/brochure_perfectedge_mdm.png',
      videoUrl: null,
      authenticParagraph: 'Easily add and manage devices from multiple locations through a single centralized MDM platform for seamless operations. Restrict unauthorized app usage like YouTube, games, or social media to improve productivity and security. Track real-time device status including online/offline, charging, battery health, connectivity, and live location updates.',
      features: [
        'Centralized MDM platform for multi-location device management & group-wise organization',
        'Tamper-proof kiosk lockdown restricting YouTube, gaming & unauthorized social apps',
        'Real-time battery health analytics, live charging state & GPS location updates'
      ],
      screenData: {
        title: 'PERFECTEDGE MDM',
        metric: '100% KIOSK LOCK',
        sub: 'Multi-Location Fleet',
        status: 'Unauthorized Apps: Blocked',
        tag: 'MDM PORTAL',
        color: '#38bdf8'
      }
    },
    {
      id: 'labeler',
      name: 'Perfect Labeler',
      titlePrimary: 'PERFECT',
      titleSecondary: 'LABELER',
      tagline: 'Print Anytime. Anywhere Effortlessly',
      badge: '★ #2 TOP PRIORITY · AI CLOUD PRINTING',
      color: '#f59e0b',
      accentBg: '#fffbeb',
      theme: 'light',
      ctaColor: '#1e293b',
      ctaHoverColor: '#0f172a',
      image: '/assets/images/software_labeler.jpg',
      portalUrl: 'https://perfectlabeler.atplgroup.org/',
      brochureUrl: '/assets/images/brochures/brochure_perfect_labeler.png',
      videoUrl: null,
      authenticParagraph: 'Anyone can design and print labels easily without technical training. With cloud-native architecture, there is no extra cost for multiple systems or printers, making it highly scalable and cost-effective across multi-branch operations. Users can generate label templates instantly using simple AI prompts.',
      features: [
        'Users can generate label templates instantly using simple AI prompts',
        'Labels can be generated using Excel upload, PDF upload, or manual data entry',
        'No extra cost for multiple systems or printers across multi-branch facilities'
      ],
      screenData: {
        title: 'PERFECT LABELER',
        metric: 'AI TEMPLATE GEN',
        sub: 'Zero Extra Printer Fee',
        status: 'Multi-Branch: Cloud Sync',
        tag: 'CLOUD LABELING',
        color: '#f59e0b'
      }
    },
    {
      id: 'flow360',
      name: 'Perfect Flow 360',
      titlePrimary: 'PERFECT',
      titleSecondary: 'FLOW 360',
      tagline: 'Customer Relationship Management & Field Operations',
      badge: '★ ENTERPRISE CRM & OPS',
      color: '#10b981',
      accentBg: '#ecfdf5',
      theme: 'dark',
      ctaColor: '#dc2626',
      ctaHoverColor: '#b91c1c',
      image: '/assets/images/software_flow360.jpg',
      portalUrl: 'https://perfectflow360.atplgroup.org',
      brochureUrl: '/assets/images/brochures/brochure_perfect_flow_360.png',
      videoUrl: null,
      authenticParagraph: 'Create and manage leads efficiently while maintaining complete customer details and communication history in one platform. Generate professional quotations instantly, track employee attendance and working hours, and monitor live delivery status.',
      features: [
        'Complete lead management, instant quotations, and sales pricing approvals',
        'Centralized employee attendance, working hours, and field activity monitoring',
        'Live dispatch & product delivery tracking with real-time business analytics'
      ],
      screenData: {
        title: 'PERFECT FLOW 360',
        metric: '360° CRM & OPS',
        sub: 'Field Attendance & Live GPS',
        status: 'Delivery Tracking: Active',
        tag: 'CRM PORTAL',
        color: '#10b981'
      }
    },
    {
      id: 'audit',
      name: 'Perfect Audit',
      titlePrimary: 'PERFECT',
      titleSecondary: 'AUDIT',
      tagline: 'ISO Audit Application for All Industries',
      badge: 'ISO AUDIT & COMPLIANCE',
      color: '#0071ba',
      accentBg: '#eff6ff',
      theme: 'dark',
      ctaColor: '#dc2626',
      ctaHoverColor: '#b91c1c',
      image: '/assets/images/software_audit.jpg',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Audit-Management-System.pdf',
      videoUrl: 'https://www.youtube.com/watch?v=4urwO-BZy08',
      authenticParagraph: 'An ISO Audit application for all industries is a software tool designed to assist companies in conducting and managing audits related to ISO standards. Conducting regular audits ensures that a company’s processes and practices align with these standards, helping to maintain compliance, improve operations, and enhance overall quality.',
      features: [
        'Tailored for manufacturing/production industries to plan, conduct, and manage ISO audits',
        'Ensures continuous compliance with ISO 9001, IATF 16949 & EHS standards',
        'Facilitates continuous improvement efforts and digital CAPA workflows across plants'
      ],
      screenData: {
        title: 'PERFECT AUDIT',
        metric: 'ISO COMPLIANT',
        sub: 'Digital Audit & CAPA',
        status: 'Audit Prep: -70% Time',
        tag: 'VERIFIED',
        color: '#38bdf8'
      }
    },
    {
      id: 'warehouse',
      name: 'Perfect Warehouse',
      titlePrimary: 'PERFECT',
      titleSecondary: 'WAREHOUSE',
      tagline: 'Store Manager Application for Warehouse Optimization',
      badge: 'STORE MANAGER & WAREHOUSE',
      color: '#0071ba',
      accentBg: '#eff6ff',
      theme: 'light',
      ctaColor: '#1e293b',
      ctaHoverColor: '#0f172a',
      image: '/assets/images/software_warehouse.jpg',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Warehouse-Management-System.pdf',
      videoUrl: 'https://www.youtube.com/watch?v=27tgTz-Bclw',
      authenticParagraph: 'Our Store Manager application optimizes and streamlines warehouse operations end-to-end. It generates daily executive reports on inventory movement, cutting manual warehouse administration by 20–30%.',
      features: [
        'Generates intuitive daily reports for Directors and Executives regarding inventory processes',
        'Reduces manual warehouse management workflows by 20% to 30%',
        'Enhances accuracy of inward and outward movement with AI virtual house implementation'
      ],
      screenData: {
        title: 'PERFECT WAREHOUSE',
        metric: '-30% MANUAL',
        sub: 'AI Virtual Warehouse',
        status: 'Daily Exec Reports: Active',
        tag: 'OPTIMIZED',
        color: '#0071ba'
      }
    },
    {
      id: 'trace',
      name: 'Perfect Trace',
      titlePrimary: 'PERFECT',
      titleSecondary: 'TRACE',
      tagline: 'End-to-End Traceability & Supply Chain Visibility',
      badge: 'TRACEABILITY & SUPPLY CHAIN',
      color: '#0071ba',
      accentBg: '#eff6ff',
      theme: 'dark',
      ctaColor: '#dc2626',
      ctaHoverColor: '#b91c1c',
      image: '/assets/images/software_trace.jpg',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Audit-Management-System.pdf',
      videoUrl: 'https://www.youtube.com/watch?v=4urwO-BZy08',
      authenticParagraph: 'A traceability application is a software tool, designed to track and record the movement, origin, and history of products, components, or materials throughout their lifecycle. The main goal of traceability is to provide transparency, accountability, and visibility into the supply chain.',
      features: [
        'Tracks and records movement, origin, and history of products throughout lifecycle',
        'Provides transparency, accountability, and visibility across supply chain tiers',
        'Enhances compliance, facilitates fast recalls, and improves overall process efficiency'
      ],
      screenData: {
        title: 'PERFECT TRACE',
        metric: '100% GENEALOGY',
        sub: 'Lifecycle History Log',
        status: 'Supply Chain: Transparent',
        tag: 'LIVE TRACE',
        color: '#38bdf8'
      }
    },
    {
      id: 'pms',
      name: 'Perfect PMS',
      titlePrimary: 'PERFECT',
      titleSecondary: 'PMS',
      tagline: 'Production Monitoring System with Real-Time Defect Identification',
      badge: 'PRODUCTION MONITORING (MES)',
      color: '#0071ba',
      accentBg: '#eff6ff',
      theme: 'light',
      ctaColor: '#1e293b',
      ctaHoverColor: '#0f172a',
      image: '/assets/images/software_pms.jpg',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Production-Monitoring-System.pdf',
      videoUrl: 'https://www.youtube.com/watch?v=27tgTz-Bclw',
      authenticParagraph: 'Implementing a Production Monitoring System in your unit can lead to increased operational efficiency, reduced downtime, improved quality, and better decision-making based on real-time and historical data. Automated defect detection contributes directly to overall product quality.',
      features: [
        'Tracks, analyzes, and visualizes manufacturing processes in real-time',
        'Automated defect detection prevents non-conforming parts from reaching customers',
        'Substantially reduces machine downtime and boosts shift-level production efficiency'
      ],
      screenData: {
        title: 'PERFECT PMS',
        metric: 'REAL-TIME MES',
        sub: 'Zero Downtime Architecture',
        status: 'Defect Control: Active',
        tag: 'RUNNING',
        color: '#0071ba'
      }
    },
    {
      id: 'verifier',
      name: 'Perfect Verifier',
      titlePrimary: 'PERFECT',
      titleSecondary: 'VERIFIER',
      tagline: 'Accurate Identification & Lean Manufacturing Quality Control',
      badge: 'QUALITY VERIFIER & IDENTIFICATION',
      color: '#0071ba',
      accentBg: '#eff6ff',
      theme: 'dark',
      ctaColor: '#dc2626',
      ctaHoverColor: '#b91c1c',
      image: '/assets/images/software_verifier.jpg',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Quality-Verifier.pdf',
      videoUrl: null,
      authenticParagraph: 'Our proprietary quality verifier ensures accurate product identification, tracking, and defect prevention across the production line. It reduces human error, streamlines inventory control, and enforces lean manufacturing standards for every batch.',
      features: [
        'Ensures accurate identification, tracking, and quality control of products',
        'Aligns directly with lean manufacturing principles and zero-error batch control',
        'Reduces shop-floor labeling discrepancies and strengthens traceability lifecycle'
      ],
      screenData: {
        title: 'PERFECT VERIFIER',
        metric: 'LEAN QUALITY',
        sub: 'Accurate Identification',
        status: 'Batch Verification: Active',
        tag: 'ZERO DEFECTS',
        color: '#38bdf8'
      }
    },
    {
      id: 'vision',
      name: 'Computer Vision System',
      titlePrimary: 'COMPUTER',
      titleSecondary: 'VISION SYSTEM',
      tagline: 'AI/ML Character Engraving Capture & Damage Identification.',
      badge: 'AI/ML DEFECT & CHARACTER CAPTURING',
      color: '#0369a1',
      accentBg: '#f0f9ff',
      theme: 'light',
      ctaColor: '#1e293b',
      ctaHoverColor: '#0f172a',
      image: '/assets/images/stations/vision_ai.webp',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Vision-System.pdf',
      videoUrl: 'https://www.youtube.com/watch?v=27tgTz-Bclw',
      authenticParagraph: 'Capture engraved identification and inspect product surfaces using computer vision to support identification, defect detection and inspection records.',
      features: [
        'Capture directly engraved characters across supported metal and plastic finishes',
        'Inspect product surfaces for visible damage and defects',
        'Maintain digital inspection records for review and traceability'
      ],
      screenData: {
        title: 'COMPUTER VISION SYSTEM',
        metric: 'AI/ML VISION',
        sub: 'Surface & OCR Inspection',
        status: 'Inspection Logging: Active',
        tag: 'MACHINE VISION',
        color: '#38bdf8'
      }
    }
  ];

  const categories = [
    { id: 'all', label: 'All Software Suites' },
    { id: 'mdm', label: 'PERFECTEDGE MDM' },
    { id: 'labeler', label: 'PERFECT LABELER' },
    { id: 'flow360', label: 'PERFECT FLOW 360' },
    { id: 'warehouse', label: 'PERFECT WAREHOUSE' },
    { id: 'trace', label: 'PERFECT TRACE' },
    { id: 'pms', label: 'PERFECT PMS' },
    { id: 'audit', label: 'PERFECT AUDIT' },
    { id: 'verifier', label: 'PERFECT VERIFIER' },
    { id: 'vision', label: 'COMPUTER VISION' }
  ];

  const softwareProducts = [
    {
      id: 'mdm',
      titlePrimary: 'PERFECTEDGE',
      titleSecondary: 'MDM',
      tagline: 'Smart Device Management Made Simple.',
      category: 'MOBILE DEVICE MANAGEMENT & KIOSK LOCKDOWN',
      priorityBadge: '★ #1 TOP PRIORITY · ENTERPRISE FLEET SECURITY',
      theme: 'dark',
      image: '/assets/images/software_mdm.jpg',
      imageAlt: 'ATPL PerfectEdge MDM Fleet Management Dashboard',
      portalUrl: 'https://perfectedgemdm.atplgroup.org/',
      paragraphs: [
        'Easily add and manage devices from multiple locations through a single centralized MDM platform for seamless operations.',
        'Organize devices group-wise based on branch, department, or location for simplified monitoring and management.'
      ],
      bulletPoints: [
        'Easily add and manage devices from multiple locations through a single centralized MDM platform for seamless operations.',
        'Organize devices group-wise based on branch, department, or location for simplified monitoring and management.',
        'Restrict unauthorized app usage like YouTube, games, or social media to improve productivity and security.',
        'Enable secure whitelisting and device-specific link access so shared links work only on authorized devices.',
        'Track real-time device status including online/offline, charging, battery health, connectivity, and live location updates.'
      ],
      ctaColor: '#dc2626',
      ctaHoverColor: '#b91c1c',
      brochureUrl: '/assets/images/brochures/brochure_perfectedge_mdm.png',
      videoUrl: null
    },
    {
      id: 'labeler',
      titlePrimary: 'PERFECT',
      titleSecondary: 'LABELER',
      tagline: 'Print Anytime. Anywhere Effortlessly',
      category: 'CLOUD PRINTING APPLICATION',
      priorityBadge: '★ #2 TOP PRIORITY · AI PROMPT CLOUD PRINTING',
      theme: 'light',
      image: '/assets/images/software_labeler.jpg',
      imageAlt: 'ATPL Perfect Labeler Cloud Barcode Designer Interface',
      portalUrl: 'https://perfectlabeler.atplgroup.org/',
      paragraphs: [
        'Anyone can design and print labels easily without technical training. Cloud-native architecture means no extra cost for multiple systems or printers, making it highly scalable and cost-effective.',
        'Labels can be created and printed from any location, supporting multi-branch operations. All label templates, print jobs, and user activities are managed from a single unified platform.'
      ],
      bulletPoints: [
        'Anyone can design and print labels easily without technical training.',
        'No extra cost for multiple systems or printers, making it more scalable and cost-effective.',
        'Labels can be created and printed from any location, supporting multi-branch operations.',
        'All label templates, print jobs, and user activities are managed from a single platform.',
        'Users can generate label templates instantly using simple AI prompts.',
        'Labels can be generated using Excel upload, PDF upload, or manual data entry.'
      ],
      ctaColor: '#1e293b',
      ctaHoverColor: '#0f172a',
      brochureUrl: '/assets/images/brochures/brochure_perfect_labeler.png',
      videoUrl: null
    },
    {
      id: 'flow360',
      titlePrimary: 'PERFECT',
      titleSecondary: 'FLOW 360',
      tagline: 'Customer Relationship Management & Field Operations',
      category: 'CUSTOMER RELATIONSHIP MANAGEMENT (CRM & OPERATIONS)',
      priorityBadge: '★ ENTERPRISE CRM & FIELD OPS',
      theme: 'dark',
      image: '/assets/images/software_flow360.jpg',
      imageAlt: 'ATPL Perfect Flow 360 Enterprise CRM & Field Operations Dashboard',
      portalUrl: 'https://perfectflow360.atplgroup.org',
      brochureUrl: '/assets/images/brochures/brochure_perfect_flow_360.png',
      videoUrl: null,
      paragraphs: [
        'Create and manage leads efficiently while maintaining complete customer details and communication history in one platform. Generate professional quotations instantly and manage approvals, pricing, and sales processes with ease.',
        'Track employee attendance, working hours, and field activity through a centralized attendance management system, while monitoring sales performance, customer orders, and business growth with real-time reports and analytics.'
      ],
      bulletPoints: [
        'Create and manage leads efficiently while maintaining complete customer details and communication history in one platform.',
        'Generate professional quotations instantly and manage approvals, pricing, and sales processes with ease.',
        'Track employee attendance, working hours, and field activity through a centralized attendance management system.',
        'Monitor sales performance, customer orders, and business growth with real-time reports and analytics.',
        'Manage delivery reports and track product deliveries live to ensure smooth and timely customer service.',
        'Access customer data, sales updates, delivery tracking, and business operations anytime from anywhere securely.'
      ],
      ctaColor: '#dc2626',
      ctaHoverColor: '#b91c1c'
    },
    {
      id: 'warehouse',
      titlePrimary: 'PERFECT',
      titleSecondary: 'WAREHOUSE',
      tagline: 'Store Manager Application for Warehouse Operations',
      category: 'STORE MANAGER & WAREHOUSE MANAGEMENT',
      theme: 'light',
      image: '/assets/images/software_warehouse.jpg',
      imageAlt: 'ATPL Perfect Warehouse Store Manager Application',
      paragraphs: [
        'Our Store Manager application optimizes and streamlines warehouse operations end-to-end.',
        'It generates intuitive daily reports for Directors and Executives regarding inventory processes, leading to a reduction of manual work involved in warehouse management by 20-30%.',
        'It plays a crucial role in enhancing the accuracy of movement for both inward and outward goods, complemented by the AI implementation of a virtual house.'
      ],
      bulletPoints: [
        'Generates intuitive daily reports for Directors and Executives regarding inventory processes',
        'Proven reduction of manual work involved in warehouse management by 20% to 30%',
        'Enhances accuracy of inward and outward goods movement with AI virtual house implementation',
        'Direct two-way integration with SAP S/4HANA, Oracle, and Microsoft Dynamics'
      ],
      ctaColor: '#1e293b',
      ctaHoverColor: '#0f172a',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Warehouse-Management-System.pdf',
      videoUrl: 'https://www.youtube.com/watch?v=27tgTz-Bclw'
    },
    {
      id: 'trace',
      titlePrimary: 'PERFECT',
      titleSecondary: 'TRACE',
      tagline: 'End-to-End Item & Batch Traceability Platform',
      category: 'TRACEABILITY & SUPPLY CHAIN AGGREGATION',
      theme: 'dark',
      image: '/assets/images/software_trace.jpg',
      imageAlt: 'ATPL Perfect Trace Traceability Application',
      paragraphs: [
        'A traceability application is a software tool, designed to track and record the movement, origin, and history of products, components, or materials throughout their lifecycle.',
        'The main goal of traceability is to provide transparency, accountability, and visibility into the supply chain, enabling businesses to monitor and manage various aspects of their operations, such as quality control, compliance, recalls, and overall process efficiency.',
        'This applications play a crucial role in modern supply chain management by enhancing accountability, reducing risks, and improving operational efficiency.'
      ],
      bulletPoints: [
        'Multi-tier packaging aggregation (Item to Carton to Shipper to Pallet) with cryptographic serials',
        'Meets DGFT serialization standards and US-FDA DSCSA export traceability protocols',
        'Batch genealogy recall lookup in under 2 minutes with complete audit reporting'
      ],
      ctaColor: '#dc2626',
      ctaHoverColor: '#b91c1c',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Audit-Management-System.pdf',
      videoUrl: 'https://www.youtube.com/watch?v=4urwO-BZy08'
    },
    {
      id: 'pms',
      titlePrimary: 'PERFECT',
      titleSecondary: 'PMS',
      tagline: 'Production Monitoring System with Real-Time Defect Identification',
      category: 'PRODUCTION MONITORING (MES) & OEE TRACKING',
      theme: 'light',
      image: '/assets/images/software_pms.jpg',
      imageAlt: 'ATPL Perfect PMS Production Monitoring System',
      paragraphs: [
        'Implementing a Production Monitoring System in your unit can lead to increased operational efficiency, reduced downtime, improved quality, and better decision-making based on real-time and historical data.',
        'Automated defect detection contributes directly to overall product quality and customer satisfaction.',
        'Our PMS tracks, analyzes, and visualizes manufacturing processes in real-time, helping plant managers identify bottlenecks instantly.'
      ],
      bulletPoints: [
        'Real-time Overall Equipment Effectiveness (OEE) tracking with shift-level live dashboards',
        'Direct connection to machine PLCs, sensors, and stack lights to capture micro-stoppages',
        'Automated defect classification and root-cause analysis to protect yield'
      ],
      ctaColor: '#1e293b',
      ctaHoverColor: '#0f172a',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Production-Monitoring-System.pdf',
      videoUrl: 'https://www.youtube.com/watch?v=27tgTz-Bclw'
    },
    {
      id: 'audit',
      titlePrimary: 'PERFECT',
      titleSecondary: 'AUDIT',
      tagline: 'ISO Audit Application for All Industries',
      category: 'ISO AUDIT & COMPLIANCE',
      theme: 'dark',
      image: '/assets/images/software_audit.jpg',
      imageAlt: 'ATPL Perfect Audit ISO Audit Application',
      paragraphs: [
        'An ISO Audit application for all industries is a software tool designed to assist companies in conducting and managing audits related to ISO (International Organization for Standardization) standards.',
        'Conducting regular audits ensures that a company’s processes and practices align with these standards, helping to maintain compliance, improve operations, and enhance overall quality.',
        'This Audit application tailored for manufacturing/production industries assists in efficiently planning, conducting, and managing ISO audits, ensuring compliance with standards and facilitating continuous improvement efforts within the organization.'
      ],
      bulletPoints: [
        'Tailored specifically for manufacturing and production plants to streamline compliance audits',
        'Built-in support for ISO 9001:2015, IATF 16949, ISO 14001 EHS, and 5S checklists',
        'Real-time digital CAPA tracking with automated escalation workflows and photo evidence'
      ],
      ctaColor: '#dc2626',
      ctaHoverColor: '#b91c1c',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Audit-Management-System.pdf',
      videoUrl: 'https://www.youtube.com/watch?v=4urwO-BZy08'
    },
    {
      id: 'verifier',
      titlePrimary: 'PERFECT',
      titleSecondary: 'VERIFIER',
      tagline: 'Accurate Identification & Lean Manufacturing Quality Control',
      category: 'QUALITY CONTROL & LEAN MANUFACTURING',
      theme: 'dark',
      image: '/assets/images/software_verifier.jpg',
      imageAlt: 'ATPL Perfect Verifier Quality Application',
      paragraphs: [
        'Our proprietary quality verifier ensures accurate product identification, tracking, and defect prevention across the production line, reducing errors and improving overall efficiency.',
        'It aligns with the principles of lean manufacturing and quality control, ensuring that each batch is accurately identified and monitored throughout its lifecycle.'
      ],
      bulletPoints: [
        'Ensures 100% accurate identification, tracking, and quality control across every production batch',
        'Directly aligns with lean manufacturing principles to eliminate identification errors',
        'Full lifecycle monitoring from raw material verification to finished goods shipping'
      ],
      ctaColor: '#dc2626',
      ctaHoverColor: '#b91c1c',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Quality-Verifier.pdf',
      videoUrl: null
    },
    {
      id: 'vision',
      titlePrimary: 'COMPUTER',
      titleSecondary: 'VISION SYSTEM',
      tagline: 'AI/ML Character Engraving Capture & Damage Identification',
      category: 'AI/ML DEFECT & CHARACTER CAPTURING',
      theme: 'light',
      image: '/assets/images/stations/vision_ai.webp',
      imageAlt: 'ATPL Computer Vision System AI/ML Inspection',
      paragraphs: [
        'The ATPL-Perfect vision system, Powered by ML algorithms, excels in capturing engraved characters on multiple components and tracking products through to the finished goods stage.',
        'This system aids in detecting damages in parts by meticulously recording data, model evolution, algorithmic decisions, and component quality. This ensures accountability, identifies sources of errors or biases, validates results, and facilitates compliance with regulations and standards.',
        'Computer vision system for traceability by capturing characters engraved in components and damage identification in that, helps manufacturers can improve quality control, streamline production processes, and ensure the integrity of their products.'
      ],
      bulletPoints: [
        'AI/ML neural inference captures direct engraved characters across varying metal/plastic finishes',
        'Automated damage and flaw detection with sub-10ms response time on moving conveyors',
        'Complete audit logging of algorithmic decisions for regulatory compliance and traceability'
      ],
      ctaColor: '#1e293b',
      ctaHoverColor: '#0f172a',
      brochureUrl: 'https://atplgroup.com/wp-content/uploads/2024/04/Vision-System.pdf',
      videoUrl: 'https://www.youtube.com/watch?v=27tgTz-Bclw'
    }
  ];

  return (
    <div style={{ backgroundColor: '#ffffff', color: '#1e293b', minHeight: '100vh' }}>

      {/* =========================================================================
          1. HEADER SECTION
         ========================================================================= */}
      <section style={{
        padding: 'clamp(1.5rem, 4vw, 4.5rem) 0 clamp(1.5rem, 3vw, 2.5rem) 0',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        position: 'relative'
      }}>
        <motion.div
          className="container"
          style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(0.85rem, 2.5vw, 2.5rem)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        >
          <span style={{
            display: 'inline-block',
            fontSize: '0.76rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#0071ba',
            backgroundColor: '#eff6ff',
            border: '1px solid #bfdbfe',
            padding: '0.32rem 0.85rem',
            borderRadius: '999px',
            marginBottom: '0.9rem'
          }}>
            ATPL SOFTWARE SOLUTIONS
          </span>

          <h1 style={{
            fontSize: 'clamp(1.65rem, 3.8vw, 3.2rem)',
            fontWeight: 800,
            color: '#0f172a',
            letterSpacing: '-0.025em',
            margin: '0 0 0.75rem 0',
            lineHeight: 1.18,
            fontFamily: 'var(--font-display, Inter, sans-serif)'
          }}>
            Enterprise Software for <strong style={{ color: '#0071ba' }}>Smarter Shopfloor &amp; Business Operations</strong>
          </h1>

          <h2 style={{
            fontSize: 'clamp(1.05rem, 2vw, 1.45rem)',
            fontWeight: 700,
            color: '#334155',
            lineHeight: 1.4,
            marginBottom: '1rem',
            maxWidth: '1050px'
          }}>
            Connected applications for device management, labeling, traceability, warehouse operations and quality control.
          </h2>

          <p style={{
            margin: '0 0 1.5rem 0',
            color: '#475569',
            fontSize: 'clamp(0.92rem, 1.15vw, 1.05rem)',
            lineHeight: 1.65,
            maxWidth: '1050px',
            textAlign: 'left'
          }}>
            Archery Technocrats develops targeted software applications that connect business workflows with shopfloor hardware. Our software suite helps organizations manage mobile devices, automate barcode labeling, coordinate sales operations, control warehouse activities, trace products and strengthen manufacturing quality processes.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <a
              href="#software-interactive-showcase"
              style={{
                backgroundColor: '#0071ba',
                color: '#ffffff',
                borderRadius: '10px',
                padding: '0.78rem 1.35rem',
                fontSize: '0.92rem',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem'
              }}
            >
              <span>Explore Software Solutions</span>
              <ArrowRight size={16} />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                openDemoModal({ mode: 'software', solution: 'ATPL Software Enquiry', notes: 'Initiated from Software Hero' });
              }}
              style={{
                backgroundColor: '#ffffff',
                color: '#0f172a',
                border: '1.5px solid #cbd5e1',
                borderRadius: '10px',
                padding: '0.75rem 1.3rem',
                fontSize: '0.92rem',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem'
              }}
            >
              <span>Talk to Our Team</span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* =========================================================================
          2. RING SHOWCASE (scatter -> ring -> zoom animation)
         ========================================================================= */}
      <ProductOrbitShowcase
        products={showcaseApps}
        title="Explore the ATPL"
        titleAccent="Software Ecosystem"
        subtitle="Discover purpose-built applications designed to support connected business and industrial operations, from device control and labeling to traceability, production monitoring and quality verification."
        onViewDetails={(id) => {
          const match = softwareProducts.find((p) => p.id === id);
          if (match) {
            setActiveSpecImage(null);
            setSelectedSpecProduct(match);
          }
        }}
        onKnowMore={(app) =>
          openDemoModal({
            mode: 'software',
            product: app.name,
            solution: `${app.titlePrimary} ${app.titleSecondary}`,
            notes: `Inquiry for ${app.titlePrimary} ${app.titleSecondary} from Software page`
          })
        }
      />

      {/* =========================================================================
          2B. CRAWLABLE SOFTWARE SUITES & PORTAL DIRECTORY (FULL TEXT, SPECS & LINKS)
         ========================================================================= */}
      <section
        id="software-suites-directory"
        aria-labelledby="software-directory-heading"
        style={{
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1rem, 3vw, 2rem)'
        }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
            <h2
              id="software-directory-heading"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.65rem, 3vw, 2.25rem)',
                fontWeight: 900,
                color: '#0f172a',
                margin: '0 0 0.5rem'
              }}
            >
              Complete ATPL Software Portfolio
            </h2>
            <p style={{ color: '#475569', maxWidth: '68ch', margin: '0 auto', fontSize: '0.98rem', lineHeight: 1.6 }}>
              Explore all nine ATPL applications covering CRM and ERP workflows, mobile device management, barcode &amp; RFID label printing, warehouse management, product traceability, production monitoring and automated quality inspection.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gap: '1.5rem',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))'
            }}
          >
            {softwareProducts.map((prod) => {
              const catalogMatch = SOFTWARE_CATALOG.find((c) => c.id === prod.id);
              const slug = prod.slug || catalogMatch?.slug || prod.id;
              const fullName = prod.name || `${prod.titlePrimary} ${prod.titleSecondary}`.trim();
              const bullets = (prod.bulletPoints || catalogMatch?.bulletPoints || []).slice(0, 4);
              const summary = (prod.paragraphs && prod.paragraphs[0]) || prod.authenticParagraph || prod.tagline;
              return (
                <article
                  key={prod.id}
                  style={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0071ba', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                      {prod.category}
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 900, color: '#0f172a' }}>
                      <a
                        href={`/software/${slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToSoftware(slug);
                        }}
                        style={{ color: 'inherit', textDecoration: 'none' }}
                      >
                        {fullName}
                      </a>
                    </h3>
                    <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#334155', marginTop: '0.2rem' }}>
                      {prod.tagline}
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: '0.88rem', color: '#475569', lineHeight: 1.55 }}>
                    {summary}
                  </p>

                  {bullets.length > 0 && (
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.84rem', color: '#1e293b', lineHeight: 1.45 }}>
                      {bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}

                  <div style={{ marginTop: 'auto', paddingTop: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                    <a
                      href={`/software/${slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToSoftware(slug);
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        backgroundColor: '#0071ba',
                        color: '#ffffff',
                        borderRadius: '8px',
                        padding: '0.5rem 0.9rem',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        textDecoration: 'none'
                      }}
                    >
                      <span>View Details</span>
                      <ArrowRight size={14} />
                    </a>

                    {prod.portalUrl && (
                      <a
                        href={prod.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          backgroundColor: '#ffffff',
                          color: '#0071ba',
                          border: '1px solid #bfdbfe',
                          borderRadius: '8px',
                          padding: '0.5rem 0.9rem',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          textDecoration: 'none'
                        }}
                      >
                        <ExternalLink size={13} />
                        <span>Open portal</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. COMPACT FULL-SPECS MODAL (SHOWN ONLY WHEN "FULL SPECS" IS CLICKED)
         ========================================================================= */}
      {selectedSpecProduct && typeof document !== 'undefined' && createPortal((() => {
        const prod = selectedSpecProduct;
        const catalogEntry = SOFTWARE_CATALOG.find((c) => c.id === prod.id);
        const gallery = prod.gallery || catalogEntry?.gallery || [];
        const logoSrc = prod.logo || catalogEntry?.logo;
        const isDark = prod.theme === 'dark';
        const fullTitle = `${prod.titlePrimary} ${prod.titleSecondary}`;
        const displayImg = activeSpecImage?.src || prod.image;
        const displayAlt = activeSpecImage?.alt || prod.imageAlt || fullTitle;
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="software-spec-modal-title"
            onClick={() => setSelectedSpecProduct(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 999999,
              backgroundColor: 'rgba(15, 23, 42, 0.78)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(1rem, 3vw, 2rem)',
              overflowY: 'auto'
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '1160px',
                maxHeight: '90vh',
                overflowY: 'auto',
                borderRadius: '20px',
                background: isDark
                  ? 'linear-gradient(135deg, #061021 0%, #0b1d3a 60%, #102a54 100%)'
                  : '#ffffff',
                color: isDark ? '#ffffff' : '#0f172a',
                border: isDark ? '1px solid rgba(56, 189, 248, 0.3)' : '1px solid #cbd5e1',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
                padding: 'clamp(1.25rem, 3vw, 2rem)',
                position: 'relative'
              }}
            >
              <button
                type="button"
                aria-label="Close full specifications"
                onClick={() => setSelectedSpecProduct(null)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '999px',
                  border: isDark ? '1px solid rgba(255,255,255,0.2)' : '1px solid #cbd5e1',
                  backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#f8fafc',
                  color: isDark ? '#ffffff' : '#0f172a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 2
                }}
              >
                <X size={18} />
              </button>

              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.75rem',
                alignItems: 'flex-start'
              }}>
                <div style={{ flex: '1.35 1 460px', minWidth: 0 }}>
                  {logoSrc && (
                    <div style={{ marginBottom: '0.85rem' }}>
                      <img
                        src={logoSrc}
                        alt={`${fullTitle} logo`}
                        style={{
                          width: '210px',
                          height: '58px',
                          objectFit: 'cover',
                          objectPosition: 'center',
                          borderRadius: '10px',
                          backgroundColor: '#ffffff',
                          border: '1px solid #e2e8f0',
                          display: 'block'
                        }}
                      />
                    </div>
                  )}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setZoomedImage({ src: displayImg, alt: displayAlt })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setZoomedImage({ src: displayImg, alt: displayAlt });
                      }
                    }}
                    title="Click to enlarge screenshot"
                    style={{ position: 'relative', cursor: 'zoom-in', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    <img
                      src={displayImg}
                      alt={displayAlt}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/assets/images/software_blueprint.svg';
                      }}
                      style={{
                        width: '100%',
                        borderRadius: '12px',
                        border: isDark ? '1px solid rgba(255,255,255,0.16)' : '1px solid #e2e8f0',
                        boxShadow: '0 10px 24px rgba(0,0,0,0.18)',
                        display: 'block'
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '0.65rem',
                        right: '0.65rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        padding: '0.3rem 0.65rem',
                        borderRadius: '999px',
                        backgroundColor: 'rgba(15, 23, 42, 0.82)',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        pointerEvents: 'none'
                      }}
                    >
                      <ZoomIn size={13} />
                      Click to enlarge
                    </span>
                  </div>
                  {gallery.length > 0 && (
                    <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
                      {gallery.map((g) => {
                        const isSel = displayImg === g.src;
                        return (
                          <button
                            key={g.src}
                            type="button"
                            onClick={() => setActiveSpecImage(g)}
                            style={{
                              padding: '0.32rem 0.65rem',
                              borderRadius: '8px',
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              border: isSel ? '1.5px solid #0071ba' : '1px solid #cbd5e1',
                              backgroundColor: isSel ? '#0071ba' : '#f8fafc',
                              color: isSel ? '#ffffff' : '#0f172a'
                            }}
                          >
                            {g.title}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div style={{ flex: '1 1 360px', minWidth: 0 }}>
                  <div style={{
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: isDark ? '#38bdf8' : '#0071ba',
                    marginBottom: '0.25rem',
                    paddingRight: '2.25rem'
                  }}>
                    {prod.category}
                  </div>
                  <h2
                    id="software-spec-modal-title"
                    style={{
                      fontSize: 'clamp(1.35rem, 2.4vw, 1.8rem)',
                      fontWeight: 900,
                      letterSpacing: '-0.02em',
                      margin: '0 0 0.3rem 0',
                      paddingRight: '2.25rem',
                      color: isDark ? '#38bdf8' : '#0071ba'
                    }}
                  >
                    {prod.titlePrimary}{' '}
                    <strong style={{ color: isDark ? '#ffffff' : '#0f172a' }}>{prod.titleSecondary}</strong>
                  </h2>

                  <p style={{
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    color: isDark ? '#93c5fd' : '#475569',
                    margin: '0 0 0.75rem 0'
                  }}>
                    {prod.tagline}
                  </p>

                  <p style={{
                    fontSize: '0.88rem',
                    lineHeight: 1.55,
                    color: isDark ? '#cbd5e1' : '#475569',
                    margin: '0 0 1rem 0'
                  }}>
                    {prod.paragraphs[0]}
                  </p>

                  {prod.bulletPoints && prod.bulletPoints.length > 0 && (
                    <ul style={{
                      listStyle: 'none',
                      padding: '0.75rem 0.9rem',
                      margin: '0 0 1.15rem 0',
                      borderRadius: '12px',
                      backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f8fafc',
                      border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem'
                    }}>
                      {prod.bulletPoints.map((bp, i) => (
                        <li
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.45rem',
                            fontSize: '0.82rem',
                            lineHeight: 1.4,
                            color: isDark ? '#e2e8f0' : '#1e293b'
                          }}
                        >
                          <CheckCircle2 size={14} color={isDark ? '#38bdf8' : '#0071ba'} style={{ marginTop: '2px', flexShrink: 0 }} />
                          <span>{bp}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                    <MagneticButton
                      onClick={() => {
                        setSelectedSpecProduct(null);
                        openDemoModal({
                          mode: 'software',
                          product: prod.name || fullTitle,
                          solution: fullTitle,
                          notes: `Inquiry for ${fullTitle} from Full Specs modal`
                        });
                      }}
                      style={{
                        backgroundColor: prod.ctaColor || '#dc2626',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.65rem 1.25rem',
                        fontSize: '0.86rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        cursor: 'pointer'
                      }}
                    >
                      <span>Enquiry Now</span>
                      <ArrowRight size={15} />
                    </MagneticButton>

                    {prod.portalUrl && (
                      <a
                        href={prod.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          backgroundColor: prod.id === 'labeler' ? '#f59e0b' : '#2563eb',
                          color: prod.id === 'labeler' ? '#0f172a' : '#ffffff',
                          borderRadius: '8px',
                          padding: '0.65rem 1.2rem',
                          fontSize: '0.86rem',
                          fontWeight: 800,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem'
                        }}
                      >
                        <ExternalLink size={14} />
                        <span>Free Trial for 30 Days</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        );
      })(), document.body)}

      {zoomedImage && typeof document !== 'undefined' && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged software screenshot"
          onClick={() => setZoomedImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000000,
            backgroundColor: 'rgba(2, 6, 23, 0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            cursor: 'zoom-out'
          }}
        >
          <button
            type="button"
            aria-label="Close enlarged screenshot"
            onClick={() => setZoomedImage(null)}
            style={{
              position: 'fixed',
              top: '1.25rem',
              right: '1.25rem',
              width: '42px',
              height: '42px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.25)',
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={20} />
          </button>
          <img
            src={zoomedImage.src}
            alt={zoomedImage.alt}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '96vw',
              maxHeight: '92vh',
              width: 'auto',
              height: 'auto',
              borderRadius: '12px',
              boxShadow: '0 24px 80px rgba(0, 0, 0, 0.6)',
              backgroundColor: '#ffffff',
              cursor: 'default'
            }}
          />
        </div>,
        document.body
      )}


      {customSoftware.length > 0 && (
        <section id="more-software" style={{ maxWidth: 1200, margin: '0 auto', padding: '3rem 1.25rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 900, color: '#0f172a', margin: '0 0 1.5rem' }}>More software from ATPL</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {customSoftware.map((sw) => (
              <article key={sw.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sw.accentColor || '#0071ba'}`, borderRadius: 14, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                {sw.imageUrl && <img src={sw.imageUrl} alt={sw.name} loading="lazy" style={{ width: '100%', height: 190, objectFit: 'cover' }} />}
                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', flex: 1 }}>
                  <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>{sw.name}</h3>
                  {sw.tagline && <div style={{ color: sw.accentColor || '#0071ba', fontWeight: 700 }}>{sw.tagline}</div>}
                  {sw.description && <p style={{ margin: 0, color: '#475569', lineHeight: 1.6 }}>{sw.description}</p>}
                  {sw.features?.length > 0 && (
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', color: '#334155', lineHeight: 1.6 }}>
                      {sw.features.map((f, i) => <li key={i}>{f}</li>)}
                    </ul>
                  )}
                  <div style={{ marginTop: 'auto', display: 'flex', gap: '0.6rem', flexWrap: 'wrap', paddingTop: '0.6rem' }}>
                    <button
                      onClick={() => openDemoModal({ mode: 'software', product: sw.name, solution: sw.name, notes: `Inquiry for ${sw.name} from Software page` })}
                      style={{ background: '#0071ba', color: '#fff', border: 0, borderRadius: 8, padding: '0.65rem 1.2rem', fontWeight: 800, cursor: 'pointer' }}
                    >Enquiry Now</button>
                    {sw.portalUrl && <a href={sw.portalUrl} target="_blank" rel="noopener noreferrer" style={{ background: '#2563eb', color: '#fff', borderRadius: 8, padding: '0.65rem 1.2rem', fontWeight: 800, textDecoration: 'none' }}>Free Trial</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* =========================================================================
          4. CLOSING CALL-TO-ACTION
         ========================================================================= */}
      <section style={{
        backgroundColor: '#071326',
        backgroundImage: 'radial-gradient(circle at 20% 25%, rgba(14, 165, 233, 0.2) 0%, transparent 45%), linear-gradient(135deg, #061021 0%, #0b1d3a 55%, #0e264a 100%)',
        padding: '3.25rem 1.25rem',
        color: '#f8fafc',
        textAlign: 'center',
        borderTop: '1px solid rgba(56, 189, 248, 0.22)'
      }}>
        <div style={{ maxWidth: '780px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3.4vw, 2.5rem)', fontWeight: 800, color: '#ffffff', margin: '0 0 0.85rem 0', lineHeight: 1.2 }}>
            Looking for the Right Software for Your Operations?
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '1.02rem', lineHeight: 1.65, margin: '0 0 1.75rem 0' }}>
            Tell us about your business process, shopfloor or warehouse requirements. Our team can help you identify the ATPL software application that best fits your operational needs.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.85rem' }}>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                openDemoModal({ mode: 'software', solution: 'Software Consultation', notes: 'Initiated from Software Closing CTA' });
              }}
              style={{
                backgroundColor: '#0071ba',
                color: '#ffffff',
                border: '1px solid #38bdf8',
                borderRadius: '10px',
                padding: '0.85rem 1.6rem',
                fontSize: '0.95rem',
                fontWeight: 700,
                textDecoration: 'none'
              }}
            >
              Talk to Our Team
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                openDemoModal({ mode: 'software', solution: 'Software Enquiry', notes: 'Initiated from Software Closing CTA' });
              }}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                border: '1px solid rgba(148, 163, 184, 0.35)',
                borderRadius: '10px',
                padding: '0.85rem 1.6rem',
                fontSize: '0.95rem',
                fontWeight: 700,
                textDecoration: 'none'
              }}
            >
              Enquire Now
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};