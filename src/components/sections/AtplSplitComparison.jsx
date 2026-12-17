import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

// =========================================================================
// 1. PRODUCT-WISE SOFTWARE COMPARISON DATA
// =========================================================================
export const SOFTWARE_COMPARISONS = {
  labeler: {
    id: 'labeler',
    name: 'Perfect Labeler',
    subtitle: 'AI cloud-native label design and high-speed printing across multi-branch plants.',
    rows: [
      { id: 0, atpl: 'AI Prompt Label Creation', problem: 'Manual Template Coding' },
      { id: 1, atpl: 'Excel & PDF Direct Import', problem: 'Complex Database Scripts' },
      { id: 2, atpl: 'Cloud Multi-Branch Sync', problem: 'Local Desktop Installs' },
      { id: 3, atpl: 'Zero Extra Printer Fees', problem: 'Per-Printer Seat Licensing' },
      { id: 4, atpl: 'No Technical Training Needed', problem: 'Steep Designer Learning Curve' },
      { id: 5, atpl: 'Built-In Barcode & RFID', problem: 'Paid Encoding Plugins' },
      { id: 6, atpl: 'Instant Browser Deployment', problem: 'Heavy Workstation Setup' },
      { id: 7, atpl: 'Direct ATPL Support Desk', problem: 'Slow Ticket Escalations' }
    ]
  },
  mdm: {
    id: 'mdm',
    name: 'Perfect MDM',
    subtitle: 'Centralized fleet lockdown, battery health telemetry, and remote control for shopfloor devices.',
    rows: [
      { id: 0, atpl: 'Multi-Location Cloud Console', problem: 'Scattered Device Spreadsheets' },
      { id: 1, atpl: 'Tamper-Proof Kiosk Lockdown', problem: 'Unrestricted Apps & Gaming' },
      { id: 2, atpl: 'Real-Time Battery Analytics', problem: 'Mid-Shift Dead Battery Halts' },
      { id: 3, atpl: 'Live Online & GPS Tracking', problem: 'Manual Floor Device Hunts' },
      { id: 4, atpl: 'Zero-Touch Remote Enroll', problem: 'One-by-One USB Cable Setup' },
      { id: 5, atpl: 'Group Policy Push in Seconds', problem: 'Slow Plant-by-Plant Updates' },
      { id: 6, atpl: 'Built for Industrial Handhelds', problem: 'Consumer-Only Phone Tools' },
      { id: 7, atpl: 'Dedicated ATPL Engineering', problem: 'Generic Helpdesk Scripts' }
    ]
  },
  wms: {
    id: 'wms',
    name: 'WMS',
    subtitle: 'Perfect Store™ warehouse optimization with native SAP/Oracle integration and AI bin workflows.',
    rows: [
      { id: 0, atpl: '20–30% Less Manual Work', problem: 'Repetitive Manual Entries' },
      { id: 1, atpl: 'Native SAP & Oracle Sync', problem: 'Fragile CSV Batch Middleware' },
      { id: 2, atpl: 'AI Virtual Warehouse Slotting', problem: 'Blind Floor Putaway Guesswork' },
      { id: 3, atpl: 'Automated Exec Daily Reports', problem: 'End-of-Month Reconciliation' },
      { id: 4, atpl: 'Sub-Second FIFO/FEFO Checks', problem: 'Wrong-Bin Dispatch Errors' },
      { id: 5, atpl: 'Unified Barcode & RAIN RFID', problem: 'Extra Per-Scanner Licensing' },
      { id: 6, atpl: '100% In-House Software Stack', problem: 'Fragmented Third-Party Add-Ons' },
      { id: 7, atpl: 'Rapid On-Site Commissioning', problem: 'Months-Long ERP Customizing' }
    ]
  }
};

export const PRODUCT_TABS = [
  { id: 'labeler', label: 'Perfect Labeler' },
  { id: 'mdm', label: 'Perfect MDM' },
  { id: 'wms', label: 'WMS' }
];

