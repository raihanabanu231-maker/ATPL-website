import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { FactoryBlueprintMap } from '../components/sections/FactoryBlueprintMap';
import { AuthenticClientsMarquee } from '../components/shared/ClientBrandLogos';
import { MadeInIndiaSection } from '../components/sections/MadeInIndiaSection';
import { Archie3DRobotSection } from '../components/sections/Archie3DRobotSection';
import { GlowEffect } from '../components/ui/glow-effect';
import { MagneticButton } from '../components/ui/magnetic-button';
import { SpotlightCard } from '../components/ui/spotlight-card';
import { LiveMetricsRibbon } from '../components/ui/live-metrics-ribbon';
import { ATPL_STATS } from '../config/stats';
import { JargonExplainer } from '../components/shared/JargonExplainer';
import { HowBuyingWorksSection, CertificationsAndSlaSection } from '../components/sections/EnterpriseTrustSections';
import {
  PhoneCall,
  ArrowRight,
  Download,
  CheckCircle2,
  Cpu,
  Layers,
  Factory,
  Handshake,
  ChevronLeft,
  ChevronRight,
  Star
} from 'lucide-react';

// CONTENT_TODO: Replace with signed client quotes, verified designations, and plant names
const HOME_TESTIMONIALS = [
  {
    sector: 'General Manufacturing & RFID',
    quote: 'ATPL delivered rugged industrial RFID tags and dock-gate readers built for harsh shopfloor conditions. Their engineers commissioned the workflow swiftly with consistent ongoing technical support.',
    initials: 'MV',
    author: 'Mr. Vinayagam',
    role: 'Senior Consultant, Industrial Manufacturing & RFID'
  },
  {
    sector: 'Automotive & EV Gigafactory',
    quote: 'ATPL integrated high-speed 2D DataMatrix DPM imagers and inline AI pokayoke inspection across our EV battery cell-to-pack line, achieving automated verification at line takt speed.',
    initials: 'OE',
    author: 'Operations & QA Lead',
    role: 'Tier-1 Supplier to EV 2-Wheeler Manufacturing'
  },
  {
    sector: 'Pharmaceuticals & 21 CFR Part 11',
    quote: 'Deploying Perfect Trace™ across our packaging lines gave us end-to-end parent-child serialization aligned with US-FDA DSCSA and DGFT export requirements.',
    initials: 'RC',
    author: 'VP Regulatory Compliance',
    role: 'Pharmaceutical Formulations Exporter'
  }
];

