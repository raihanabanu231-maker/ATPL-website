import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check,
  Award,
  MapPin,
  Building2,
  Phone,
  Printer,
  ScanBarcode,
  Smartphone,
  Radio,
  Eye,
  Layers,
  Tag,
  Wrench,
  ExternalLink,
  ZoomIn,
  X
} from 'lucide-react';
import { ATPL_STATS } from '../config/stats';

gsap.registerPlugin(ScrollTrigger);

/* ATPL Official Logo Color Palette (extracted directly from atpl-official-logo.png) */
const ATPL_THEME = {
  skyLight: '#3EA6E9',
  sky: '#29A6E8',
  cyan: '#1CA8E3',
  blue: '#0071BA',
  teal: '#0E87A9',
  charcoal: '#0D2238',
  slate: '#2F4149',
  coral: '#E8415F'
};

const HUB_ITEMS = [
  { num: 1, label: 'Barcode Printers', color: '#0E87A9', icon: Printer },
  { num: 2, label: 'Barcode Scanners', color: '#0071BA', icon: ScanBarcode },
  { num: 3, label: 'Mobile Computers', color: '#1CA8E3', icon: Smartphone },
  { num: 4, label: 'RFID Portals', color: '#132B40', icon: Radio },
  { num: 5, label: 'Machine Vision', color: '#E8415F', icon: Eye },
  { num: 6, label: 'WMS & Software', color: '#0071BA', icon: Layers },
  { num: 7, label: 'Labels & Ribbons', color: '#0E87A9', icon: Tag },
  { num: 8, label: 'AMC & Support', color: '#29A6E8', icon: Wrench }
];

const VISION_BULLETS = [
  'Leading smart industrial automation solutions',
  'Empowering manufacturers with practical technology',
  'Reliable shopfloor hardware and software systems',
  'Scalable solutions tailored to factory workflows',
  'Innovation driven by real throughput requirements',
  'Quality-focused engineering and field service delivery',
  'Direct integration with SAP, Oracle, and plant PLCs',
  'Long-term enterprise operational reliability'
];

const MISSION_BULLETS = [
  'Discover and engineer cost-effective AIDC & IoT solutions',
  'Partner globally with Honeywell, Zebra, TSC, and CSL',
  'Improve plant productivity, traceability, and security',
  'Deliver fast deployment with minimal floor disruption',
  'Build enduring long-term client relationships'
];

const ATPL_OFFICES = [
  {
    title: 'Registered Office (Kovilambakkam, Chennai)',
    badge: 'Headquarters & Corporate Desk',
    address: 'Flat AF-3, A-Block, Sripathy Towers, Plot No 1-4, Syndicate Bank Colony, Pallavaram-Thoraipakkam Radial Road, Kovilambakkam, Chennai – 600117',
    phone: '044 3553 7618',
    mapUrl: 'https://maps.google.com/?q=Sripathy+Towers+Kovilambakkam+Chennai+600117',
    icon: MapPin
  },
  {
    title: 'Hosur Branch',
    badge: 'Automotive & Industrial Field Hub',
    address: 'Plot No-51, 2/749-6 MM Nagar, Mookandapalli, Hosur, Tamil Nadu – 635126',
    phone: '+91 63808 59963',
    mapUrl: 'https://maps.google.com/?q=Mookandapalli+Hosur+Tamil+Nadu+635126',
    icon: Building2
  },
  {
    title: 'Madurai Branch',
    badge: 'R&D & Software Engineering Hub',
    address: 'TCE-TBI, Thiagarajar College of Engineering, Thiruparankundram, Madurai, Tamil Nadu – 625015',
    phone: '+91 63808 59963',
    mapUrl: 'https://maps.google.com/?q=Thiagarajar+College+of+Engineering+Madurai+625015',
    icon: Building2
  }
];

const ATPL_CERTIFICATES = [
  {
    year: '2026',
    partner: 'Honeywell',
    title: 'Honeywell Gold Partner (India)',
    note: 'Certified Partner ID 1348169 — Productivity Solutions & Services',
    image: '/assets/images/certificates/honeywell-gold-2026.png'
  },
  {
    year: '2025',
    partner: 'Zebra PartnerConnect',
    title: 'Zebra Certificate of Authorization',
    note: 'Registered Reseller & Registered Alliance Partner',
    image: '/assets/images/certificates/zebra-partner-2025.png'
  },
  {
    year: '2024',
    partner: 'Posiflex',
    title: 'Posiflex Certified Channel Partner',
    note: 'Authorized AVAR Partner — POS Terminals & Peripherals (Chennai)',
    image: '/assets/images/certificates/posiflex-partner-2024.png'
  },
  {
    year: '2021–2023',
    partner: 'Forbes & Company Ltd',
    title: 'Certificate of Association (Bradma & Telesis)',
    note: 'Authorised Dealer — Bradma, Macsa ID Laser & Telesis Dot Pin Systems',
    image: '/assets/images/certificates/forbes-bradma-certificate.jpg'
  },
  {
    year: '2023',
    partner: 'Honeywell',
    title: 'Honeywell Platinum Performance Partner',
    note: 'Certified Platinum Partner ID 1348169 in India',
    image: '/assets/images/certificates/honeywell-platinum-2023.png'
  },
  {
    year: '2021',
    partner: 'Honeywell',
    title: 'Honeywell Platinum Performance Partner',
    note: 'Recognized Enterprise AIDC Performance Partner in India',
    image: '/assets/images/certificates/honeywell-platinum-2021.png'
  },
  {
    year: '2021',
    partner: 'Nilfisk',
    title: 'Nilfisk Dealership Certificate',
    note: 'Authorized Dealer — Nilfisk & Viper Manufacturing Segment',
    image: '/assets/images/certificates/nilfisk-dealer-2021.png'
  }
];

const WELCOME_PARAGRAPHS = [
  'Archery Technocrats Private Limited (ATPL) is an industrial automation company from South India, founded by professionals with more than 35+ years of combined experience across the AIDC and enterprise IT industry.',
  'We deliver practical, cost-effective systems across Warehouse Management (WMS), WIP automation, Supply Chain Traceability, RTLS, Machine Vision, Enterprise Printing, and fixed RAIN RFID portals—engineered directly around your shopfloor throughput requirements.',
  'As a vertically integrated technology partner to Honeywell, Zebra, TSC Printronix, and CSL, ATPL pairs certified industrial hardware with our in-house Perfect software suite to deliver reliable end-to-end plant solutions.'
];

