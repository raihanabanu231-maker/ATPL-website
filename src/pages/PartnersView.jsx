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
    id: "honeywell",
    n: "Honeywell",
    full: "Honeywell Scanning & Mobility",
    col: "#ED1C24",
    ac: "#ef4444",
    img: "/logos/honeywell.png",
    s: "Gold Partner (2021 Go-Getter Award)",
    r: "Distributor & Solution Partner",
    d: "Industrial 2D DPM Barcode Imagers, Fixed Scanners, Rugged Vehicle Mounts, and Voice Picking Headsets.",
    p: ["Xenon XP 1950g/1952g Scanners", "Granit XP Rugged Imagers", "CT60 & CK65 Mobile Computers", "SRX3 Voice Headsets", "PM45C Industrial Printers"],
    c: ["Scanning", "Mobility", "Printing", "Voice"]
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
  const [modalPartner, setModalPartner] = useState(null);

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

  useEffect(() => {
    if (!modalPartner) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalPartner(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalPartner]);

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
            display: none !important;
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
            <span>CERTIFIED INDUSTRIAL ALLIANCES &amp; OEM NETWORK</span>
          </div>

          {/* Dynamic Headline */}
          <h1 style={{
            fontSize: 'clamp(2.3rem, 4.8vw, 4rem)',
            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            color: '#0f172a',
            margin: '0 0 1.25rem 0'
          }}>
            Technology Partners for Industrial<br />
            <span style={{
              color: '#0071ba',
              display: 'inline-block',
              minWidth: '220px'
            }}>
              {cyclingWords[cyclingIdx]}
            </span>
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 1.25vw, 1.15rem)',
            color: '#475569',
            lineHeight: 1.65,
            maxWidth: '740px',
            margin: '0 auto 2.5rem auto'
          }}>
            ATPL bridges premier global hardware OEMs and frontline shopfloor execution. Certified integration, native SAP &amp; Oracle connectivity, and guaranteed local SLA support across India.
          </p>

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
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Certified Global Partners</div>
            </div>
            <div style={{ backgroundColor: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '1.25rem', boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)' }}>
              <div style={{ fontSize: 'clamp(2rem, 3.2vw, 2.6rem)', fontWeight: 900, color: '#0071ba', lineHeight: 1, marginBottom: '6px' }}>15+</div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Key Industry Sectors</div>
            </div>
            <div style={{ backgroundColor: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '1.25rem', boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)' }}>
              <div style={{ fontSize: 'clamp(2rem, 3.2vw, 2.6rem)', fontWeight: 900, color: '#0071ba', lineHeight: 1, marginBottom: '6px' }}>64+</div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Supported Product Lines</div>
            </div>
          </div>
        </div>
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
                setModalPartner(p);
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
                      setModalPartner(partner);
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
            ✦ Auto-spinning 3D Ring • Drag horizontally to spin • Hover to slow • Click any logo to view specs
          </p>
        </div>
      </section>

      {/* =====================================================================
          4B. CRAWLABLE PARTNER DIRECTORY GRID (ALL 17 OEM & TECH ALLIANCES)
         ===================================================================== */}
      <section
        id="partners-directory"
        aria-label="ATPL Certified Technology Partners Directory"
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1rem, 3vw, 2.5rem)'
        }}
      >
        <div style={{ marginBottom: '2rem', maxWidth: '780px' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.65rem, 3vw, 2.25rem)',
            fontWeight: 900,
            color: '#0f172a',
            margin: '0 0 0.5rem'
          }}>
            Certified OEM &amp; Technology Alliances
          </h2>
          <p style={{ margin: 0, color: '#475569', fontSize: '0.98rem', lineHeight: 1.6 }}>
            Every partner hardware and software line supplied, integrated, and supported on-site by Archery Technocrats across India.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '1.25rem'
        }}>
          {PARTNERS_DATA.map((partner) => (
            <article
              key={partner.id}
              id={`partner-${partner.id}`}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderTop: `4px solid ${partner.ac || partner.col || '#0071ba'}`,
                borderRadius: '16px',
                padding: '1.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.7rem',
                boxShadow: '0 6px 20px rgba(15, 23, 42, 0.04)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                <span style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: '#0071ba',
                  backgroundColor: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  padding: '0.25rem 0.6rem',
                  borderRadius: '999px'
                }}>
                  {partner.s}
                </span>
                <span style={{ fontSize: '0.74rem', fontWeight: 600, color: '#64748b' }}>
                  {partner.r}
                </span>
              </div>

              <h3 style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: '1.16rem',
                fontWeight: 800,
                color: '#0f172a',
                lineHeight: 1.3
              }}>
                {partner.full}
              </h3>

              <p style={{ margin: 0, fontSize: '0.86rem', color: '#475569', lineHeight: 1.6 }}>
                {partner.d}
              </p>

              {partner.p?.length > 0 && (
                <ul style={{
                  margin: '0.1rem 0 0',
                  paddingLeft: '1.1rem',
                  fontSize: '0.81rem',
                  color: '#334155',
                  lineHeight: 1.5,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.25rem'
                }}>
                  {partner.p.slice(0, 4).map((prod, i) => (
                    <li key={i}>{prod}</li>
                  ))}
                </ul>
              )}

              <div style={{
                marginTop: 'auto',
                paddingTop: '0.85rem',
                borderTop: '1px solid #f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.6rem',
                flexWrap: 'wrap'
              }}>
                <a
                  href="/hardware"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentView('hardware');
                  }}
                  style={{
                    color: '#0071ba',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <span>View Hardware Solutions</span>
                  <ArrowRight size={13} />
                </a>

                <button
                  type="button"
                  onClick={() => openDemoModal({
                    mode: 'hardware',
                    product: partner.n,
                    solution: `${partner.full} Integration`,
                    notes: `Enquiry for ${partner.full} (${partner.s})`
                  })}
                  style={{
                    backgroundColor: '#f8fafc',
                    color: '#0f172a',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Enquiry Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          5. PARTNER DETAILS POPUP MODAL (Opened on Logo Click)
         ===================================================================== */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {modalPartner && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${modalPartner.full} details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalPartner(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99999,
              backgroundColor: 'rgba(15, 23, 42, 0.72)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(0.75rem, 3vw, 1.5rem)',
              overflowY: 'auto'
            }}
          >
            <motion.div
              key={modalPartner.id}
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '860px',
                maxHeight: '88vh',
                overflowY: 'auto',
                background: '#ffffff',
                border: '1.5px solid #e2e8f0',
                borderRadius: '20px',
                padding: 'clamp(1.25rem, 3vw, 2.25rem)',
                boxShadow: '0 25px 60px rgba(15, 23, 42, 0.28)',
                position: 'relative'
              }}
            >
              <button
                type="button"
                aria-label="Close partner details"
                onClick={() => setModalPartner(null)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#f8fafc',
                  color: '#0f172a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>

              {/* Header Row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem', paddingRight: '2.5rem', flexWrap: 'wrap' }}>
                <div style={{
                  width: '150px',
                  height: '72px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '10px 16px',
                  flexShrink: 0
                }}>
                  <img
                    src={modalPartner.img}
                    alt={modalPartner.full}
                    style={{ height: '42px', width: 'auto', maxWidth: '100%', objectFit: 'contain', display: 'block' }}
                  />
                </div>

                <div style={{ flex: 1, minWidth: '220px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                    {modalPartner.s && (
                      <span style={{
                        padding: '3px 10px',
                        fontSize: '11px',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        borderRadius: '999px',
                        backgroundColor: '#fff1f2',
                        border: '1px solid #fecdd3',
                        color: '#be123c'
                      }}>
                        {modalPartner.s}
                      </span>
                    )}
                    {modalPartner.r && (
                      <span style={{
                        padding: '3px 10px',
                        fontSize: '11px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        borderRadius: '999px',
                        backgroundColor: '#eff6ff',
                        border: '1px solid #bfdbfe',
                        color: '#0071ba'
                      }}>
                        {modalPartner.r}
                      </span>
                    )}
                  </div>

                  <h2 style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.85rem)', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    {modalPartner.full}
                  </h2>
                </div>
              </div>

              {/* Description */}
              <p style={{ fontSize: '0.98rem', color: '#475569', lineHeight: 1.65, marginBottom: '1.35rem' }}>
                {modalPartner.d}
              </p>

              {/* Verified Products Grid */}
              <div style={{
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '1.1rem 1.25rem',
                marginBottom: '1.35rem'
              }}>
                <div style={{ fontSize: '11.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0071ba', marginBottom: '0.75rem' }}>
                  Hardware &amp; Partner Equipment Lineup
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))', gap: '8px' }}>
                  {modalPartner.p.map((prod, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 12px',
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#0f172a'
                      }}
                    >
                      <Sparkles size={13} color="#0071ba" style={{ flexShrink: 0 }} />
                      <span>{prod}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Action Bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  {modalPartner.c.map(cat => (
                    <span
                      key={cat}
                      style={{
                        fontSize: '11px',
                        padding: '3px 9px',
                        backgroundColor: '#f1f5f9',
                        border: '1px solid #e2e8f0',
                        borderRadius: '999px',
                        color: '#475569',
                        fontWeight: 600
                      }}
                    >
                      {cat}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const partnerName = modalPartner.full;
                    setModalPartner(null);
                    openDemoModal({
                      mode: 'enquiry',
                      solution: `${partnerName} Integration`,
                      notes: `Request certified technical architecture walkthrough and equipment distribution details for ${partnerName}.`
                    });
                  }}
                  style={{
                    backgroundColor: '#0071ba',
                    color: '#ffffff',
                    border: 'none',
                    padding: '11px 24px',
                    borderRadius: '999px',
                    fontSize: '13.5px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 18px rgba(0, 113, 186, 0.45)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#299fe0';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#0071ba';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <span>Enquiry Now</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

    </div>
  );
};

export default PartnersView;
