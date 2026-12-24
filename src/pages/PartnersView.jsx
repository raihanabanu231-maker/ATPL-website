import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import {
  Handshake,
  Search,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Cpu,
  Layers,
  Building2,
  ChevronRight,
  X
} from 'lucide-react';

// ============================================================================
// VERIFIED TECHNOLOGY PARTNERS DATASET (Real atplgroup.com Alliances)
// ============================================================================
export const PARTNERS_DATA = [
  {
    id: "brady",
    n: "Brady",
    full: "Brady Corporation",
    col: "#003B71",
    ac: "#3b82f6",
    img: "/logos/brady.svg",
    s: "Authorized Solution Partner",
    r: "Distributor & Solution Partner",
    d: "Industrial 2D DPM Barcode Imagers, Fixed Scanners, Industrial Label Printers, and RFID Identification Systems.",
    p: ["Brady Industrial Barcode & RFID Printers", "High-Performance Industrial Labels & Tags", "2D & DPM Barcode Scanners", "Portable & Wire-Marking Printers", "Safety & Compliance Identification"],
    c: ["Scanning", "Mobility", "Printing", "RFID"]
  },
  {
    id: "zebra",
    n: "Zebra",
    full: "Zebra Technologies Corporation",
    col: "#000000",
    ac: "#94a3b8",
    img: "/logos/zebra.svg",
    s: "Premier Solution Partner",
    r: "Hardware Partner",
    d: "Enterprise UHF RFID dock antennas, rugged mobile computers, and industrial barcode supplies.",
    p: ["AN4x High-Density RFID Antennas (AN440/AN480)", "Enterprise Barcode Scanners", "Industrial RFID Inlays"],
    c: ["RFID", "Scanning", "Printing"]
  },
  {
    id: "tsc-printronix",
    n: "TSC Printronix",
    full: "TSC Printronix Auto ID",
    col: "#005BAC",
    ac: "#3b82f6",
    img: "/logos/tscprintronix.png",
    s: "Authorized Systems Integrator",
    r: "Hardware Partner",
    d: "Mission-critical enterprise industrial barcode and RFID label printers with inline barcode verification.",
    p: ["T6000e High Performance Industrial RFID Printer", "Print & Apply Engines", "ODV-2D Barcode Verifier Printers", "TX200 Desktop Barcode Printers"],
    c: ["Printing", "RFID"]
  },
  {
    id: "datalogic",
    n: "Datalogic",
    full: "Datalogic S.p.A.",
    col: "#003882",
    ac: "#1d4ed8",
    img: "/logos/datalogic.svg",
    s: "Certified Solution Partner",
    r: "Technology Partner",
    d: "Industrial fixed-mount barcode scanners, liquid lens 2D imagers, and machine vision sensors.",
    p: ["Industrial Fixed Conveyor Scanners", "Matrix 2D High-Speed Imagers", "Handheld Industrial Scanners"],
    c: ["Scanning", "Vision"]
  },
  {
    id: "newland",
    n: "Newland",
    full: "Newland AIDC",
    col: "#D9251D",
    ac: "#ef4444",
    img: "/logos/newland.svg",
    s: "Certified OEM Integrator",
    r: "Technology Partner",
    d: "High-performance OEM 2D scan engines, handheld barcode scanners, and rugged touch terminals.",
    p: ["2D OEM Scan Engines", "Industrial Stationary Scanners", "Rugged Android Touch Handhelds"],
    c: ["Scanning", "Mobility"]
  },
  {
    id: "cipherlab",
    n: "CipherLab",
    full: "CipherLab Co., Ltd.",
    col: "#0072CE",
    ac: "#0284c7",
    img: "/logos/cipherlab.png",
    s: "Authorized Systems Partner",
    r: "Technology Partner",
    d: "Rugged Android mobile computers and wireless barcode scanners for warehousing and supply chains.",
    p: ["Enterprise Android Mobile Computers", "Bluetooth Pocket Scanners", "Wearable Ring Scanners"],
    c: ["Mobility", "Scanning"]
  },
  {
    id: "advantech",
    n: "Advantech",
    full: "Advantech Co., Ltd.",
    col: "#003E7E",
    ac: "#0284c7",
    img: "/logos/advantech.png",
    s: "Premier Industrial IoT Partner",
    r: "Technology Partner",
    d: "Industrial IoT edge computing hardware, rugged touch panel PCs, and industrial Ethernet switches.",
    p: ["Industrial Touch Panel PCs", "Industrial Ethernet Switches", "Modbus Gateways", "Edge IoT Computing Systems"],
    c: ["Industrial PC", "Automation"]
  },
  {
    id: "axis",
    n: "Axis",
    full: "Axis Communications AB",
    col: "#FDB913",
    ac: "#fbbf24",
    img: "/logos/axis.svg",
    s: "Certified Vision Alliance",
    r: "Technology Partner",
    d: "Thermal CCTV vision, AI-assisted factory perimeter security, and intelligent optical analytics.",
    p: ["Thermal CCTV Vision", "AI Factory Perimeter Security", "Optical Analytics Sensors", "Network Video Recorders"],
    c: ["Vision", "Security"]
  },
  {
    id: "bradma",
    n: "Bradma",
    full: "Bradma Automating The Future",
    col: "#D32F2F",
    ac: "#f87171",
    img: "/logos/bradma.png",
    s: "Authorized DPM Partner",
    r: "Technology Partner",
    d: "Automated product marking machines, packaging traceability, and industrial impact presses.",
    p: ["Automated Product Marking", "Packaging Traceability", "Impact Marking Presses", "Shopfloor Serialization"],
    c: ["Marking", "Automation"]
  },
  {
    id: "forbes-macsa",
    n: "Forbes Macsa",
    full: "Forbes Macsa id Private Limited",
    col: "#C8102E",
    ac: "#f43f5e",
    img: "/logos/forbesmacsa.png",
    s: "Laser Serialization Alliance",
    r: "Technology Partner",
    d: "Industrial coding and high-speed laser serialization for packaging lines.",
    p: ["Icon 10 & Icon 30 Packaging Lasers", "High-Speed Laser Coding", "Continuous Inkjet (CIJ)", "Thermal Inkjet (TIJ)"],
    c: ["Marking", "Traceability"]
  },
  {
    id: "nilfisk",
    n: "Nilfisk",
    full: "Nilfisk Industrial",
    col: "#002855",
    ac: "#60a5fa",
    img: "/logos/nilfisk.png",
    s: "Cleanroom Automation Alliance",
    r: "Technology Partner",
    d: "Autonomous plant maintenance, industrial vacuum systems, and automated cleaning equipment.",
    p: ["Continuous Vacuum Systems", "Autonomous Floor Scrubbers", "Cleanroom Equipment", "Plant Maintenance Automation"],
    c: ["Automation", "Maintenance"]
  },
  {
    id: "soti",
    n: "SOTI",
    full: "SOTI Inc.",
    col: "#0054A6",
    ac: "#38bdf8",
    img: "/logos/soti.png",
    s: "Certified Enterprise MDM Partner",
    r: "Technology Partner",
    d: "Enterprise Mobile Device Management (MDM) and remote over-the-air diagnostic control.",
    p: ["SOTI MobiControl", "Centralized Device Management", "Remote Diagnostic OTA Support", "Frontline Asset Visibility"],
    c: ["Mobility", "Software"]
  },
  {
    id: "telesis",
    n: "Telesis",
    full: "Telesis Technologies, Inc.",
    col: "#0A2A5E",
    ac: "#06b6d4",
    img: "/logos/telesis.png",
    s: "Industrial Laser Alliance",
    r: "Technology Partner",
    d: "Direct Part Marking (DPM) industrial lasers and permanent dot peen pin markers.",
    p: ["Fiber Laser Marking Systems", "CO2 Laser Engravers", "UV Laser Markers", "Dot Peen Pin Markers", "Industrial Traceability"],
    c: ["Marking", "Traceability"]
  },
  {
    id: "csl",
    n: "CSL",
    full: "Convergence Systems Limited",
    col: "#0284C7",
    ac: "#22d3ee",
    img: "/logos/csl.svg",
    s: "RFID Hardware Alliance",
    r: "Technological Partner",
    d: "High-performance passive RFID readers, antennas, and handheld RFID inventory devices.",
    p: ["Fixed UHF RFID Readers", "Directional RFID Antennas", "Handheld RFID Terminals", "Asset Tracking Portals"],
    c: ["RFID"]
  },
  {
    id: "fargo",
    n: "Fargo",
    full: "HID Global (Fargo)",
    col: "#003B71",
    ac: "#0ea5e9",
    img: "/logos/fargo.svg",
    s: "Secure Credential Alliance",
    r: "Hardware Partner",
    d: "High-definition retransfer ID card printers and secure employee credential issuance systems.",
    p: ["HDP6600xe High-Definition ID Card Printers", "Dual-Sided Card Printing Modules", "Secure Holographic Laminators"],
    c: ["Printing", "Security"]
  },
  {
    id: "raiser",
    n: "Raiser",
    full: "Raiser Industrial",
    col: "#0284C7",
    ac: "#38bdf8",
    img: "/logos/raiser.png",
    s: "Material Logistics Partner",
    r: "Technology Partner",
    d: "Automated conveyor transfers, plant logistics, pallet handling, and shopfloor storage systems.",
    p: ["Automated Conveyor Transfers", "Pallet Handling Equipment", "Shopfloor Storage Racks", "Line Logistics Transfers"],
    c: ["Automation", "Logistics"]
  },
  {
    id: "gs1",
    n: "GS1 India",
    full: "GS1 India (Global Standards 1)",
    col: "#F26322",
    ac: "#ea580c",
    img: "/logos/gs1.svg",
    s: "Authorized Solution Partner",
    r: "Standards & Compliance Partner",
    d: "Global barcode standards, serialization compliance, and item-to-pallet supply chain traceability.",
    p: ["1D/2D Barcode Verification & Grading", "GS1 EPCIS Serialization", "Item-to-Pallet Traceability Standards"],
    c: ["Traceability", "Standards"]
  }
];