// =========================================================================
// 2. ANIMATION TIMING CONFIGURATION
// =========================================================================
export const ANIM_CONFIG = {
  // Landing impact effects (duration in ms and upward spark count)
  impactDuration: 700,
  sparkCount: 7,
  // 3D Panel Tilt Angles (degrees)
  maxTiltX: 5,
  maxTiltY: 7,
  perspective: 1400
};

// =========================================================================
// 3. MAIN ATPL SPLIT COMPARISON COMPONENT
// =========================================================================
export const AtplSplitComparison = memo(() => {
  const containerRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const sparksOverlayRef = useRef(null);
  const canvasRef = useRef(null);

  const atplRefs = useRef([]);
  const probRefs = useRef([]);
  const animInstancesRef = useRef([]);
  const timersRef = useRef([]);
  const intervalsRef = useRef([]);

  const prefersReduced = useReducedMotion();
  const isInView = useInView(containerRef, { amount: 0.1 });

  const [activeProduct, setActiveProduct] = useState('labeler');
  const [hasStarted, setHasStarted] = useState(false);
  const [activeHoverRow, setActiveHoverRow] = useState(null);
  const [autoSweepRow, setAutoSweepRow] = useState(0);

  const activeComparison = SOFTWARE_COMPARISONS[activeProduct] || SOFTWARE_COMPARISONS.labeler;
  const activeRows = activeComparison.rows;

  // 3D tilt coordinates & cursor glow position
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  // Clean up all pending timers, intervals, and active WAAPI animations
  const cleanupAllAnimations = useCallback(() => {
    timersRef.current.forEach(t => clearTimeout(t));
    timersRef.current = [];
    intervalsRef.current.forEach(i => clearInterval(i));
    intervalsRef.current = [];
    animInstancesRef.current.forEach(a => {
      try { a.cancel(); } catch (e) {}
    });
    animInstancesRef.current = [];
  }, []);

  // Spawn landing impact ring and 7 upward glowing sparks
  const triggerImpact = useCallback((el, color) => {
    if (!el || !sparksOverlayRef.current) return;
    const rect = el.getBoundingClientRect();
    const parentRect = containerRef.current?.getBoundingClientRect() || rect;
    const x = rect.left + rect.width / 2 - parentRect.left;
    const y = rect.bottom - parentRect.top;

    // 1. Expanding Elliptical Ring
    const ring = document.createElement('div');
    ring.className = 'impact-ring';
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    ring.style.borderColor = color;
    ring.style.boxShadow = `0 0 16px ${color}`;
    sparksOverlayRef.current.appendChild(ring);
    setTimeout(() => ring.remove(), ANIM_CONFIG.impactDuration);

    // 2. Seven upward flying glowing sparks
    for (let s = 0; s < ANIM_CONFIG.sparkCount; s++) {
      const spark = document.createElement('div');
      spark.className = 'impact-spark';
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.backgroundColor = color;
      spark.style.boxShadow = `0 0 8px ${color}, 0 0 2px #ffffff`;
      sparksOverlayRef.current.appendChild(spark);

      // Upward fan angles (-150deg to -30deg)
      const angle = (-150 + Math.random() * 120) * (Math.PI / 180);
      const dist = 22 + Math.random() * 40;
      const targetX = Math.cos(angle) * dist;
      const targetY = Math.sin(angle) * dist;

      spark.animate([
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${targetX}px), calc(-50% + ${targetY}px)) scale(0)`, opacity: 0 }
      ], {
        duration: ANIM_CONFIG.impactDuration,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }).onfinish = () => spark.remove();
    }
  }, []);

  // Smooth staggered per-row cascade (zero vertical collisions or overlapping chips)
  const buildCascadeKeyframes = (isLeft) => {
    const startRotate = isLeft ? -3 : 3;
    return [
      { transform: `translate3d(0, -16px, 0) rotate(${startRotate}deg) scale(0.96)`, opacity: 0, offset: 0 },
      { transform: 'translate3d(0, 2px, 0) rotate(0deg) scale(1.01)', opacity: 1, offset: 0.72 },
      { transform: 'translate3d(0, 0px, 0) rotate(0deg) scale(1, 1)', opacity: 1, offset: 1 }
    ];
  };

  const launchCascadeAnimation = useCallback((rowsToAnimate = activeRows) => {
    cleanupAllAnimations();
    setHasStarted(true);
    setAutoSweepRow(0);

    if (prefersReduced) return;

    rowsToAnimate.forEach((row, i) => {
      const delayMs = i * 55;

      const timer = setTimeout(() => {
        const atplEl = atplRefs.current[row.id];
        const probEl = probRefs.current[row.id];

        if (atplEl) {
          const animLeft = atplEl.animate(buildCascadeKeyframes(true), {
            duration: 440,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'forwards'
          });
          animInstancesRef.current.push(animLeft);
        }

        if (probEl) {
          const animRight = probEl.animate(buildCascadeKeyframes(false), {
            duration: 440,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'forwards'
          });
          animInstancesRef.current.push(animRight);
        }

        if (i === 0 || i === rowsToAnimate.length - 1) {
          const sparkTimer = setTimeout(() => {
            triggerImpact(atplRefs.current[row.id], '#00f0ff');
            triggerImpact(probRefs.current[row.id], '#ef4444');
          }, 240);
          timersRef.current.push(sparkTimer);
        }
      }, delayMs);

      timersRef.current.push(timer);
    });
  }, [activeRows, cleanupAllAnimations, prefersReduced, triggerImpact]);

  // Trigger cascade smoothly when scrolled into view
  useEffect(() => {
    if (isInView && !hasStarted) {
      launchCascadeAnimation(activeRows);
    }
  }, [isInView, hasStarted, activeRows, launchCascadeAnimation]);

  // Continuous side-by-side paired row highlight sweep, paused on hover or offscreen
  useEffect(() => {
    if (prefersReduced || !isInView || activeHoverRow !== null) return undefined;
    const sweepInterval = setInterval(() => {
      setAutoSweepRow((prev) => (prev + 1) % activeRows.length);
    }, 1500);
    return () => clearInterval(sweepInterval);
  }, [prefersReduced, isInView, activeHoverRow, activeRows.length]);

  const handleSelectProduct = useCallback((productId) => {
    if (productId === activeProduct) return;
    setActiveProduct(productId);
    setActiveHoverRow(null);
    const nextRows = (SOFTWARE_COMPARISONS[productId] || SOFTWARE_COMPARISONS.labeler).rows;
    requestAnimationFrame(() => {
      launchCascadeAnimation(nextRows);
    });
  }, [activeProduct, launchCascadeAnimation]);

  // 3D Tilt calculation & cursor glow on mouse move
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = -((y - centerY) / centerY) * ANIM_CONFIG.maxTiltX;
    const rotY = ((x - centerX) / centerX) * ANIM_CONFIG.maxTiltY;

    setTilt({ x: rotX, y: rotY });
    setMousePos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setActiveHoverRow(null);
  };

  // Background Canvas: Rising Cyan and Red Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // 35 particles: cyan on left half, red on right half
    const particles = Array.from({ length: 35 }, () => {
      const isCyan = Math.random() < 0.5;
      return {
        x: isCyan ? Math.random() * (width * 0.48) : width * 0.52 + Math.random() * (width * 0.48),
        y: Math.random() * height,
        radius: 1 + Math.random() * 2,
        speed: 0.35 + Math.random() * 0.55,
        color: isCyan ? 'rgba(0, 240, 255,' : 'rgba(239, 68, 68,',
        alpha: 0.2 + Math.random() * 0.6,
        alphaSpeed: 0.01 * (Math.random() > 0.5 ? 1 : -1)
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        p.y -= p.speed;
        p.alpha += p.alphaSpeed;
        if (p.alpha <= 0.1 || p.alpha >= 0.75) p.alphaSpeed *= -1;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = p.color.includes('240') ? Math.random() * (width * 0.48) : width * 0.52 + Math.random() * (width * 0.48);
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.shadowColor = p.color.includes('240') ? '#00f0ff' : '#ef4444';
        ctx.shadowBlur = 8;
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReduced]);

  // Clean up all timers and animations on unmount
  useEffect(() => {
    return () => cleanupAllAnimations();
  }, [cleanupAllAnimations]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        '--mx': `${mousePos.x}%`,
        '--my': `${mousePos.y}%`,
        position: 'relative',
        width: '100%',
        maxWidth: '1240px',
        margin: '0 auto',
        padding: '1.15rem clamp(1rem, 2vw, 1.75rem)',
        backgroundColor: '#ffffff',
        backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
        borderRadius: '24px',
        border: '1.5px solid #e2e8f0',
        boxShadow: '0 20px 45px -15px rgba(0, 50, 100, 0.08)',
        perspective: `${ANIM_CONFIG.perspective}px`,
        overflow: 'hidden',
        userSelect: 'none'
      }}
    >
      {/* =====================================================================
          BACKGROUND CANVAS (Rising Cyan and Red Particles)
         ===================================================================== */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
          opacity: 0.85
        }}
      />

      {/* Moving Architectural Background Grid */}
      <div className="animated-moving-grid" />

      {/* Sparks & Impact Overlay Container */}
      <div
        ref={sparksOverlayRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 45,
          overflow: 'visible'
        }}
      />

      {/* =====================================================================
          EMBEDDED STYLES (Performance Composited: Transform & Opacity)
         ===================================================================== */}
      <style>{`
        /* 1. Moving Background Grid */
        @keyframes movingGrid {
          from { background-position: 0 0; }
          to { background-position: 32px 32px; }
        }
        .animated-moving-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(0, 240, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.05) 1px, transparent 1px);
          background-size: 32px 32px;
          animation: none;
          pointer-events: none;
          z-index: 1;
        }

        /* 2. Heading Blur-to-Sharp Shimmer Gradient */
        @keyframes titleBlurIn {
          0% {
            opacity: 0;
            filter: blur(14px);
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            filter: blur(0px);
            transform: translateY(0);
          }
        }
        .title-blur-rise {
          animation: titleBlurIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes shimmerCyan {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .shimmer-text {
          background: linear-gradient(90deg, #0071ba 0%, #29A6E8 50%, #0071ba 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* 3. Panel Conic-Gradient Border Light Sweep (CSS @property --a) */
        @property --a {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes rotateConicSweep {
          from { --a: 0deg; }
          to { --a: 360deg; }
        }
        .conic-border-left {
          background: #f8fafc;
          border: 1.5px solid rgba(0, 113, 186, 0.35);
        }
        .conic-border-right {
          background: #fff5f5;
          border: 1.5px solid rgba(232, 88, 116, 0.35);
        }

        /* 4. Impact Ring & Sparks on Landing */
        @keyframes impactRingExpand {
          0% {
            transform: translate(-50%, -50%) scale(0.2, 0.1);
            opacity: 1;
            border-width: 2.5px;
          }
          100% {
            transform: translate(-50%, -50%) scale(2.8, 0.7);
            opacity: 0;
            border-width: 0.5px;
          }
        }
        .impact-ring {
          position: absolute;
          width: 70px;
          height: 24px;
          border-radius: 50%;
          border-style: solid;
          pointer-events: none;
          z-index: 50;
          animation: impactRingExpand 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .impact-spark {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          pointer-events: none;
          z-index: 51;
        }

        /* 5. Sweeping Light Shine across each chip every ~5s */
        @keyframes chipLightSweep {
          0%, 25% { transform: translateX(-160%) skewX(-20deg); }
          55%, 100% { transform: translateX(260%) skewX(-20deg); }
        }
        .chip-shine-streak {
          display: none;
        }

        /* 6. RGB Glitch Flicker on Red Chips */
        @keyframes redRgbGlitch {
          0%, 94%, 100% {
            filter: drop-shadow(0 0 0 transparent);
            transform: scale(1) translate(0, 0);
          }
          95% {
            filter: drop-shadow(-2px 0 0 #00f0ff) drop-shadow(2px 0 0 #ef4444);
            transform: scale(1) translate(1px, -1px);
          }
          97% {
            filter: drop-shadow(2px 0 0 #00f0ff) drop-shadow(-2px 0 0 #ef4444);
            transform: scale(1) translate(-1px, 1px);
          }
          99% {
            filter: drop-shadow(0 0 0 transparent);
            transform: scale(1) translate(0, 0);
          }
        }
        .red-chip-glitch {
          animation: none;
        }

        /* 7. Center VS Badge Counter-Rotating Rings */
        @keyframes spinClockwise {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinCounterClockwise {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes vsPulseGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(0, 240, 255, 0.45); }
          50% { box-shadow: 0 0 35px rgba(0, 240, 255, 0.85); }
        }
        .vs-ring-dashed-cyan {
          animation: none;
        }
        .vs-ring-thin-red {
          animation: none;
        }
        .vs-badge-core {
          animation: none;
        }

        /* 8. Self-Drawing SVG Stroke */
        @keyframes drawCheckSvg {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        .draw-check-path {
          stroke-dasharray: 24;
          animation: drawCheckSvg 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* 9. Responsive Grid Structure */
        .split-comp-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          position: relative;
          z-index: 10;
        }
        .split-comp-mobile {
          display: none;
        }
        @media (max-width: 760px) {
          .split-comp-layout {
            display: none !important;
          }
          .split-comp-mobile {
            display: block !important;
            position: relative;
            z-index: 10;
          }
        }

        /* 10. Accessibility: prefers-reduced-motion turns off ONLY infinite decorative loops */
        @media (prefers-reduced-motion: reduce) {
          .chip-shine-streak,
          .red-chip-glitch,
          .vs-ring-dashed-cyan,
          .vs-ring-thin-red,
          .animated-moving-grid {
            animation: none !important;
          }
        }
      `}</style>

      {/* =====================================================================
          TOP HEADER: Title, Subtext & 3-Product Selector Tabs
         ===================================================================== */}
      <div style={{ position: 'relative', zIndex: 10, marginBottom: '1rem' }}>
        <h2
          className="title-blur-rise"
          style={{
            fontSize: 'clamp(1.65rem, 2.8vw, 2.3rem)',
            fontWeight: 900,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            color: '#0f172a',
            margin: '0 0 0.3rem 0'
          }}
        >
          Why choose <span className="shimmer-text">ATPL software solutions</span>
        </h2>

        <p
          style={{
            fontSize: 'clamp(0.88rem, 1.05vw, 0.96rem)',
            lineHeight: 1.45,
            color: '#475569',
            margin: '0 0 0.75rem 0',
            maxWidth: '820px'
          }}
        >
          {activeComparison.subtitle}
        </p>

        {/* Product Selector Tabs: Perfect Labeler | Perfect MDM | WMS */}
        <div
          role="tablist"
          aria-label="ATPL software solutions comparison selector"
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            gap: '0.4rem',
            padding: '0.28rem',
            backgroundColor: '#eff6ff',
            border: '1px solid #bfdbfe',
            borderRadius: '12px'
          }}
        >
          {PRODUCT_TABS.map((tab) => {
            const isSelected = activeProduct === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectProduct(tab.id)}
                style={{
                  padding: '0.42rem 1rem',
                  borderRadius: '9px',
                  border: 'none',
                  backgroundColor: isSelected ? '#0071ba' : 'transparent',
                  color: isSelected ? '#ffffff' : '#1e3a5f',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 4px 12px rgba(0, 113, 186, 0.24)' : 'none',
                  transition: 'background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          3D TILTING SPLIT PANELS (Interactive Tilt with Cursor Glow)
         ===================================================================== */}
      <div
        className="split-comp-layout"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: tilt.x === 0 ? 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 0.1s ease-out',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Soft Radial Cursor Glow following --mx and --my */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: 'radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(0, 240, 255, 0.08), transparent 70%)',
            zIndex: 2,
            transition: 'background 0.1s ease-out'
          }}
        />

        {/* =====================================================================
            LEFT PANEL: "● The ATPL way" (Cyan Conic Glow, Endless Falling Chips)
           ===================================================================== */}
        <div
          ref={leftPanelRef}
          className="conic-border-left"
          style={{
            borderRadius: '18px',
            padding: '0.85rem 1rem 0.95rem 1rem',
            position: 'relative',
            overflow: 'hidden', // REQUIRED: Clips chips falling in from top and lifting out
            boxShadow: '0 15px 40px rgba(0, 113, 186, 0.08)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            transformOrigin: '50% 100%'
          }}
        >
          {/* Left Panel Heading Badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.65rem', position: 'relative', zIndex: 10 }}>
            <div
              style={{
                backgroundColor: '#eff6ff',
                border: '1.5px solid #0071ba',
                borderRadius: '999px',
                padding: '0.28rem 1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.8rem',
                fontWeight: 800,
                color: '#0071ba',
                boxShadow: '0 2px 8px rgba(0, 113, 186, 0.12)'
              }}
            >
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#0071ba', boxShadow: '0 0 8px rgba(10, 113, 186, 0.6)' }} />
              <span>{activeComparison.name}</span>
            </div>
          </div>

          {/* Product-wise Comparison Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.24rem', position: 'relative', zIndex: 10 }}>
            {activeRows.map((row, idx) => {
              const isHovered = activeHoverRow === row.id || (!prefersReduced && activeHoverRow === null && autoSweepRow === row.id);

              return (
                <div
                  key={row.id}
                  className="split-chip-row"
                  style={{
                    minHeight: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    zIndex: isHovered ? 25 : 5
                  }}
                  onMouseEnter={() => setActiveHoverRow(row.id)}
                  onMouseLeave={() => setActiveHoverRow(null)}
                >
                  {/* Clean Paired ATPL Chip */}
                  <div
                    ref={(el) => { atplRefs.current[row.id] = el; }}
                    className="chip-item"
                    style={{
                      width: 'min(100%, 330px)',
                      transformOrigin: '50% 50%',
                      backgroundColor: isHovered ? '#0071ba' : '#ffffff',
                      color: isHovered ? '#ffffff' : '#0f172a',
                      border: isHovered ? '1.5px solid #005a96' : '1.5px solid #cbd5e1',
                      borderRadius: '9999px',
                      padding: '0.3rem 0.95rem 0.3rem 0.48rem',
                      fontSize: '0.81rem',
                      fontWeight: 800,
                      letterSpacing: '-0.01em',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      boxShadow: isHovered
                        ? '0 8px 22px rgba(0, 113, 186, 0.3)'
                        : '0 2px 8px rgba(0, 0, 0, 0.04)',
                      transition: 'background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease'
                    }}
                  >
                    {/* Sweeping Light Shine */}
                    <div className="chip-shine-streak" style={{ animationDelay: `${idx * 0.5}s` }} />

                    {/* Round Badge with Self-Drawing SVG ✓ Icon */}
                    <div
                      style={{
                        width: '21px',
                        height: '21px',
                        borderRadius: '50%',
                        backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.2)' : '#eff6ff',
                        border: `1.2px solid ${isHovered ? '#ffffff' : '#0071ba'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={isHovered ? "#ffffff" : "#0071ba"} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path className="draw-check-path" d="M4 12l5 5L20 6" />
                      </svg>
                    </div>

                    <span>{row.atpl}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =====================================================================
            RIGHT PANEL: "● Without ATPL" (Red Conic Glow, Endless Falling Chips)
           ===================================================================== */}
        <div
          ref={rightPanelRef}
          className="conic-border-right"
          style={{
            borderRadius: '18px',
            padding: '0.85rem 1rem 0.95rem 1rem',
            position: 'relative',
            overflow: 'hidden', // REQUIRED: Clips chips falling in from top and lifting out
            boxShadow: '0 15px 40px rgba(225, 29, 72, 0.08)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            transformOrigin: '50% 100%'
          }}
        >
          {/* Right Panel Heading Badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.65rem', position: 'relative', zIndex: 10 }}>
            <div
              style={{
                backgroundColor: '#fff1f2',
                border: '1.5px solid #e11d48',
                borderRadius: '999px',
                padding: '0.28rem 1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.8rem',
                fontWeight: 800,
                color: '#e11d48',
                boxShadow: '0 2px 8px rgba(225, 29, 72, 0.12)'
              }}
            >
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#e11d48', boxShadow: '0 0 8px rgba(225, 29, 72, 0.6)' }} />
              <span>Other solutions</span>
            </div>
          </div>

          {/* Product-wise Comparison Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.24rem', position: 'relative', zIndex: 10 }}>
            {activeRows.map((row, idx) => {
              const isHovered = activeHoverRow === row.id || (!prefersReduced && activeHoverRow === null && autoSweepRow === row.id);

              return (
                <div
                  key={row.id}
                  className="split-chip-row"
                  style={{
                    minHeight: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    zIndex: isHovered ? 25 : 5
                  }}
                  onMouseEnter={() => setActiveHoverRow(row.id)}
                  onMouseLeave={() => setActiveHoverRow(null)}
                >
                  {/* Clean Paired Problem Chip */}
                  <div
                    ref={(el) => { probRefs.current[row.id] = el; }}
                    className="chip-item"
                    style={{
                      width: 'min(100%, 330px)',
                      transformOrigin: '50% 50%',
                      backgroundColor: isHovered ? '#e11d48' : '#ffffff',
                      color: isHovered ? '#ffffff' : '#991b1b',
                      border: isHovered ? '1.5px solid #be123c' : '1.5px solid #fecdd3',
                      borderRadius: '9999px',
                      padding: '0.3rem 0.95rem 0.3rem 0.48rem',
                      fontSize: '0.81rem',
                      fontWeight: 700,
                      letterSpacing: '-0.01em',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      boxShadow: isHovered
                        ? '0 8px 22px rgba(225, 29, 72, 0.28)'
                        : '0 2px 8px rgba(0, 0, 0, 0.04)',
                      transition: 'background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease'
                    }}
                  >
                    {/* Sweeping Light Shine */}
                    <div className="chip-shine-streak" style={{ animationDelay: `${idx * 0.5 + 0.25}s` }} />

                    {/* Round Badge with Self-Drawing SVG ✕ Icon */}
                    <div
                      style={{
                        width: '21px',
                        height: '21px',
                        borderRadius: '50%',
                        backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.2)' : '#fff1f2',
                        border: `1.2px solid ${isHovered ? '#ffffff' : '#e11d48'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={isHovered ? "#ffffff" : "#e11d48"} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="5" x2="19" y2="19" />
                        <line x1="19" y1="5" x2="5" y2="19" />
                      </svg>
                    </div>

                    <span>{row.problem}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =====================================================================
            CENTER "VS" BADGE (Dual Counter-Rotating Rings & Pulsing Glow)
           ===================================================================== */}
        <div
          className="vs-badge-container"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 35,
            pointerEvents: 'none'
          }}
        >
          {/* Dual Counter-Rotating Rings */}
          <div
            className="vs-ring-dashed-cyan"
            style={{
              position: 'absolute',
              inset: '-10px',
              borderRadius: '50%',
              border: '1.5px dashed #29A6E8',
              pointerEvents: 'none'
            }}
          />
          <div
            className="vs-ring-thin-red"
            style={{
              position: 'absolute',
              inset: '-6px',
              borderRadius: '50%',
              border: '1px solid #E85874',
              pointerEvents: 'none'
            }}
          />

          {/* Core VS Circle with Pulsing Glow */}
          <div
            className="vs-badge-core"
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              border: '2px solid #0071ba',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0071ba',
              fontSize: '13px',
              fontWeight: 900,
              letterSpacing: '0.06em',
              boxShadow: '0 0 20px rgba(0, 113, 186, 0.25), 0 4px 12px rgba(0, 0, 0, 0.08)'
            }}
          >
            VS
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE SIDE-BY-SIDE COMPARISON (<= 760px)
          Shows both ATPL & Other solutions together without extra scrolling
         ===================================================================== */}
      <div className="split-comp-mobile">
        <div
          style={{
            borderRadius: '16px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            overflow: 'hidden',
            boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)'
          }}
        >
          {/* Sticky-style Dual Column Header */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              gap: '6px',
              padding: '0.6rem 0.55rem',
              background: 'linear-gradient(90deg, rgba(239,246,255,0.95) 0%, rgba(255,255,255,0.98) 50%, rgba(255,241,242,0.95) 100%)',
              borderBottom: '1px solid #e2e8f0'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', fontSize: '0.73rem', fontWeight: 800, color: '#0071ba' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#0071ba', flexShrink: 0 }} />
              <span>{activeComparison.name}</span>
            </div>

            <span
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                border: '1.5px solid #0071ba',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.62rem',
                fontWeight: 900,
                color: '#0071ba',
                boxShadow: '0 2px 6px rgba(0, 113, 186, 0.16)'
              }}
            >
              VS
            </span>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', fontSize: '0.73rem', fontWeight: 800, color: '#e11d48' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#e11d48', flexShrink: 0 }} />
              <span>Other solutions</span>
            </div>
          </div>

          {/* 1-to-1 Paired Comparison Rows */}
          <div>
            {activeRows.map((row, idx) => {
              const isActive = activeHoverRow === row.id || (!prefersReduced && activeHoverRow === null && autoSweepRow === row.id);
              return (
                <div
                  key={row.id}
                  onClick={() => setActiveHoverRow(activeHoverRow === row.id ? null : row.id)}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    borderBottom: idx < activeRows.length - 1 ? '1px solid #e2e8f0' : 'none',
                    cursor: 'pointer'
                  }}
                >
                  {/* Left: ATPL Advantage */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0.52rem 0.5rem',
                      backgroundColor: isActive ? '#0071ba' : 'rgba(239, 246, 255, 0.45)',
                      color: isActive ? '#ffffff' : '#0f172a',
                      borderRight: '1px solid #e2e8f0',
                      fontSize: '0.71rem',
                      fontWeight: 700,
                      lineHeight: 1.25,
                      transition: 'background-color 0.2s ease, color 0.2s ease'
                    }}
                  >
                    <span
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        backgroundColor: isActive ? 'rgba(255,255,255,0.22)' : '#e0f2fe',
                        border: `1px solid ${isActive ? '#ffffff' : '#0071ba'}`,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={isActive ? '#ffffff' : '#0071ba'} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 12l5 5L20 6" />
                      </svg>
                    </span>
                    <span>{row.atpl}</span>
                  </div>

                  {/* Right: Other Solutions */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0.52rem 0.5rem',
                      backgroundColor: isActive ? '#e11d48' : 'rgba(255, 241, 242, 0.42)',
                      color: isActive ? '#ffffff' : '#475569',
                      fontSize: '0.71rem',
                      fontWeight: 600,
                      lineHeight: 1.25,
                      transition: 'background-color 0.2s ease, color 0.2s ease'
                    }}
                  >
                    <span
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        backgroundColor: isActive ? 'rgba(255,255,255,0.22)' : '#ffe4e6',
                        border: `1px solid ${isActive ? '#ffffff' : '#e11d48'}`,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke={isActive ? '#ffffff' : '#e11d48'} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="5" x2="19" y2="19" />
                        <line x1="19" y1="5" x2="5" y2="19" />
                      </svg>
                    </span>
                    <span>{row.problem}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});

export default AtplSplitComparison;