export const HomeView = () => {
  const { openDemoModal, setCurrentView } = useApp();
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const currentTestimonial = HOME_TESTIMONIALS[activeTestimonialIdx] || HOME_TESTIMONIALS[0];

  const handleDownloadBrochure = () => {
    const link = document.createElement('a');
    link.href = '/ATPL_Smart_Factory_Overview_2026.pdf';
    link.setAttribute('download', 'ATPL_Smart_Factory_Overview_2026.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ backgroundColor: 'transparent', color: '#0f172a', overflowX: 'clip', overflowY: 'visible', transform: 'none', filter: 'none' }}>

      {/* =========================================================================
          1. SPLIT HERO SECTION: HERO HEADLINE & CTAS (LEFT) + 3D FACTORY BLUEPRINT TOUR (RIGHT)
         ========================================================================= */}
      <section
        id="hero-split-master"
        aria-label="Archery Technocrats Smart Factory Automation and Interactive Shopfloor Tour"
        style={{
          position: 'relative',
          backgroundColor: '#eff6ff',
          backgroundImage: 'radial-gradient(rgba(0, 113, 186, 0.1) 1px, transparent 1px), linear-gradient(135deg, #e9f3ff 0%, #f6faff 48%, #edf4fc 100%)',
          backgroundSize: '32px 32px, 100% 100%',
          color: '#0f172a',
          paddingTop: 'clamp(2.25rem, 3.8vh, 3.5rem)',
          paddingBottom: 'clamp(2.25rem, 3.8vh, 3.5rem)',
          borderBottom: '1px solid rgba(0, 113, 186, 0.16)',
          overflow: 'hidden'
        }}
      >
        {/* Soft Industrial Blueprint Ambient Lighting */}
        <div style={{
          position: 'absolute',
          top: '-5%',
          left: '-4%',
          width: '720px',
          height: '520px',
          background: 'radial-gradient(ellipse at center, rgba(0, 113, 186, 0.16) 0%, rgba(2, 132, 199, 0.08) 50%, transparent 72%)',
          filter: 'blur(55px)',
          pointerEvents: 'none',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          top: '15%',
          right: '-4%',
          width: '780px',
          height: '540px',
          background: 'radial-gradient(ellipse at center, rgba(14, 165, 233, 0.14) 0%, rgba(232, 88, 116, 0.07) 52%, transparent 74%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        <div className="container" style={{ maxWidth: '1360px', margin: '0 auto', position: 'relative', zIndex: 1, padding: '0 clamp(1rem, 2vw, 2rem)' }}>
          <style>{`
            .hero-master-split-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 2rem;
              align-items: center;
            }
            @media (min-width: 1080px) {
              .hero-master-split-grid {
                grid-template-columns: minmax(420px, 0.88fr) minmax(560px, 1.18fr);
                gap: 2.5rem;
              }
            }
            .hero-cta-btn-primary {
              background-color: #0071ba;
              color: #ffffff;
              border: 1px solid #005a96;
              padding: 0.85rem 1.65rem;
              font-size: 0.96rem;
              font-weight: 700;
              border-radius: 10px;
              cursor: pointer;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.5rem;
              min-height: 48px;
              box-shadow: 0 6px 18px rgba(0, 113, 186, 0.24);
              transition: all 0.16s ease;
            }
            .hero-cta-btn-primary:hover {
              background-color: #005a96;
              box-shadow: 0 8px 24px rgba(0, 113, 186, 0.34);
              transform: translateY(-1px);
            }
            .hero-cta-btn-secondary {
              background-color: #ffffff;
              color: #0f172a;
              border: 1.5px solid #cbd5e1;
              padding: 0.85rem 1.45rem;
              font-size: 0.96rem;
              font-weight: 700;
              border-radius: 10px;
              cursor: pointer;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.5rem;
              min-height: 48px;
              box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
              transition: all 0.16s ease;
            }
            .hero-cta-btn-secondary:hover {
              border-color: #0071ba;
              color: #0071ba;
              background-color: #f8fafc;
              box-shadow: 0 4px 12px rgba(0, 113, 186, 0.12);
              transform: translateY(-1px);
            }
            .hero-utility-link {
              background: #ffffff;
              color: #334155;
              border: 1px solid #e2e8f0;
              padding: 0.48rem 0.9rem;
              font-size: 0.84rem;
              font-weight: 600;
              border-radius: 999px;
              cursor: pointer;
              display: inline-flex;
              align-items: center;
              gap: 0.4rem;
              text-decoration: none;
              transition: all 0.15s ease;
            }
            .hero-utility-link:hover {
              border-color: #0071ba;
              color: #0071ba;
              background-color: #eff6ff;
            }
          `}</style>

          <div className="hero-master-split-grid">
            {/* Left Column: Hero Headline, Subhead, CTAs & Proof Points */}
            <motion.div
              className="hero-split-left-panel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Operational Accreditation Header Badge */}
              <div style={{ marginBottom: '1rem' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: '#0071ba',
                  backgroundColor: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  padding: '0.35rem 0.95rem',
                  borderRadius: '999px',
                  letterSpacing: '0.03em',
                  boxShadow: '0 1px 3px rgba(0, 113, 186, 0.08)'
                }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#E85874', boxShadow: '0 0 6px rgba(232, 88, 116, 0.8)' }} />
                  <span>ISO 9001:2015 Certified • Smart Factory &amp; AIDC</span>
                </span>
              </div>

              {/* Main Headline (Optimized H1 for SEO with target keywords) */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                style={{
                  fontSize: 'clamp(2.2rem, 3.6vw, 3.5rem)',
                  fontWeight: 900,
                  lineHeight: 1.09,
                  letterSpacing: '-0.03em',
                  color: '#0f172a',
                  marginBottom: '1.15rem',
                  fontFamily: 'var(--font-display)'
                }}
              >
                Factory Automation Built for <span style={{ color: '#0071ba', background: 'linear-gradient(135deg, #0071ba 0%, #0284c7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Real Shop Floors.</span>
              </motion.h1>

              {/* Sub-headline */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 }}
                style={{
                  fontSize: 'clamp(0.96rem, 1.15vw, 1.1rem)',
                  color: '#475569',
                  lineHeight: 1.6,
                  maxWidth: '540px',
                  marginBottom: '1.75rem'
                }}
              >
                Warehouse software, RAIN RFID portals, and machine vision integrated directly with SAP and Oracle ERP.
              </motion.p>

              {/* Action CTAs: Clean side-by-side Primary + Secondary */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.5rem' }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ position: 'relative', display: 'inline-flex' }}>
                    <GlowEffect colors={['#0071ba', '#0284c7', '#38bdf8']} mode="breathe" blur="soft" duration={4.5} scale={1.08} />
                    <MagneticButton
                      onClick={() => openDemoModal({ mode: 'demo', solution: 'Plant Walkthrough', notes: 'Initiated from Homepage Hero' })}
                      className="hero-cta-btn-primary"
                      style={{ position: 'relative', zIndex: 1, padding: '0.8rem 1.35rem', fontSize: '0.92rem' }}
                    >
                      <PhoneCall size={16} />
                      <span>Book Plant Walkthrough</span>
                    </MagneticButton>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCurrentView('solutions')}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#0071ba',
                      fontSize: '0.94rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.5rem 0.25rem',
                      textDecoration: 'underline',
                      textUnderlineOffset: '4px'
                    }}
                  >
                    <span>Explore Solutions</span>
                    <ArrowRight size={15} />
                  </button>
                </div>

                {/* Secondary Utility Links */}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem', paddingTop: '0.25rem' }}>
                  <button
                    type="button"
                    onClick={handleDownloadBrochure}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      color: '#334155',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                    title="Download ATPL Company Brochure PDF"
                  >
                    <Download size={14} color="#0071ba" />
                    <span>Company Brochure (PDF)</span>
                  </button>

                  <a
                    href="https://www.youtube.com/watch?v=4urwO-BZy08"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#334155',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      textDecoration: 'none'
                    }}
                    title="Watch ATPL Corporate Overview Video on YouTube"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="#E85874">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    <span>Watch Plant Video</span>
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column: Interactive Factory Blueprint Tour */}
            <div className="hero-split-right-panel" style={{ width: '100%', minWidth: 0, aspectRatio: '16 / 10', minHeight: '380px' }}>
              <FactoryBlueprintMap embedded={true} />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. REAL-TIME TELEMETRY & PRODUCTION METRICS RIBBON (21st.dev Animated Live Counter)
         ========================================================================= */}
      <LiveMetricsRibbon />

      {/* =========================================================================
          3. AUTHENTIC ENTERPRISE CLIENT LOGOS STRIP
         ========================================================================= */}
      <section style={{ backgroundColor: '#f8fafc', padding: '2.5rem 0', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container" style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <span style={{
            fontSize: '0.76rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: '#0071ba',
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            padding: '0.35rem 1rem',
            borderRadius: '999px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#E85874', boxShadow: '0 0 6px rgba(232, 88, 116, 0.8)' }} />
            {/* CONTENT_TODO: Confirm plant count (200+ vs 250+) and logo usage permissions */}
            TRUSTED BY {ATPL_STATS.plants.display} ENTERPRISE MANUFACTURING PLANTS &amp; SUPPLY CHAIN HUBS
          </span>
        </div>

        {/* Client Logos Marquee */}
        <AuthenticClientsMarquee direction="left" speed={40} />
      </section>

      {/* =========================================================================
          4. MADE IN INDIA. ENGINEERED FOR THE WORLD.
         ========================================================================= */}
      <MadeInIndiaSection />

      {/* =========================================================================
          5. ARCHIE 3D, THINKING MACHINES FOR INDUSTRY 4.0
         ========================================================================= */}
      <Archie3DRobotSection />

      {/* =========================================================================
          6. CORE PLATFORM OVERVIEW (Links to Dedicated Pages)
         ========================================================================= */}
      <section
        id="home-platform-overview"
        style={{
          padding: '4.75rem 0',
          backgroundColor: '#eef4fb',
          backgroundImage: 'radial-gradient(rgba(0, 113, 186, 0.08) 1px, transparent 1px), linear-gradient(180deg, #edf4fc 0%, #f6f9fd 100%)',
          backgroundSize: '30px 30px, 100% 100%',
          borderBottom: '1px solid #dbe7f4'
        }}
      >
        <div className="container" style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 clamp(1rem, 2vw, 2.5rem)' }}>
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 3rem auto' }}>
            <span style={{
              fontSize: '0.76rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#0071ba',
              backgroundColor: '#eff6ff',
              border: '1px solid #bfdbfe',
              padding: '0.3rem 0.9rem',
              borderRadius: '999px',
              display: 'inline-block',
              marginBottom: '0.85rem'
            }}>
              COMPLETE AUTOMATION STACK
            </span>
            <h2 style={{
              fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: '#0f172a',
              margin: '0 0 0.85rem 0'
            }}>
              Built for <span style={{ color: '#0071ba' }}>Shopfloor Reliability</span>
            </h2>
            <p style={{ color: '#475569', fontSize: '1.02rem', lineHeight: 1.65, margin: 0 }}>
              Enterprise software, rugged hardware, and OEM integration under one roof.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.35rem'
          }}>
            {[
              {
                title: 'Enterprise Software',
                desc: 'Perfect Store™ WMS, Perfect Trace™ GS1 serialization, Vision AI, and MDM with bi-directional SAP & Oracle sync.',
                cta: 'Explore Software',
                view: 'software',
                icon: Layers,
                color: '#0071ba'
              },
              {
                title: 'Industrial Hardware',
                desc: 'Fixed UHF RFID portals, DPM barcode imagers, rugged handhelds, and high-speed industrial thermal printers.',
                cta: 'Explore Hardware',
                view: 'hardware',
                icon: Cpu,
                color: '#0284c7'
              },
              {
                title: 'Industry Solutions',
                desc: 'Tailored automation architectures for Automotive & EV, Pharma, FMCG, Electronics, and Mega Warehouses.',
                cta: 'View Industries',
                view: 'solutions',
                icon: Factory,
                color: '#059669'
              },
              {
                title: 'OEM Partner Ecosystem',
                desc: 'Authorized integration with Honeywell, Zebra, TSC Printronix, Datalogic, SOTI, and Advantech.',
                cta: 'View Partners',
                view: 'partners',
                icon: Handshake,
                color: '#E85874'
              }
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <SpotlightCard
                  key={item.view}
                  spotlightColor={`${item.color}20`}
                  borderColor="#e2e8f0"
                  backgroundColor="#ffffff"
                  onClick={() => setCurrentView(item.view)}
                  style={{
                    padding: '1.6rem',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    cursor: 'pointer',
                    height: '100%',
                    boxSizing: 'border-box',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.04)'
                  }}
                >
                  <div>
                    <div style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      backgroundColor: `${item.color}15`,
                      border: `1px solid ${item.color}30`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem'
                    }}>
                      <IconComp size={22} color={item.color} />
                    </div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.5rem 0' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                      {item.desc}
                    </p>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', fontWeight: 700, color: item.color }}>
                    <span>{item.cta}</span>
                    <ArrowRight size={16} />
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          10. CLIENT TESTIMONIALS (21st.dev Interactive Animated Slider)
         ========================================================================= */}
      <section
        id="client-testimonials-section"
        style={{
          padding: '5.5rem 0',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          color: '#0f172a',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container" style={{ maxWidth: '980px', margin: '0 auto', padding: '0 clamp(1rem, 2vw, 2.5rem)', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 3.6vw, 2.8rem)', fontWeight: 800, color: '#0f172a', marginBottom: '2.5rem' }}>
            Client Testimonials &amp; Production Proof
          </h2>

          <div style={{
            background: '#ffffff',
            border: '1.5px solid #e2e8f0',
            borderRadius: '20px',
            padding: '3rem 2.5rem',
            boxShadow: '0 20px 45px -15px rgba(0, 50, 100, 0.08)',
            position: 'relative'
          }}>
            {/* Sector Badge & Rating */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
              <span style={{
                fontSize: '0.74rem',
                fontWeight: 800,
                color: '#0071ba',
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                padding: '0.3rem 0.85rem',
                borderRadius: '999px',
                fontFamily: 'var(--font-mono, monospace)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                boxShadow: '0 1px 3px rgba(0, 113, 186, 0.08)'
              }}>
                {currentTestimonial.sector}
              </span>

              <div style={{ display: 'flex', gap: '0.25rem', color: '#f59e0b' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="#f59e0b" stroke="none" />
                ))}
              </div>
            </div>

            {/* Quote (Uses initial={false} so nested AnimatePresence never traps initial mount at opacity 0) */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTestimonialIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <div style={{ fontSize: '2.5rem', color: '#0071ba', lineHeight: 1, marginBottom: '0.75rem', fontFamily: 'serif' }}>
                  “
                </div>
                <blockquote style={{
                  color: '#334155',
                  fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)',
                  lineHeight: 1.8,
                  fontStyle: 'italic',
                  maxWidth: '820px',
                  margin: '0 auto 2rem auto',
                  minHeight: '90px'
                }}>
                  {currentTestimonial.quote}
                </blockquote>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
                  <div style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '50%',
                    backgroundColor: '#eff6ff',
                    border: '2px solid #bfdbfe',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#0071ba',
                    fontWeight: 900,
                    fontSize: '1.05rem'
                  }}>
                    {currentTestimonial.initials}
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ color: '#0f172a', fontWeight: 800, fontSize: '1.1rem' }}>
                      {currentTestimonial.author}
                    </div>
                    <div style={{ color: '#0071ba', fontSize: '0.85rem', fontWeight: 600 }}>
                      {currentTestimonial.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Carousel Nav Buttons & Dots */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
              <button
                onClick={() => setActiveTestimonialIdx(prev => (prev === 0 ? HOME_TESTIMONIALS.length - 1 : prev - 1))}
                aria-label="Previous testimonial"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid #cbd5e1',
                  color: '#0071ba',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.15s ease'
                }}
              >
                <ChevronLeft size={18} />
              </button>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonialIdx(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    style={{
                      width: activeTestimonialIdx === idx ? '28px' : '10px',
                      height: '10px',
                      borderRadius: '999px',
                      backgroundColor: activeTestimonialIdx === idx ? '#0071ba' : '#cbd5e1',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease'
                    }}
                  />
                ))}
              </div>

              <button
                onClick={() => setActiveTestimonialIdx(prev => (prev === 2 ? 0 : prev + 1))}
                aria-label="Next testimonial"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid #cbd5e1',
                  color: '#0071ba',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.15s ease'
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <div style={{ marginTop: '2rem' }}>
            <button
              type="button"
              onClick={() => setCurrentView('customers')}
              style={{
                background: 'none',
                border: '1.5px solid #cbd5e1',
                borderRadius: '999px',
                padding: '0.6rem 1.4rem',
                color: '#0071ba',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <span>View All Customer Case Studies</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <JargonExplainer terms={['AIDC', 'RAIN RFID', 'DPM', 'MES', 'OEE']} />
          </div>
        </div>
      </section>

      <HowBuyingWorksSection />
      <CertificationsAndSlaSection />

      {/* =========================================================================
          6. FINAL CALL TO ACTION (Executive Midnight Sapphire Banner)
         ========================================================================= */}
      <section style={{
        backgroundColor: '#071326',
        backgroundImage: 'radial-gradient(circle at 18% 20%, rgba(14, 165, 233, 0.22) 0%, transparent 45%), radial-gradient(circle at 84% 78%, rgba(0, 113, 186, 0.28) 0%, transparent 48%), linear-gradient(135deg, #061021 0%, #0b1d3a 55%, #0e264a 100%)',
        padding: '5rem 1rem',
        color: '#f8fafc',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(56, 189, 248, 0.22)'
      }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(to right, rgba(56, 189, 248, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.06) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            pointerEvents: 'none'
          }}
        />
        <div className="container" style={{ maxWidth: '820px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.75rem)', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.025em', marginBottom: '1rem', lineHeight: 1.2 }}>
            Have a Bottleneck on Your Line? Let’s Walk Your Floor.
          </h2>

          <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.65, marginBottom: '2.25rem' }}>
            Invite an ATPL systems engineer to review your dispatch dock, packing line, or warehouse layout. We will give you a practical assessment of where automation makes sense — and where it doesn't.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '1.25rem' }}>
            {/* Luminous Magnetic Button */}
            <div style={{ position: 'relative', display: 'inline-flex' }}>
              <GlowEffect colors={['#38bdf8', '#0071ba', '#29A6E8', '#0284c7']} mode="breathe" blur="soft" duration={4} scale={1.15} />
              <MagneticButton
                onClick={() => openDemoModal({ mode: 'engineer', solution: 'Plant Walkthrough Audit', notes: 'Initiated from Final CTA' })}
                style={{
                  backgroundColor: '#0071ba',
                  color: '#ffffff',
                  border: '1px solid #38bdf8',
                  padding: '1rem 2.2rem',
                  fontSize: '1rem',
                  fontWeight: 700,
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 8px 24px rgba(0, 113, 186, 0.45)',
                  position: 'relative',
                  zIndex: 1
                }}
              >
                <span>Schedule a Plant Visit</span>
              </MagneticButton>
            </div>

            <MagneticButton
              onClick={() => setCurrentView('contact')}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                border: '1.5px solid rgba(148, 163, 184, 0.45)',
                padding: '1rem 2rem',
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.2)',
                textDecoration: 'none'
              }}
            >
              <PhoneCall size={17} color="#38bdf8" />
              <span>Contact Chennai HQ</span>
            </MagneticButton>
          </div>
        </div>
      </section>

    </div>
  );
};