export const PartnersView = () => {
  const { openDemoModal } = useApp();

  // Extract all categories
  const allCategories = useMemo(() => {
    const set = new Set();
    PARTNERS_DATA.forEach(p => p.c.forEach(cat => set.add(cat)));
    return ['All', ...Array.from(set).sort()];
  }, []);

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPartner, setSelectedPartner] = useState(PARTNERS_DATA[0]);

  useEffect(() => {
    const applyPartnerTarget = (target) => {
      if (!target) return;
      setActiveCategory(target);
    };
    try {
      const raw = sessionStorage.getItem('atpl_nav_target');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.view === 'partners' && parsed?.target) {
          sessionStorage.removeItem('atpl_nav_target');
          applyPartnerTarget(parsed.target);
        }
      }
    } catch {}
    const onSelectFilter = (e) => {
      if (e.detail?.view === 'partners' && e.detail?.target) {
        try { sessionStorage.removeItem('atpl_nav_target'); } catch {}
        applyPartnerTarget(e.detail.target);
      }
    };
    window.addEventListener('atpl:select-filter', onSelectFilter);
    return () => window.removeEventListener('atpl:select-filter', onSelectFilter);
  }, []);

  // Dynamic Cycling Word in Hero
  const cyclingWords = ['Scanning', 'RFID', 'Machine Vision', 'Industrial Printing', 'Mobility', 'Automation'];
  const [cyclingIdx, setCyclingIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCyclingIdx(prev => (prev + 1) % cyclingWords.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [cyclingWords.length]);

  // Filtered partners
  const filteredPartners = useMemo(() => {
    return PARTNERS_DATA.filter(p => {
      const matchesCat = activeCategory === 'All' || p.c.includes(activeCategory);
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCat;
      const matchesSearch =
        p.n.toLowerCase().includes(q) ||
        p.full.toLowerCase().includes(q) ||
        p.d.toLowerCase().includes(q) ||
        p.p.some(prod => prod.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Keep selected partner valid when filtered
  useEffect(() => {
    if (filteredPartners.length > 0 && !filteredPartners.some(p => p.id === selectedPartner.id)) {
      setSelectedPartner(filteredPartners[0]);
    }
  }, [filteredPartners, selectedPartner]);

  // 3D Ring State & Animation
  const [ringAngle, setRingAngle] = useState(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const currentAngleRef = useRef(0);
  const animFrameRef = useRef(null);

  // Auto-spin 3D ring
  useEffect(() => {
    const spin = () => {
      if (!isDraggingRef.current && !isHoveredRef.current) {
        currentAngleRef.current += 0.22;
        setRingAngle(currentAngleRef.current);
      }
      animFrameRef.current = requestAnimationFrame(spin);
    };
    animFrameRef.current = requestAnimationFrame(spin);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Drag-to-spin handlers
  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX || (e.touches && e.touches[0].clientX) || 0;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const delta = clientX - startXRef.current;
    startXRef.current = clientX;
    currentAngleRef.current += delta * 0.45;
    setRingAngle(currentAngleRef.current);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  // Cylinder radius based on number of cards
  const ringRadius = useMemo(() => {
    const count = Math.max(6, filteredPartners.length);
    return Math.max(340, Math.round((count * 170) / (2 * Math.PI)));
  }, [filteredPartners.length]);

  return (
    <div style={{ backgroundColor: 'transparent', color: '#0f172a', minHeight: '100vh', overflowX: 'clip', fontFamily: 'Inter, system-ui, sans-serif' }}>

      <style>{`
        .partner-marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeRun 40s linear infinite;
        }
        .partner-marquee-track:hover {
          animation-play-state: paused;
        }
        @keyframes marqueeRun {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ring-3d-stage {
          perspective: 1200px;
          perspective-origin: 50% 50%;
          transform-style: preserve-3d;
        }
        .ring-3d-rotator {
          transform-style: preserve-3d;
          transition: transform 0.1s linear;
        }
        .ring-3d-tile {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transition: box-shadow 0.25s ease, transform 0.25s ease;
        }
        .ring-3d-tile:hover {
          box-shadow: 0 10px 30px rgba(0, 113, 186, 0.25), 0 0 0 2px #0071ba !important;
        }
        @media (max-width: 768px) {
          .ring-3d-stage {
            height: 250px !important;
            perspective: 900px !important;
            overflow: hidden !important;
          }
          .ring-3d-rotator {
            scale: 0.68;
          }
          .details-panel-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* =====================================================================
          1. ALLIANCES HERO WITH CYCLING KEYWORD & 3 STAT METRICS
         ===================================================================== */}
      <section style={{
        position: 'relative',
        minHeight: '480px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5.5rem 1.5rem 3rem 1.5rem',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
        borderBottom: '1px solid #e2e8f0'
      }}>

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '960px', margin: '0 auto' }}>

          {/* Eyebrow Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 18px',
            backgroundColor: '#eff6ff',
            border: '1.5px solid #bfdbfe',
            borderRadius: '999px',
            color: '#0071ba',
            fontSize: '12px',
            fontWeight: 800,
            letterSpacing: '0.08em',
            marginBottom: '1.5rem'
          }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#0071ba', boxShadow: '0 0 8px rgba(0, 113, 186, 0.6)' }} />
            <span>CERTIFIED INDUSTRIAL TECHNOLOGY ALLIANCES &amp; OEM NETWORK</span>
          </div>

          {/* Dynamic Headline */}
          <h1 style={{
            fontSize: 'clamp(2rem, 4.4vw, 3.6rem)',
            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            color: '#0f172a',
            margin: '0 0 1.15rem 0'
          }}>
            Industrial Technology Partners for <span style={{ color: '#0071ba' }}>AIDC, Automation &amp; Enterprise Solutions</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 1.25vw, 1.12rem)',
            color: '#475569',
            lineHeight: 1.65,
            maxWidth: '780px',
            margin: '0 auto 1.65rem auto'
          }}>
            Archery Technocrats collaborates with leading global technology manufacturers and OEMs to deliver integrated industrial hardware, AIDC, barcode, RFID and automation solutions. Through our technology partnerships, we help businesses identify the right equipment, integrate industrial technologies into existing operations and support reliable deployment across manufacturing, warehousing and supply chain environments.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginBottom: '2.25rem' }}>
            <a
              href="#partners-logo-showcase"
              style={{
                backgroundColor: '#0071ba',
                color: '#ffffff',
                borderRadius: '10px',
                padding: '0.78rem 1.4rem',
                fontSize: '0.92rem',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem'
              }}
            >
              <span>Explore Our Partners</span>
              <ArrowRight size={16} />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                openDemoModal({ mode: 'partner', solution: 'OEM Partnership Enquiry', notes: 'Initiated from Partners Hero' });
              }}
              style={{
                backgroundColor: '#ffffff',
                color: '#0f172a',
                border: '1.5px solid #cbd5e1',
                borderRadius: '10px',
                padding: '0.75rem 1.35rem',
                fontSize: '0.92rem',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem'
              }}
            >
              <span>Become a Partner</span>
            </a>
          </div>

          {/* 3 Count-Up Stat Metric Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.25rem',
            maxWidth: '760px',
            margin: '0 auto'
          }}>
            <div style={{ backgroundColor: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '1.25rem', boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)' }}>
              <div style={{ fontSize: 'clamp(2rem, 3.2vw, 2.6rem)', fontWeight: 900, color: '#0071ba', lineHeight: 1, marginBottom: '6px' }}>17+</div>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Global Technology Partners</div>
              <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '4px' }}>OEM and technology relationships</div>
            </div>
            <div style={{ backgroundColor: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '1.25rem', boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)' }}>
              <div style={{ fontSize: 'clamp(2rem, 3.2vw, 2.6rem)', fontWeight: 900, color: '#0071ba', lineHeight: 1, marginBottom: '6px' }}>15+</div>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Industry Sectors</div>
              <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '4px' }}>Industrial applications served</div>
            </div>
            <div style={{ backgroundColor: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '1.25rem', boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)' }}>
              <div style={{ fontSize: 'clamp(2rem, 3.2vw, 2.6rem)', fontWeight: 900, color: '#0071ba', lineHeight: 1, marginBottom: '6px' }}>64+</div>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Supported Product Lines</div>
              <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '4px' }}>Supported hardware categories</div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. PARTNER LOGO SHOWCASE & SCROLLING MARQUEE STRIP
         ===================================================================== */}
      <section id="partners-logo-showcase" style={{ padding: '2.5rem 1.5rem 1.25rem 1.5rem', textAlign: 'center', maxWidth: '920px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', fontWeight: 900, color: '#0f172a', margin: '0 0 0.75rem 0' }}>
          Global Technology Partners Powering Industrial Innovation
        </h2>
        <p style={{ fontSize: '0.98rem', color: '#475569', lineHeight: 1.65, margin: 0 }}>
          We work with established technology manufacturers and OEMs to bring dependable industrial identification, printing, scanning, RFID and enterprise mobility technologies to businesses. Our partner ecosystem enables us to recommend suitable products and technologies based on application requirements, operational environments and integration needs.
        </p>
      </section>

      {/* =====================================================================
          2. SCROLLING MARQUEE STRIP (WHITE ROUNDED LOGO PILLS)
         ===================================================================== */}
      <div style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        backgroundColor: '#f8fafc',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0',
        padding: '14px 0',
        marginBottom: '3rem'
      }}>
        <div className="partner-marquee-track">
          {[...PARTNERS_DATA, ...PARTNERS_DATA].map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setSelectedPartner(p);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#ffffff',
                border: '1.5px solid #e2e8f0',
                borderRadius: '999px',
                height: '48px',
                minWidth: '96px',
                padding: '6px 20px',
                margin: '0 8px',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.08)',
                flexShrink: 0
              }}
              title={p.full}
            >
              <img
                src={p.img}
                alt={idx < PARTNERS_DATA.length ? p.full : ''}
                aria-hidden={idx >= PARTNERS_DATA.length ? 'true' : undefined}
                style={{ height: '28px', width: 'auto', maxWidth: '120px', objectFit: 'contain', display: 'block', pointerEvents: 'none' }}
              />
            </button>
          ))}
        </div>
      </div>


      {/* =====================================================================
          4. INTERACTIVE 3D AUTO-SPINNING RING OF LOGOS
         ===================================================================== */}
      <section
        style={{ position: 'relative', marginBottom: '3.5rem', overflow: 'hidden' }}
        onMouseEnter={() => { isHoveredRef.current = true; }}
        onMouseLeave={() => { isHoveredRef.current = false; }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', fontWeight: 900, color: '#0f172a', margin: '0 0 0.6rem 0' }}>
            Connected by Technology. Driven by Innovation.
          </h2>
          <p style={{ fontSize: '0.98rem', color: '#475569', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto 1.5rem auto' }}>
            Explore the technology brands and OEM ecosystem supporting our industrial hardware, AIDC and enterprise technology solutions.
          </p>

          <div
            className="ring-3d-stage"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            style={{
              position: 'relative',
              width: '100%',
              height: '380px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'grab',
              userSelect: 'none'
            }}
          >
            <div
              className="ring-3d-rotator"
              style={{
                position: 'relative',
                width: '160px',
                height: '80px',
                transform: `rotateY(${ringAngle}deg)`
              }}
            >
              {filteredPartners.map((partner, idx) => {
                const theta = (360 / filteredPartners.length) * idx;
                const isSelected = selectedPartner.id === partner.id;

                return (
                  <div
                    key={partner.id}
                    className="ring-3d-tile"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPartner(partner);
                    }}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '150px',
                      height: '76px',
                      backgroundColor: '#ffffff',
                      borderRadius: '14px',
                      boxShadow: isSelected
                        ? `0 0 32px ${partner.ac}, 0 0 0 3px ${partner.ac}`
                        : '0 8px 24px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '10px 16px',
                      cursor: 'pointer',
                      transform: `rotateY(${theta}deg) translateZ(${ringRadius}px) scale(${isSelected ? 1.12 : 1})`,
                      boxSizing: 'border-box'
                    }}
                  >
                    <img
                      src={partner.img}
                      alt=""
                      aria-hidden="true"
                      style={{ height: '42px', width: 'auto', maxWidth: '100%', objectFit: 'contain', display: 'block', pointerEvents: 'none' }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <p style={{ fontSize: '13px', color: '#64748b', marginTop: '1rem' }}>
            ✦ Auto-spinning 3D Ring • Drag horizontally to spin • Hover to slow
          </p>
        </div>
      </section>

      {/* =====================================================================
          5. OUR TECHNOLOGY CAPABILITIES
         ===================================================================== */}
      <section style={{ maxWidth: '1240px', margin: '0 auto', padding: '1rem 1.5rem 3.5rem 1.5rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2rem auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.65rem, 3vw, 2.25rem)', fontWeight: 900, color: '#0f172a', margin: '0 0 0.6rem 0' }}>
            Our Technology Capabilities
          </h2>
          <p style={{ fontSize: '0.98rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
            Core AIDC, RFID, industrial printing and automation capabilities delivered through our OEM partner network.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.25rem' }}>
          {[
            {
              title: 'AIDC & Barcode Technology',
              desc: 'Industrial barcode scanners, mobile computers, fixed-mount scanners and barcode identification equipment for business operations.',
              icon: Cpu
            },
            {
              title: 'RFID & Identification Solutions',
              desc: 'RFID readers, antennas, tags and tracking technologies supporting inventory visibility, asset tracking and product traceability.',
              icon: Layers
            },
            {
              title: 'Industrial Printing Solutions',
              desc: 'Industrial barcode printers, RFID printers and labeling equipment for manufacturing, packaging and warehouse operations.',
              icon: ShieldCheck
            },
            {
              title: 'Industrial Automation & Integration',
              desc: 'Connected industrial technologies designed to support production processes, shopfloor operations and business-system integration.',
              icon: Handshake
            }
          ].map((cap) => {
            const CapIcon = cap.icon;
            return (
              <div
                key={cap.title}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderTop: '4px solid #0071ba',
                  borderRadius: '16px',
                  padding: '1.4rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                  boxShadow: '0 6px 20px rgba(15, 23, 42, 0.04)'
                }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#eff6ff', color: '#0071ba', display: 'grid', placeItems: 'center' }}>
                  <CapIcon size={20} />
                </div>
                <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: '#0f172a' }}>{cap.title}</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#475569', lineHeight: 1.6 }}>{cap.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          6. PARTNERSHIP FAQS
         ===================================================================== */}
      <section style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0', padding: '3rem 1.5rem' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.55rem, 2.8vw, 2.1rem)', fontWeight: 900, color: '#0f172a', margin: '0 0 1.5rem 0', textAlign: 'center' }}>
            Partnership &amp; Technology FAQs
          </h2>
          <div style={{ display: 'grid', gap: '0.9rem' }}>
            {[
              {
                q: "Who are Archery Technocrats' technology partners?",
                a: 'Archery Technocrats works with global industrial technology manufacturers and OEMs across AIDC, barcode scanning, RFID, industrial printing, mobile computing and enterprise technology.'
              },
              {
                q: 'What industrial technologies does Archery Technocrats support?',
                a: 'Our technology ecosystem covers barcode scanners, RFID systems, industrial printers, mobile computers, machine vision, industrial identification and automation technologies.'
              },
              {
                q: 'Does Archery Technocrats provide industrial automation solutions?',
                a: 'Yes. Archery Technocrats provides industrial hardware, AIDC technologies and software solutions that support manufacturing, warehouse and supply chain operations.'
              },
              {
                q: 'Can businesses become technology partners with Archery Technocrats?',
                a: 'Businesses interested in OEM collaboration, industrial technology distribution and integration opportunities can contact our team to discuss potential partnerships.'
              }
            ].map((item) => (
              <div key={item.q} style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.1rem 1.35rem' }}>
                <h3 style={{ margin: '0 0 0.4rem 0', fontSize: '1rem', fontWeight: 800, color: '#0f172a' }}>{item.q}</h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. PARTNERSHIP CALL TO ACTION
         ===================================================================== */}
      <section style={{
        backgroundColor: '#071326',
        backgroundImage: 'radial-gradient(circle at 20% 25%, rgba(14, 165, 233, 0.2) 0%, transparent 45%), linear-gradient(135deg, #061021 0%, #0b1d3a 55%, #0e264a 100%)',
        padding: '3.25rem 1.25rem',
        color: '#f8fafc',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '780px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3.4vw, 2.4rem)', fontWeight: 800, color: '#ffffff', margin: '0 0 0.85rem 0', lineHeight: 1.2 }}>
            Building Stronger Industrial Technology Partnerships
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '1.02rem', lineHeight: 1.65, margin: '0 0 1.75rem 0' }}>
            Are you an OEM, technology manufacturer or industrial solutions provider looking to expand your market reach? Connect with Archery Technocrats to explore opportunities for technology collaboration, product integration and business growth.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.85rem' }}>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                openDemoModal({ mode: 'partner', solution: 'OEM Partnership Enquiry', notes: 'Initiated from Partners CTA' });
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
              Become a Technology Partner
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                openDemoModal({ mode: 'enquiry', solution: 'Partner Contact', notes: 'Initiated from Partners CTA' });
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
              Contact Our Team
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default PartnersView;