export const AboutView = () => {
  const rootRef = useRef(null);
  const hubStageRef = useRef(null);
  const cursorRingRef = useRef(null);
  const cursorDotRef = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeValueCard, setActiveValueCard] = useState('story');

  const handleValueTabClick = (key) => {
    setActiveValueCard(key);
    const el = document.getElementById(`atpl-value-${key}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  // Reference-matching GSAP ScrollTrigger choreography:
  // 1) Clip-path curtain wipes (.atpl-clip-reveal) matching .img_animation_size
  // 2) Directional fades (.atpl-fade-*) matching .fade_top/bottom/left/right
  // 3) Scroll-scrubbed card zoom (.atpl-scroll-scale) matching .scroll_scale
  // 4) Staggered hub nodes + scrubbed hub ring rotation + hero SVG parallax + staggered checklist bullets
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Horizontal clip-path text curtain wipe (.atpl-clip-reveal)
      gsap.utils.toArray('.atpl-clip-reveal').forEach((element, idx) => {
        const delayAttr = parseFloat(element.getAttribute('data-delay') || '0');
        gsap.from(element, {
          duration: 1.35,
          opacity: 0,
          x: '-6%',
          clipPath: 'inset(0 100% 0 0)',
          ease: 'power2.out',
          delay: Number.isNaN(delayAttr) ? 0 : delayAttr,
          force3D: true,
          clearProps: 'transform,opacity,clipPath',
          scrollTrigger: {
            trigger: element,
            start: idx === 0 ? 'top 95%' : 'top 82%',
            toggleActions: 'play none none none'
          }
        });
      });

      // 2. Crisp directional entrance fades matching reference fade_left/right/top/bottom
      const bindFade = (selector, fromVars) => {
        gsap.utils.toArray(selector).forEach((element) => {
          const delayAttr = parseFloat(element.getAttribute('data-delay') || '0');
          gsap.from(element, {
            duration: 1.3,
            opacity: 0,
            ease: 'power3.out',
            delay: Number.isNaN(delayAttr) ? 0 : delayAttr,
            force3D: true,
            clearProps: 'transform,opacity',
            ...fromVars,
            scrollTrigger: {
              trigger: element,
              start: 'top 80%',
              toggleActions: 'play none none none'
            }
          });
        });
      };

      bindFade('.atpl-fade-bottom', { y: 46 });
      bindFade('.atpl-fade-top', { y: -44 });
      bindFade('.atpl-fade-left', { x: -58 });
      bindFade('.atpl-fade-right', { x: 58 });

      // 3. Clearly visible scroll-scrubbed card zoom + rise (.atpl-scroll-scale)
      gsap.utils.toArray('.atpl-scroll-scale').forEach((element) => {
        gsap.from(element, {
          scale: 0.86,
          y: 34,
          ease: 'none',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: element,
            start: 'top 92%',
            end: 'center 54%',
            scrub: 1.15
          }
        });
      });

      // 4. Staggered 8-spoke Hub node pop-in + dual scrubbed orbital rings (Cyan outer + Coral bow inner)
      const hubStage = root.querySelector('.atpl-hub-stage');
      if (hubStage) {
        const hubNodes = hubStage.querySelectorAll('.atpl-hub-node-inner');
        if (hubNodes.length) {
          gsap.from(hubNodes, {
            scale: 0.5,
            opacity: 0,
            duration: 0.7,
            stagger: 0.085,
            ease: 'back.out(1.7)',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: hubStage,
              start: 'top 84%',
              toggleActions: 'play none none none'
            }
          });
        }

        const hubRing = hubStage.querySelector('.atpl-hub-ring');
        if (hubRing) {
          gsap.to(hubRing, {
            rotation: 90,
            ease: 'none',
            scrollTrigger: {
              trigger: hubStage,
              start: 'top 92%',
              end: 'bottom 8%',
              scrub: 1.2
            }
          });
        }

        const hubBowRing = hubStage.querySelector('.atpl-hub-bow-ring');
        if (hubBowRing) {
          gsap.to(hubBowRing, {
            rotation: -60,
            ease: 'none',
            scrollTrigger: {
              trigger: hubStage,
              start: 'top 92%',
              end: 'bottom 8%',
              scrub: 1.2
            }
          });
        }
      }

      // 5. Staggered bullet reveals inside Vision & Mission checklists
      gsap.utils.toArray('.atpl-checklist').forEach((listEl) => {
        const items = listEl.querySelectorAll('li');
        if (items.length) {
          gsap.from(items, {
            opacity: 0,
            x: -14,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: listEl,
              start: 'top 86%',
              toggleActions: 'play none none none'
            }
          });
        }
      });

      // 6. Hero Factory Tour parallax scrubbed with scroll
      const bannerSvg = root.querySelector('.atpl-banner-parallax');
      const bannerEl = root.querySelector('.atpl-about-banner');
      if (bannerSvg && bannerEl) {
        gsap.to(bannerSvg, {
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: bannerEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      // 7. Word-by-word scroll color reveal (matching reference .scroll_color_dark)
      gsap.utils.toArray('.atpl-scroll-color').forEach((para) => {
        const words = para.querySelectorAll('.atpl-word');
        if (!words.length) return;

        gsap.fromTo(
          words,
          { color: '#94a3b8' },
          {
            color: '#334155',
            stagger: 0.12,
            ease: 'none',
            scrollTrigger: {
              trigger: para,
              start: 'top 90%',
              end: 'bottom 45%',
              scrub: true
            }
          }
        );
      });
    }, root);

    // 8. Exact Reference Custom Cursor Ball (.cursor + .cursor2 + .cursor-scale) in ATPL Logo Palette
    const isFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let mouseX = -100;
    let mouseY = -100;
    let cursorVisible = false;
    let cursorTicker = null;
    const scaleCleanupFns = [];

    const handleCursorMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!cursorVisible) {
        cursorVisible = true;
        if (cursorRingRef.current) cursorRingRef.current.style.opacity = '1';
        if (cursorDotRef.current) cursorDotRef.current.style.opacity = '1';
      }
    };

    const handleCursorLeave = () => {
      cursorVisible = false;
      if (cursorRingRef.current) cursorRingRef.current.style.opacity = '0';
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = '0';
    };

    if (isFinePointer && cursorRingRef.current && cursorDotRef.current) {
      cursorTicker = gsap.to({}, {
        duration: 0.016,
        repeat: -1,
        onRepeat: () => {
          if (!cursorVisible) return;
          if (cursorRingRef.current) {
            gsap.set(cursorRingRef.current, { left: mouseX, top: mouseY });
          }
          if (cursorDotRef.current) {
            gsap.set(cursorDotRef.current, { left: mouseX, top: mouseY });
          }
        }
      });

      window.addEventListener('mousemove', handleCursorMove, { passive: true });
      document.addEventListener('mouseleave', handleCursorLeave);

      root.querySelectorAll('.atpl-cursor-scale').forEach((el) => {
        const onEnter = () => {
          cursorRingRef.current?.classList.remove('atpl-grow-small');
          cursorRingRef.current?.classList.add('atpl-grow');
        };
        const onLeave = () => {
          cursorRingRef.current?.classList.remove('atpl-grow', 'atpl-grow-small');
        };
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
        scaleCleanupFns.push(() => {
          el.removeEventListener('mouseenter', onEnter);
          el.removeEventListener('mouseleave', onLeave);
        });
      });

      root.querySelectorAll('.atpl-cursor-scale-sm').forEach((el) => {
        const onEnter = () => {
          if (!cursorRingRef.current?.classList.contains('atpl-grow')) {
            cursorRingRef.current?.classList.add('atpl-grow-small');
          }
        };
        const onLeave = () => {
          cursorRingRef.current?.classList.remove('atpl-grow-small');
        };
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
        scaleCleanupFns.push(() => {
          el.removeEventListener('mouseenter', onEnter);
          el.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    // Keep Lenis synced directly to ScrollTrigger + refresh after AnimatePresence route transition
    const lenis = typeof window !== 'undefined' ? window.lenis : null;
    const onLenisScroll = () => ScrollTrigger.update();
    lenis?.on?.('scroll', onLenisScroll);

    const refreshTimerEarly = setTimeout(() => ScrollTrigger.refresh(), 200);
    const refreshTimerSettled = setTimeout(() => ScrollTrigger.refresh(), 550);

    return () => {
      clearTimeout(refreshTimerEarly);
      clearTimeout(refreshTimerSettled);
      lenis?.off?.('scroll', onLenisScroll);
      window.removeEventListener('mousemove', handleCursorMove);
      document.removeEventListener('mouseleave', handleCursorLeave);
      scaleCleanupFns.forEach((fn) => fn());
      cursorTicker?.kill();
      ctx.revert();
    };
  }, []);

  // Subtle interactive mouse parallax on the 8-spoke hub stage
  const handleHubMouseMove = (e) => {
    const stage = hubStageRef.current;
    if (!stage) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = stage.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty('--hub-px', `${(relX * 14).toFixed(2)}px`);
    stage.style.setProperty('--hub-py', `${(relY * 14).toFixed(2)}px`);
  };

  const handleHubMouseLeave = () => {
    const stage = hubStageRef.current;
    if (!stage) return;
    stage.style.setProperty('--hub-px', '0px');
    stage.style.setProperty('--hub-py', '0px');
  };

  return (
    <div ref={rootRef} className="atpl-about-page">
      <style>{`
        .atpl-about-page {
          --atpl-sky: #29A6E8;
          --atpl-sky-light: #3EA6E9;
          --atpl-cyan: #1CA8E3;
          --atpl-teal: #0E87A9;
          --atpl-blue: #0071BA;
          --atpl-navy: #0D2238;
          --atpl-charcoal: #132B40;
          --atpl-coral: #E8415F;
          background-color: #ffffff;
          color: #1e293b;
          font-family: var(--font-body, 'Inter', sans-serif);
        }

        .atpl-about-banner {
          position: relative;
          background-color: #071729;
          background-image: linear-gradient(125deg, #061322 0%, #0A2540 52%, #0071BA 100%);
          padding: clamp(3.25rem, 7vw, 6.5rem) clamp(1rem, 4vw, 3rem) clamp(3rem, 6.5vw, 6rem);
          overflow: hidden;
        }

        .atpl-about-banner::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 3px;
          background: linear-gradient(90deg, #29A6E8 0%, #0E87A9 55%, #E8415F 100%);
        }

        .atpl-about-wrap {
          max-width: clamp(1180px, 74vw, 1520px);
          margin: 0 auto;
          padding: 0 clamp(0.9rem, 3vw, 2rem);
        }

        .atpl-about-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: linear-gradient(135deg, #0D2238 0%, #0071BA 100%);
          color: #ffffff;
          font-size: 0.82rem;
          font-weight: 700;
          padding: 0.38rem 1.05rem;
          border-radius: 999px;
          margin-bottom: 1rem;
          border: 1px solid rgba(41, 166, 232, 0.45);
          border-left: 3.5px solid var(--atpl-coral);
          box-shadow: 0 4px 12px rgba(0, 113, 186, 0.16);
        }

        .atpl-about-pill--soft {
          background: rgba(41, 166, 232, 0.1);
          color: #0071BA;
          border: 1px solid rgba(41, 166, 232, 0.38);
          border-left: 3.5px solid var(--atpl-coral);
          box-shadow: none;
        }

        /* Visible continuous vertical float matching reference .serv translateY2 */
        @keyframes atplFloatY {
          0% { transform: translate3d(0, -14px, 0); }
          100% { transform: translate3d(0, 12px, 0); }
        }

        .atpl-float-visual {
          animation: atplFloatY 2.1s ease-in-out infinite alternate;
          will-change: transform;
        }

        .atpl-visual-stage {
          background: linear-gradient(145deg, rgba(41, 166, 232, 0.11) 0%, rgba(14, 135, 169, 0.06) 65%, rgba(232, 65, 95, 0.05) 100%);
          border: 1px solid rgba(41, 166, 232, 0.24);
          border-radius: 12px;
          padding: 1.55rem 1rem;
          overflow: hidden;
        }

        .atpl-card-clean:hover .atpl-float-visual,
        .atpl-vm-card:hover .atpl-float-visual {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .atpl-float-visual {
            animation: none !important;
          }
          .atpl-cursor-ring,
          .atpl-cursor-dot {
            display: none !important;
          }
        }

        /* Exact Reference Custom Cursor Ball (.cursor + .cursor2) in Official ATPL Logo Colors */
        .atpl-cursor-ring {
          position: fixed;
          top: 0;
          left: 0;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid #29A6E8;
          box-shadow: 0 0 14px rgba(41, 166, 232, 0.28);
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 9998;
          opacity: 0;
          transition:
            left 0.14s cubic-bezier(0.22, 1, 0.36, 1),
            top 0.14s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.25s ease,
            border-color 0.25s ease,
            opacity 0.2s ease;
        }

        .atpl-cursor-dot {
          position: fixed;
          top: 0;
          left: 0;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #E8415F;
          box-shadow: 0 0 8px rgba(232, 65, 95, 0.55);
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 9999;
          opacity: 0;
          transition:
            left 0.04s linear,
            top 0.04s linear,
            opacity 0.2s ease;
        }

        .atpl-cursor-ring.atpl-grow {
          transform: translate(-50%, -50%) scale(3);
          background-color: #ffffff;
          border-color: transparent;
          box-shadow: none;
          mix-blend-mode: difference;
        }

        .atpl-cursor-ring.atpl-grow-small {
          transform: translate(-50%, -50%) scale(1.65);
          border-color: #E8415F;
          background-color: rgba(41, 166, 232, 0.12);
          box-shadow: 0 0 18px rgba(232, 65, 95, 0.25);
        }

        .atpl-welcome-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 3rem;
          align-items: center;
        }

        @media (max-width: 960px) {
          .atpl-welcome-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        /* Classic 8-spoke Hub Diagram (matches reference About diagram + ATPL logo palette) */
        .atpl-hub-stage {
          --hub-px: 0px;
          --hub-py: 0px;
          position: relative;
          width: 440px;
          height: 440px;
          margin: 0 auto;
          max-width: 100%;
        }

        @keyframes atplHubOrbit {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        @keyframes atplHubCounterOrbit {
          from { transform: rotate(0deg); }
          to   { transform: rotate(-360deg); }
        }

        @keyframes atplHubPulse {
          0%   { transform: scale(0.95); opacity: 0.72; }
          100% { transform: scale(1.06); opacity: 1; }
        }

        @keyframes atplCoreRipple {
          0%   { transform: scale(1); opacity: 0.55; }
          100% { transform: scale(1.52); opacity: 0; }
        }

        .atpl-hub-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 400px;
          height: 400px;
          margin-left: -200px;
          margin-top: -200px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(41, 166, 232, 0.16) 0%, rgba(14, 135, 169, 0.08) 46%, rgba(232, 65, 95, 0.04) 64%, transparent 74%);
          pointer-events: none;
          animation: atplHubPulse 4s ease-in-out infinite alternate;
          z-index: 0;
        }

        .atpl-hub-radar {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 332px;
          height: 332px;
          margin-left: -166px;
          margin-top: -166px;
          border-radius: 50%;
          background: conic-gradient(from 0deg, rgba(41, 166, 232, 0.22) 0deg, rgba(41, 166, 232, 0.05) 48deg, transparent 90deg, transparent 360deg);
          -webkit-mask-image: radial-gradient(circle, transparent 46%, #000 48%, #000 98%, transparent 100%);
          mask-image: radial-gradient(circle, transparent 46%, #000 48%, #000 98%, transparent 100%);
          pointer-events: none;
          animation: atplHubOrbit 9s linear infinite;
          z-index: 1;
        }

        .atpl-hub-outer-track {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 332px;
          height: 332px;
          margin-left: -166px;
          margin-top: -166px;
          border-radius: 50%;
          border: 1.5px solid rgba(41, 166, 232, 0.22);
          pointer-events: none;
          animation: atplHubOrbit 18s linear infinite;
          z-index: 1;
        }

        .atpl-hub-outer-track::before,
        .atpl-hub-outer-track::after {
          content: '';
          position: absolute;
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }

        .atpl-hub-outer-track::before {
          top: -5px;
          left: 50%;
          margin-left: -4.5px;
          background: #29A6E8;
          box-shadow: 0 0 12px rgba(41, 166, 232, 0.9);
        }

        .atpl-hub-outer-track::after {
          bottom: -5px;
          left: 50%;
          margin-left: -4.5px;
          background: #E8415F;
          box-shadow: 0 0 12px rgba(232, 65, 95, 0.9);
        }

        .atpl-hub-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 244px;
          height: 244px;
          margin-left: -122px;
          margin-top: -122px;
          border-radius: 50%;
          border: 2px dashed rgba(41, 166, 232, 0.55);
          pointer-events: none;
          animation: atplHubOrbit 24s linear infinite;
          will-change: transform;
        }

        .atpl-hub-bow-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 214px;
          height: 214px;
          margin-left: -107px;
          margin-top: -107px;
          border-radius: 50%;
          border: 1.5px dashed transparent;
          border-right-color: rgba(232, 65, 95, 0.65);
          border-bottom-color: rgba(232, 65, 95, 0.3);
          pointer-events: none;
          animation: atplHubCounterOrbit 16s linear infinite;
          will-change: transform;
        }

        .atpl-hub-orbit {
          position: absolute;
          inset: 0;
          animation: atplHubOrbit 32s linear infinite;
          will-change: transform;
          z-index: 2;
        }

        .atpl-hub-node-upright {
          animation: atplHubCounterOrbit 32s linear infinite;
          will-change: transform;
        }

        .atpl-hub-stage:hover .atpl-hub-orbit,
        .atpl-hub-stage:hover .atpl-hub-node-upright {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .atpl-hub-glow,
          .atpl-hub-radar,
          .atpl-hub-outer-track,
          .atpl-hub-ring,
          .atpl-hub-bow-ring,
          .atpl-hub-orbit,
          .atpl-hub-node-upright,
          .atpl-hub-core::before {
            animation: none !important;
          }
        }

        .atpl-hub-core::before {
          content: '';
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 2px solid rgba(41, 166, 232, 0.45);
          pointer-events: none;
          animation: atplCoreRipple 2.8s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
        }

        .atpl-hub-core {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 158px;
          height: 158px;
          margin-left: -79px;
          margin-top: -79px;
          transform: translate3d(calc(var(--hub-px) * 0.45), calc(var(--hub-py) * 0.45), 0);
          transition: transform 0.25s ease-out;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #ffffff 0%, #f0f9ff 65%, #e0f2fe 100%);
          color: #0A2540;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0.9rem;
          box-shadow: 0 14px 34px rgba(0, 113, 186, 0.16), 0 0 0 6px rgba(41, 166, 232, 0.14);
          border: 3px solid #0071BA;
          z-index: 3;
        }

        .atpl-hub-node-inner {
          width: 98px;
          height: 82px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.97);
          backdrop-filter: blur(8px);
          color: #0A2540;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 5px;
          padding: 0.45rem 0.4rem;
          box-shadow: 0 10px 24px rgba(10, 37, 64, 0.1), 0 1px 3px rgba(10, 37, 64, 0.06);
          border: 1px solid rgba(203, 213, 225, 0.85);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          transform: translate3d(calc(var(--hub-px) * -0.35), calc(var(--hub-py) * -0.35), 0);
        }

        .atpl-hub-node-wrap:hover .atpl-hub-node-inner {
          transform: scale(1.09) translate3d(calc(var(--hub-px) * -0.35), calc(var(--hub-py) * -0.35), 0);
          border-color: #29A6E8;
          box-shadow: 0 14px 30px rgba(0, 113, 186, 0.22), 0 0 0 2px rgba(232, 65, 95, 0.28);
        }

        .atpl-hub-badge {
          position: absolute;
          top: -4px;
          left: -4px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #ffffff;
          color: #0f172a;
          font-size: 0.72rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(15, 23, 42, 0.18);
        }

        .atpl-hub-mobile {
          display: none;
        }

        @media (max-width: 520px) {
          .atpl-hub-stage {
            display: none;
          }
          .atpl-hub-mobile {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 0.75rem;
          }
        }

        /* Our Values Section: Interactive Pill Tabs + Big Story Showcase + 2-Col Vision/Mission */
        .atpl-values-header {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.25rem;
          margin-bottom: 2rem;
        }

        .atpl-value-tabs {
          display: inline-flex;
          flex-wrap: wrap;
          gap: 0.55rem;
          padding: 0.4rem;
          background: #ffffff;
          border: 1px solid rgba(41, 166, 232, 0.25);
          border-radius: 999px;
          box-shadow: 0 6px 20px rgba(10, 37, 64, 0.06);
        }

        .atpl-value-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.55rem 1.2rem;
          border-radius: 999px;
          border: none;
          background: transparent;
          color: #334155;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .atpl-value-tab-btn:hover {
          color: #0071BA;
          background: rgba(41, 166, 232, 0.08);
        }

        .atpl-value-tab-btn.is-active {
          background: linear-gradient(135deg, #071729 0%, #0071BA 100%);
          color: #ffffff;
          box-shadow: 0 6px 18px rgba(0, 113, 186, 0.28);
        }

        .atpl-story-hero {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 2.25rem;
          align-items: center;
          background: #ffffff;
          border: 1.5px solid rgba(41, 166, 232, 0.24);
          border-radius: 20px;
          padding: clamp(1.2rem, 3vw, 2rem);
          box-shadow: 0 14px 36px rgba(10, 37, 64, 0.07);
          margin-bottom: 1.85rem;
          transition: transform 0.28s cubic-bezier(0.23, 1, 0.32, 1),
                      border-color 0.28s ease,
                      box-shadow 0.28s ease;
        }

        .atpl-story-hero.is-highlighted,
        .atpl-vm-card.is-highlighted {
          border-color: #29A6E8;
          box-shadow: 0 18px 42px rgba(0, 113, 186, 0.14), 0 0 0 2px rgba(232, 65, 95, 0.22);
        }

        .atpl-story-metrics {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.75rem;
          margin-top: 1.5rem;
          padding-top: 1.25rem;
          border-top: 1px solid #e2e8f0;
        }

        .atpl-story-metric-pill {
          background: #f0f9ff;
          border: 1px solid rgba(41, 166, 232, 0.24);
          border-radius: 12px;
          padding: 0.7rem 0.85rem;
        }

        .atpl-vm-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.75rem;
          align-items: stretch;
        }

        .atpl-vm-card {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          height: 100%;
          background: #ffffff;
          border: 1.5px solid rgba(41, 166, 232, 0.22);
          border-radius: 18px;
          padding: clamp(1.15rem, 3vw, 1.75rem);
          box-shadow: 0 8px 26px rgba(10, 37, 64, 0.06);
          transition: transform 0.28s cubic-bezier(0.23, 1, 0.32, 1),
                      border-color 0.28s ease,
                      box-shadow 0.28s ease;
        }

        @media (max-width: 960px) {
          .atpl-story-hero,
          .atpl-vm-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 560px) {
          .atpl-story-metrics {
            grid-template-columns: 1fr;
          }
        }

        .atpl-checklist {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }

        .atpl-checklist li {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          font-size: 0.92rem;
          color: #475569;
          line-height: 1.45;
        }

        .atpl-card-clean {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 1.75rem;
          box-shadow: 0 4px 20px rgba(47, 65, 73, 0.06);
          transition: transform 0.28s cubic-bezier(0.23, 1, 0.32, 1),
                      border-color 0.28s ease,
                      box-shadow 0.28s ease;
        }

        .atpl-card-clean:hover,
        .atpl-vm-card:hover {
          transform: translateY(-5px);
          border-color: rgba(41, 166, 232, 0.55);
          box-shadow: 0 16px 34px rgba(14, 135, 169, 0.12), 0 0 0 1px rgba(232, 88, 116, 0.14);
        }

        @keyframes atplCertSheen {
          0%   { transform: translateX(-140%) skewX(-22deg); opacity: 0; }
          15%  { opacity: 0.75; }
          45%  { transform: translateX(240%) skewX(-22deg); opacity: 0; }
          100% { transform: translateX(240%) skewX(-22deg); opacity: 0; }
        }

        .atpl-cert-frame {
          position: relative;
          background: linear-gradient(145deg, rgba(41, 166, 232, 0.09) 0%, rgba(14, 135, 169, 0.04) 65%, rgba(232, 65, 95, 0.04) 100%);
          border: 1px solid rgba(41, 166, 232, 0.28);
          border-radius: 10px;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          margin-bottom: 1rem;
          display: grid;
          place-items: center;
          padding: 0.9rem 0.75rem;
        }

        .atpl-cert-frame::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 48%;
          height: 100%;
          background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.52) 50%, transparent 100%);
          pointer-events: none;
          animation: atplCertSheen 5.5s ease-in-out infinite;
          animation-delay: var(--sheen-delay, 0s);
        }

        .atpl-cert-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          transition: transform 0.35s cubic-bezier(0.23, 1, 0.32, 1), filter 0.35s ease;
        }

        .atpl-card-clean:hover .atpl-cert-img {
          transform: scale(1.045);
          filter: drop-shadow(0 8px 16px rgba(10, 37, 64, 0.14));
        }

        .atpl-cert-view-pill {
          transition: background-color 0.25s ease, transform 0.25s ease, border-color 0.25s ease;
        }

        .atpl-card-clean:hover .atpl-cert-view-pill {
          background-color: #0071BA !important;
          border-color: #3EA6E9 !important;
          transform: scale(1.06);
        }

        @media (prefers-reduced-motion: reduce) {
          .atpl-cert-frame::after {
            animation: none !important;
          }
          .atpl-card-clean:hover,
          .atpl-vm-card:hover {
            transform: none !important;
          }
        }
      `}</style>

      {/* =====================================================================
          1. CLASSIC CORPORATE DARK BANNER
         ===================================================================== */}
      <section className="atpl-about-banner" aria-label="About Archery Technocrats header">
        <img
          className="atpl-banner-parallax"
          src="/assets/images/atpl_isometric_factory.webp"
          alt=""
          aria-hidden="true"
          onLoad={() => ScrollTrigger.refresh()}
          style={{
            position: 'absolute',
            left: 0,
            top: '-10%',
            width: '100%',
            height: '125%',
            objectFit: 'cover',
            objectPosition: 'center 42%',
            opacity: 0.62,
            pointerEvents: 'none'
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 75% 85% at 50% 50%, rgba(6, 19, 34, 0.84) 0%, rgba(10, 37, 64, 0.66) 55%, rgba(0, 113, 186, 0.44) 100%)',
            pointerEvents: 'none'
          }}
        />

        <div className="atpl-about-wrap" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <h1
            className="atpl-clip-reveal atpl-cursor-scale"
            style={{
              fontSize: 'clamp(2.75rem, 6vw, 4.25rem)',
              fontWeight: 800,
              color: '#ffffff',
              margin: 0,
              letterSpacing: '-0.025em',
              lineHeight: 1.08,
              textShadow: '0 4px 20px rgba(6, 19, 34, 0.45)',
              display: 'inline-block'
            }}
          >
            About us
          </h1>
          <p
            className="atpl-fade-top"
            data-delay="0.1"
            style={{
              color: '#e2e8f0',
              fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
              maxWidth: '720px',
              margin: '0.75rem auto 0',
              textShadow: '0 2px 10px rgba(6, 19, 34, 0.45)'
            }}
          >
            Archery Technocrats Private Limited (ATPL) — Industrial Automation, AIDC &amp; Software Engineering
          </p>
        </div>
      </section>

      {/* =====================================================================
          2. WELCOME SECTION & 8-SPOKE HUB DIAGRAM
         ===================================================================== */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#ffffff' }}>
        <div className="atpl-about-wrap">
          <div className="atpl-welcome-grid">
            <div className="atpl-fade-left">
              <span className="atpl-about-pill atpl-cursor-scale-sm">About Us</span>
              <h2
                className="atpl-clip-reveal atpl-cursor-scale"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.5rem)', fontWeight: 800, color: ATPL_THEME.charcoal, lineHeight: 1.18, margin: '0 0 1.25rem 0' }}
              >
                Welcome to Archery Technocrats
              </h2>
              {WELCOME_PARAGRAPHS.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="atpl-scroll-color"
                  style={{
                    color: '#334155',
                    fontSize: 'clamp(1.06rem, 1.25vw, 1.16rem)',
                    lineHeight: 1.78,
                    marginBottom: pIdx === WELCOME_PARAGRAPHS.length - 1 ? 0 : '1.15rem'
                  }}
                >
                  {para.split(' ').map((word, wIdx, arr) => (
                    <span key={wIdx} className="atpl-word">
                      {word}{wIdx < arr.length - 1 ? ' ' : ''}
                    </span>
                  ))}
                </p>
              ))}
            </div>

            <div className="atpl-fade-right">
              <div
                ref={hubStageRef}
                onMouseMove={handleHubMouseMove}
                onMouseLeave={handleHubMouseLeave}
                className="atpl-hub-stage"
                role="img"
                aria-label="Archery Technocrats 8 Core Solutions Hub"
              >
                <div className="atpl-hub-glow" />
                <div className="atpl-hub-radar" />
                <div className="atpl-hub-outer-track" />
                <div className="atpl-hub-ring" />
                <div className="atpl-hub-bow-ring" />
                <div className="atpl-hub-core">
                  <span style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: ATPL_THEME.coral,
                    boxShadow: '0 0 0 4px rgba(232, 65, 95, 0.16)',
                    marginBottom: '0.35rem'
                  }} />
                  <span style={{ fontSize: '0.66rem', letterSpacing: '0.16em', color: ATPL_THEME.blue, fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.15rem' }}>
                    ATPL CORE
                  </span>
                  <strong style={{ fontSize: '0.9rem', lineHeight: 1.18, letterSpacing: '0.01em', color: ATPL_THEME.navy }}>
                    ARCHERY TECHNOCRATS
                  </strong>
                  <span style={{ fontSize: '0.66rem', color: ATPL_THEME.coral, fontWeight: 700, marginTop: '0.25rem' }}>
                    Target Perfection
                  </span>
                </div>

                <div className="atpl-hub-orbit">
                  {HUB_ITEMS.map((item, idx) => {
                    const Icon = item.icon;
                    const angleDeg = -90 + idx * 45;
                    const angleRad = (angleDeg * Math.PI) / 180;
                    const radius = 166;
                    const x = Math.round(Math.cos(angleRad) * radius);
                    const y = Math.round(Math.sin(angleRad) * radius);
                    return (
                      <div
                        key={item.num}
                        className="atpl-hub-node-wrap"
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          marginLeft: '-49px',
                          marginTop: '-41px',
                          transform: `translate(${x}px, ${y}px)`,
                          zIndex: 2
                        }}
                      >
                        <div className="atpl-hub-node-upright">
                          <div
                            className="atpl-hub-node-inner"
                            style={{
                              position: 'relative',
                              borderTop: `3.5px solid ${item.color}`,
                              boxShadow: `0 10px 26px ${item.color}22, 0 2px 6px rgba(10, 37, 64, 0.06)`
                            }}
                          >
                            <span
                              style={{
                                width: '34px',
                                height: '34px',
                                borderRadius: '11px',
                                background: `linear-gradient(135deg, ${item.color} 0%, ${item.color}cc 100%)`,
                                color: '#ffffff',
                                boxShadow: `0 4px 10px ${item.color}40`,
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}
                            >
                              <Icon size={17} strokeWidth={2.2} />
                            </span>
                            <span style={{ fontSize: '0.67rem', fontWeight: 700, lineHeight: 1.15, color: ATPL_THEME.navy }}>
                              {item.label}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Clean mobile fallback grid */}
              <div className="atpl-hub-mobile">
                {HUB_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.num}
                      style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      <span style={{ width: '26px', height: '26px', borderRadius: '50%', backgroundColor: item.color, color: '#ffffff', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                        <Icon size={14} />
                      </span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f172a' }}>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. OUR VALUES: INTERACTIVE PILL TABS + BIG OUR STORY + VISION & MISSION
         ===================================================================== */}
      <section style={{ padding: '4.5rem 0 5rem', backgroundColor: '#F3F9FE', borderTop: '1px solid rgba(41, 166, 232, 0.2)', borderBottom: '1px solid rgba(41, 166, 232, 0.2)' }}>
        <div className="atpl-about-wrap">
          <div className="atpl-values-header">
            <div>
              <span className="atpl-about-pill atpl-about-pill--soft">• Our Values</span>
              <h2
                className="atpl-clip-reveal atpl-cursor-scale"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 800, color: ATPL_THEME.charcoal, margin: '0.25rem 0 0 0', lineHeight: 1.18 }}
              >
                Story, Vision &amp; Mission
              </h2>
            </div>

            <div className="atpl-value-tabs" role="tablist" aria-label="Our Values navigation">
              {[
                { key: 'story', label: 'Our Story' },
                { key: 'vision', label: 'Our Vision' },
                { key: 'mission', label: 'Our Mission' }
              ].map((tab) => {
                const isActive = activeValueCard === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleValueTabClick(tab.key)}
                    className={`atpl-value-tab-btn atpl-cursor-scale-sm ${isActive ? 'is-active' : ''}`}
                  >
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        backgroundColor: isActive ? ATPL_THEME.coral : ATPL_THEME.sky
                      }}
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Big Card: Our Story (Full-Width 2-Column Showcase) */}
          <div id="atpl-value-story" className="atpl-scroll-scale">
            <div className={`atpl-story-hero atpl-fade-left ${activeValueCard === 'story' ? 'is-highlighted' : ''}`}>
              <div className="atpl-visual-stage" style={{ position: 'relative', padding: '1rem' }}>
                <div className="atpl-float-visual">
                  <img
                    src="/assets/images/atpl_team_expo.webp"
                    alt="Archery Technocrats engineering and leadership team at industrial automation expo"
                    loading="lazy"
                    onLoad={() => ScrollTrigger.refresh()}
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 10',
                      objectFit: 'cover',
                      objectPosition: 'center 25%',
                      borderRadius: '12px',
                      display: 'block',
                      border: '1px solid rgba(41, 166, 232, 0.25)',
                      boxShadow: '0 14px 32px rgba(10, 37, 64, 0.16)'
                    }}
                  />
                </div>
                <span
                  style={{
                    position: 'absolute',
                    left: '1.65rem',
                    bottom: '1.65rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.42rem 0.9rem',
                    borderRadius: '999px',
                    background: 'rgba(6, 19, 34, 0.86)',
                    backdropFilter: 'blur(8px)',
                    color: '#ffffff',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    border: '1px solid rgba(41, 166, 232, 0.45)',
                    zIndex: 2
                  }}
                >
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: ATPL_THEME.coral }} />
                  Est. {ATPL_STATS.years.foundedYear} • Chennai &amp; Hosur
                </span>
              </div>

              <div>
                <span style={{ fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: ATPL_THEME.blue }}>
                  Our Journey
                </span>
                <h3 style={{ fontSize: 'clamp(1.75rem, 2.5vw, 2.2rem)', fontWeight: 800, color: ATPL_THEME.charcoal, margin: '0.25rem 0 1rem 0', lineHeight: 1.15 }}>
                  Our Story
                </h3>
                <p style={{ color: '#334155', fontSize: '1.04rem', lineHeight: 1.75, marginBottom: '0.95rem' }}>
                  Founded in {ATPL_STATS.years.foundedYear} in Chennai by engineers with 35+ years of combined AIDC and factory IT experience, Archery Technocrats set out to solve practical shopfloor bottlenecks instead of merely reselling hardware boxes.
                </p>
                <p style={{ color: '#334155', fontSize: '1.04rem', lineHeight: 1.75, margin: 0 }}>
                  From serving an initial base of 40 clients, ATPL now powers {ATPL_STATS.plants.display} enterprise plants across automotive, EV manufacturing, pharmaceuticals, electronics, and FMCG—combining certified OEM hardware with in-house software engineering.
                </p>

                <div className="atpl-story-metrics">
                  <div className="atpl-story-metric-pill">
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: ATPL_THEME.navy }}>{ATPL_STATS.years.foundedYear}+</div>
                    <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#475569' }}>Founded in Chennai</div>
                  </div>
                  <div className="atpl-story-metric-pill">
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: ATPL_THEME.blue }}>35+ Yrs</div>
                    <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#475569' }}>Engineering Depth</div>
                  </div>
                  <div className="atpl-story-metric-pill">
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: ATPL_THEME.coral }}>{ATPL_STATS.plants.display}</div>
                    <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#475569' }}>Enterprise Plants</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Balanced 2-Column Grid: Our Vision + Our Mission */}
          <div className="atpl-vm-grid">
            <div id="atpl-value-vision" className="atpl-scroll-scale">
              <div className={`atpl-vm-card atpl-fade-top ${activeValueCard === 'vision' ? 'is-highlighted' : ''}`} style={{ borderTop: `4px solid ${ATPL_THEME.teal}` }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <h3 style={{ fontSize: '1.55rem', fontWeight: 800, color: ATPL_THEME.charcoal, margin: 0 }}>
                      Our Vision
                    </h3>
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, color: ATPL_THEME.teal, background: 'rgba(14, 135, 169, 0.1)', padding: '0.25rem 0.65rem', borderRadius: '999px' }}>
                      Future-Ready
                    </span>
                  </div>
                  <div className="atpl-visual-stage" style={{ padding: '0.85rem' }}>
                    <div className="atpl-float-visual" style={{ animationDelay: '0.4s' }}>
                      <img
                        src="/assets/images/atpl_rfid_portal_showcase.webp"
                        alt="ATPL RAIN RFID smart dock gate portal tracking pallet throughput in real time"
                        loading="lazy"
                        onLoad={() => ScrollTrigger.refresh()}
                        style={{
                          width: '100%',
                          aspectRatio: '16 / 9',
                          objectFit: 'cover',
                          borderRadius: '10px',
                          display: 'block',
                          border: '1px solid rgba(41, 166, 232, 0.25)',
                          boxShadow: '0 10px 24px rgba(10, 37, 64, 0.14)'
                        }}
                      />
                    </div>
                  </div>
                </div>
                <ul className="atpl-checklist">
                  {VISION_BULLETS.map((point) => (
                    <li key={point}>
                      <Check size={16} color={ATPL_THEME.teal} style={{ marginTop: '3px', flexShrink: 0 }} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div id="atpl-value-mission" className="atpl-scroll-scale">
              <div className={`atpl-vm-card atpl-fade-bottom ${activeValueCard === 'mission' ? 'is-highlighted' : ''}`} style={{ borderTop: `4px solid ${ATPL_THEME.blue}` }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <h3 style={{ fontSize: '1.55rem', fontWeight: 800, color: ATPL_THEME.charcoal, margin: 0 }}>
                      Our Mission
                    </h3>
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, color: ATPL_THEME.blue, background: 'rgba(0, 113, 186, 0.1)', padding: '0.25rem 0.65rem', borderRadius: '999px' }}>
                      Execution
                    </span>
                  </div>
                  <div className="atpl-visual-stage" style={{ padding: '0.85rem' }}>
                    <div className="atpl-float-visual" style={{ animationDelay: '0.8s' }}>
                      <img
                        src="/assets/images/atpl_ai_vision_inspection.webp"
                        alt="ATPL AI machine vision inspection station operating on a live manufacturing line"
                        loading="lazy"
                        onLoad={() => ScrollTrigger.refresh()}
                        style={{
                          width: '100%',
                          aspectRatio: '16 / 9',
                          objectFit: 'cover',
                          borderRadius: '10px',
                          display: 'block',
                          border: '1px solid rgba(41, 166, 232, 0.25)',
                          boxShadow: '0 10px 24px rgba(10, 37, 64, 0.14)'
                        }}
                      />
                    </div>
                  </div>
                </div>
                <ul className="atpl-checklist">
                  {MISSION_BULLETS.map((point) => (
                    <li key={point}>
                      <Check size={16} color={ATPL_THEME.blue} style={{ marginTop: '3px', flexShrink: 0 }} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. OUR OFFICES (CLEAN ADDRESS CARDS — ACTIVE LOCATIONS ONLY)
         ===================================================================== */}
      <section style={{ padding: '4.25rem 0', backgroundColor: '#ffffff' }}>
        <div className="atpl-about-wrap">
          <div className="atpl-fade-top" style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 2.5rem auto' }}>
            <h2 className="atpl-clip-reveal atpl-cursor-scale" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.35rem)', fontWeight: 800, color: ATPL_THEME.charcoal, margin: '0 0 0.5rem 0', display: 'inline-block' }}>
              Our Offices
            </h2>
            <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.6, margin: 0 }}>
              Reach our Kovilambakkam registered office in Chennai, or our Hosur and Madurai branches directly.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', maxWidth: '1140px', margin: '0 auto' }}>
            {ATPL_OFFICES.map((office, idx) => {
              const Icon = office.icon;
              return (
                <div key={office.title} className="atpl-scroll-scale">
                  <div
                    className="atpl-card-clean atpl-fade-bottom"
                    data-delay={String(idx * 0.1)}
                    style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'rgba(41, 166, 232, 0.1)', border: '1px solid rgba(41, 166, 232, 0.35)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                          <Icon size={20} color={ATPL_THEME.blue} />
                        </div>
                        <div>
                          <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: ATPL_THEME.charcoal, margin: 0 }}>{office.title}</h3>
                          <span style={{ fontSize: '0.76rem', color: ATPL_THEME.teal, fontWeight: 700 }}>{office.badge}</span>
                        </div>
                      </div>

                      <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                        {office.address}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', paddingTop: '0.85rem', borderTop: '1px solid #f1f5f9', fontSize: '0.84rem' }}>
                      <a
                        href={`tel:${office.phone.replace(/[^+\d]/g, '')}`}
                        style={{ color: ATPL_THEME.charcoal, fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                      >
                        <Phone size={14} color={ATPL_THEME.teal} />
                        <span>{office.phone}</span>
                      </a>
                      <a
                        href={office.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: ATPL_THEME.blue, fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                      >
                        <span>View Map</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. OUR AWARDS & PARTNER CERTIFICATIONS
         ===================================================================== */}
      <section style={{ padding: '4rem 0 4.75rem', backgroundColor: '#F3F9FE', borderTop: '1px solid rgba(41, 166, 232, 0.2)' }}>
        <div className="atpl-about-wrap">
          <div className="atpl-fade-top" style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
            <h2 className="atpl-clip-reveal atpl-cursor-scale" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.35rem)', fontWeight: 800, color: ATPL_THEME.charcoal, margin: '0 0 0.65rem 0', display: 'inline-block' }}>
              Our Certificates &amp; Awards
            </h2>
            <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.6, margin: 0 }}>
              Authorized dealership certificates and OEM partner recognitions awarded by Honeywell, Zebra, Posiflex, Forbes &amp; Company (Bradma / Telesis), and Nilfisk.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(255px, 100%), 1fr))', gap: '1.5rem' }}>
            {ATPL_CERTIFICATES.map((cert, idx) => (
              <div key={cert.title + cert.year} className="atpl-scroll-scale atpl-cursor-scale-sm" style={{ display: 'flex' }}>
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="atpl-card-clean atpl-fade-bottom"
                  data-delay={String(Math.min(idx * 0.06, 0.36))}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '1.25rem',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div className="atpl-cert-frame" style={{ '--sheen-delay': `${(idx % 4) * 0.8}s` }}>
                      <img
                        className="atpl-cert-img"
                        src={cert.image}
                        alt={`${cert.title} (${cert.year})`}
                        loading="lazy"
                        onLoad={() => ScrollTrigger.refresh()}
                      />
                      <span
                        className="atpl-cert-view-pill"
                        style={{
                          position: 'absolute',
                          right: '0.55rem',
                          bottom: '0.55rem',
                          backgroundColor: 'rgba(47, 65, 73, 0.86)',
                          color: '#ffffff',
                          borderRadius: '999px',
                          padding: '0.28rem 0.55rem',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          border: '1px solid rgba(41, 166, 232, 0.45)',
                          zIndex: 2
                        }}
                      >
                        <ZoomIn size={12} color={ATPL_THEME.skyLight} /> View
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
                      <Award size={14} color={ATPL_THEME.coral} />
                      <span style={{ fontSize: '0.73rem', fontWeight: 800, color: ATPL_THEME.blue, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                        {cert.partner} • {cert.year}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: ATPL_THEME.charcoal, margin: '0 0 0.35rem 0', lineHeight: 1.35 }}>
                      {cert.title}
                    </h3>
                  </div>

                  <p style={{ color: '#64748b', fontSize: '0.82rem', margin: 0, lineHeight: 1.45 }}>
                    {cert.note}
                  </p>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Cursor Ball Follower (ATPL Cyan Ring + Coral Target Dot, portaled to body) */}
      {typeof document !== 'undefined' && createPortal(
        <>
          <div ref={cursorRingRef} className="atpl-cursor-ring" aria-hidden="true" />
          <div ref={cursorDotRef} className="atpl-cursor-dot" aria-hidden="true" />
        </>,
        document.body
      )}

      {/* Lightbox Modal for full-size certificate view (portaled to body so fixed positioning stays viewport-relative) */}
      {selectedCert && typeof document !== 'undefined' && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(15, 23, 42, 0.84)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              maxWidth: '880px',
              width: '100%',
              maxHeight: '92vh',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)'
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              padding: '0.95rem 1.25rem',
              borderBottom: '1px solid #e2e8f0'
            }}>
              <div>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#0071ba', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {selectedCert.partner} • {selectedCert.year}
                </div>
                <div style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0f172a' }}>
                  {selectedCert.title}
                </div>
              </div>
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCert(null)}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#f8fafc',
                  color: '#0f172a',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{
              padding: '1rem',
              backgroundColor: '#f8fafc',
              overflowY: 'auto',
              display: 'grid',
              placeItems: 'center'
            }}>
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '72vh',
                  objectFit: 'contain',
                  borderRadius: '6px'
                }}
              />
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
