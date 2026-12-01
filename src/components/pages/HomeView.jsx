import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { FactoryBlueprintMap } from '../common/FactoryBlueprintMap';
import { AuthenticClientsMarquee } from '../common/ClientBrandLogos';
import { MadeInIndiaSection } from '../common/MadeInIndiaSection';
import { Archie3DRobotSection } from '../common/Archie3DRobotSection';
import { GlowEffect } from '../ui/glow-effect';
import { MagneticButton } from '../ui/magnetic-button';
import { SpotlightCard } from '../ui/spotlight-card';
import { LiveMetricsRibbon } from '../ui/live-metrics-ribbon';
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

export const HomeView = () => {
  const { openDemoModal, setCurrentView } = useApp();
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const handleDownloadBrochure = () => {
    const link = document.createElement('a');
    link.href = '/ATPL_Smart_Factory_Overview_2026.pdf';
    link.setAttribute('download', 'ATPL_Smart_Factory_Overview_2026.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ backgroundColor: '#ffffff', color: '#0f172a', overflowX: 'clip', overflowY: 'visible', transform: 'none', filter: 'none' }}>

      {/* =========================================================================
          1. SPLIT HERO SECTION: HERO HEADLINE & CTAS (LEFT) + 3D FACTORY BLUEPRINT TOUR (RIGHT)
         ========================================================================= */}
      <section 
        id="hero-split-master"
        aria-label="Archery Technocrats Smart Factory Automation and Interactive Shopfloor Tour"
        style={{
          position: 'relative',
          backgroundColor: '#ffffff',
          backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
          color: '#0f172a',
          paddingTop: 'clamp(2rem, 3.5vh, 3.25rem)',
          paddingBottom: 'clamp(2rem, 3.5vh, 3.25rem)',
          borderBottom: '1px solid #e2e8f0',
          overflow: 'hidden'
        }}
      >
        {/* Soft Industrial Blueprint Ambient Lighting */}
        <div style={{
          position: 'absolute',
          top: '15%',
          left: '5%',
          width: '650px',
          height: '450px',
          background: 'radial-gradient(ellipse at center, rgba(0, 113, 186, 0.08) 0%, rgba(2, 132, 199, 0.03) 50%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          top: '25%',
          right: '5%',
          width: '750px',
          height: '500px',
          background: 'radial-gradient(ellipse at center, rgba(232, 88, 116, 0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        <div className="container" style={{ maxWidth: '1600px', margin: '0 auto', position: 'relative', zIndex: 1, padding: '0 clamp(1rem, 2vw, 2rem)' }}>
          <style>{`
            .hero-master-split-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 2rem;
              align-items: center;
            }
            @media (min-width: 1080px) {
              .hero-master-split-grid {
                grid-template-columns: minmax(440px, 0.9fr) minmax(580px, 1.3fr);
                gap: 2.25rem;
              }
            }
            .hero-cta-btn-primary {
              background-color: #0071ba;
              color: #ffffff;
              border: 1px solid #005a96;
              padding: 0.85rem 1.65rem;
              font-size: 0.96rem;
              font-weight: 700;
              border-radius: 8px;
              cursor: pointer;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.5rem;
              min-height: 48px;
              box-shadow: 0 4px 14px rgba(0, 113, 186, 0.25);
              transition: all 0.15s ease;
            }
            .hero-cta-btn-primary:hover {
              background-color: #005a96;
              box-shadow: 0 6px 20px rgba(0, 113, 186, 0.35);
              transform: translateY(-1px);
            }
            .hero-cta-btn-secondary {
              background-color: #ffffff;
              color: #0f172a;
              border: 1.5px solid #cbd5e1;
              padding: 0.85rem 1.45rem;
              font-size: 0.96rem;
              font-weight: 700;
              border-radius: 8px;
              cursor: pointer;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.5rem;
              min-height: 48px;
              box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
              transition: all 0.15s ease;
            }
            .hero-cta-btn-secondary:hover {
              border-color: #0071ba;
              color: #0071ba;
              background-color: #f8fafc;
              box-shadow: 0 4px 12px rgba(0, 113, 186, 0.12);
              transform: translateY(-1px);
            }
            .hero-cta-btn-download {
              background-color: #fff1f2;
              color: #E85874;
              border: 1px solid #fecdd3;
              padding: 0.85rem 1.25rem;
              font-size: 0.92rem;
              font-weight: 700;
              border-radius: 8px;
              cursor: pointer;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.45rem;
              min-height: 48px;
              transition: all 0.15s ease;
            }
            .hero-cta-btn-download:hover {
              background-color: #ffe4e6;
              border-color: #E85874;
              box-shadow: 0 2px 8px rgba(232, 88, 116, 0.15);
              transform: translateY(-1px);
            }
            .hero-cta-btn-video {
              background-color: #f0f9ff;
              color: #0071ba;
              border: 1px solid #bae6fd;
              padding: 0.85rem 1.25rem;
              font-size: 0.92rem;
              font-weight: 700;
              border-radius: 8px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.45rem;
              min-height: 48px;
              text-decoration: none;
              transition: all 0.15s ease;
            }
            .hero-cta-btn-video:hover {
              background-color: #e0f2fe;
              color: #005a96;
              border-color: #7dd3fc;
              box-shadow: 0 2px 8px rgba(0, 113, 186, 0.12);
              transform: translateY(-1px);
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
                  fontSize: '0.82rem',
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
                  <span>35+ Years Combined Industrial Experience • ISO 9001:2015</span>
                </span>
              </div>

              {/* Main Headline (Optimized H1 for SEO with Archery Technocrats brand & target keywords) */}
              <motion.h1 
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                style={{
                  fontSize: 'clamp(2.1rem, 3.4vw, 3.4rem)',
                  fontWeight: 900,
                  lineHeight: 1.15,
                  letterSpacing: '-0.025em',
                  color: '#0f172a',
                  marginBottom: '1.25rem',
                  fontFamily: 'var(--font-display)'
                }}
              >
                <span style={{
                  display: 'block',
                  fontSize: 'clamp(1rem, 1.4vw, 1.25rem)',
                  fontWeight: 800,
                  color: '#0071ba',
                  marginBottom: '0.35rem'
                }}>
                  Archery Technocrats
                </span>
                Factory Automation That <span style={{ color: '#0071ba', background: 'linear-gradient(135deg, #0071ba 0%, #0284c7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Actually Works</span> on the Shop Floor.
              </motion.h1>

              {/* Sub-headline */}
              <motion.p 
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 }}
                style={{
                  fontSize: 'clamp(0.92rem, 1.15vw, 1.08rem)',
                  color: '#475569',
                  lineHeight: 1.62,
                  maxWidth: '680px',
                  marginBottom: '1.75rem'
                }}
              >
                We build warehouse management software, RFID tracking portals, and inline vision systems that connect straight to your SAP or Oracle ERP. Built, installed, and supported by engineers who understand Indian plant realities.
              </motion.p>

              {/* Action CTAs */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem', marginBottom: '1.85rem' }}
              >
                {/* Primary CTA with 21st.dev GlowEffect aura & Magnetic pull */}
                <div style={{ position: 'relative', display: 'inline-flex' }}>
                  <GlowEffect colors={['#29A6E8', '#0071ba', '#38bdf8', '#0284c7']} mode="breathe" blur="soft" duration={4} scale={1.12} />
                  <MagneticButton
                    onClick={() => openDemoModal({ mode: 'engineer', solution: 'Plant Engineering Consultation', notes: 'Initiated from Homepage Hero' })}
                    className="hero-cta-btn-primary"
                    style={{ position: 'relative', zIndex: 1 }}
                  >
                    <PhoneCall size={18} />
                    <span>Talk to an Automation Engineer</span>
                  </MagneticButton>
                </div>

                <MagneticButton
                  onClick={() => openDemoModal({ mode: 'demo', solution: 'Plant Feasibility Walkthrough', notes: 'Initiated from Hero secondary button' })}
                  className="hero-cta-btn-secondary"
                >
                  <span>Schedule Plant Walkthrough</span>
                </MagneticButton>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDownloadBrochure}
                  className="hero-cta-btn-download"
                  title="Download ATPL Smart Factory Product & Engineering Overview PDF"
                >
                  <Download size={16} />
                  <span>Overview PDF</span>
                </motion.button>

                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://www.youtube.com/watch?v=4urwO-BZy08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-cta-btn-video"
                  title="Watch ATPL Corporate Overview Video on YouTube"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  <span>Watch Video</span>
                </motion.a>
              </motion.div>

              {/* Key practical facts strip */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.35 }}
                style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.35rem', fontSize: '0.84rem', color: '#475569' }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={16} color="#0071ba" /> Live Two-Way SAP & Oracle Sync
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={16} color="#0071ba" /> Rollouts in 2 to 4 Weeks
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={16} color="#0071ba" /> 4-Hour On-Site Support SLA in South India
                </span>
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
            TRUSTED BY 250+ ENTERPRISE MANUFACTURING PLANTS &amp; SUPPLY CHAIN HUBS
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
          padding: '4.5rem 0',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0'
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
              END-TO-END SMART FACTORY STACK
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
              Explore our specialized software suites, rugged AIDC hardware, industry blueprints, and OEM technology alliances.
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
                {[
                  'General Manufacturing & RFID',
                  'Automotive & EV Gigafactory',
                  'Pharmaceuticals & 21 CFR Part 11'
                ][activeTestimonialIdx]}
              </span>

              <div style={{ display: 'flex', gap: '0.25rem', color: '#f59e0b' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="#f59e0b" stroke="none" />
                ))}
              </div>
            </div>

            {/* Quote with AnimatePresence */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonialIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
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
                  {[
                    `"My experience with ATPL is wonderful. The service and products are of high standards at great prices. The sales reps are some of the best in the business. As a first time customer all my needs were met and we now have great tags for our products. I look forward to placing my next order and working with ATPL for years to come."`,
                    `"ATPL integrated high-speed 2D DataMatrix DPM imagers and inline AI pokayoke inspection across our EV battery cell-to-pack line. We achieved 100% verification at 60 units/hour takt time with zero assembly fitment escapes."`,
                    `"Deploying Perfect Trace™ across our 4 high-speed packaging lines gave us end-to-end parent-child serialization compliant with US-FDA DSCSA and DGFT export mandates. The offline handheld validation was flawless."`
                  ][activeTestimonialIdx]}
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
                    {['MV', 'OE', 'RC'][activeTestimonialIdx]}
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ color: '#0f172a', fontWeight: 800, fontSize: '1.1rem' }}>
                      {[
                        'Mr. Vinayagam',
                        'Operations & QA Lead',
                        'VP Regulatory Compliance'
                      ][activeTestimonialIdx]}
                    </div>
                    <div style={{ color: '#0071ba', fontSize: '0.85rem', fontWeight: 600 }}>
                      {[
                        'Senior Consultant, Industrial Manufacturing & RFID',
                        'Tier-1 Supplier to Leading EV 2-Wheeler Gigafactory',
                        'Global Formulations Exporter (US-FDA DSCSA & EU-FMD)'
                      ][activeTestimonialIdx]}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Carousel Nav Buttons & Dots */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
              <button
                onClick={() => setActiveTestimonialIdx(prev => (prev === 0 ? 2 : prev - 1))}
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
        </div>
      </section>

      {/* =========================================================================
          6. FINAL CALL TO ACTION (21st.dev GlowEffect & Magnetic Button)
         ========================================================================= */}
      <section style={{
        backgroundColor: '#f8fafc',
        padding: '4.5rem 0',
        color: '#0f172a',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ maxWidth: '820px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.75rem)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.025em', marginBottom: '1rem', lineHeight: 1.2 }}>
            Have a Bottleneck on Your Line? Let’s Walk Your Floor.
          </h2>

          <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: 1.65, marginBottom: '2.25rem' }}>
            Invite an ATPL systems engineer to review your dispatch dock, packing line, or warehouse layout. We will give you a practical assessment of where automation makes sense — and where it doesn't.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '1.25rem' }}>
            {/* Luminous Magnetic Button */}
            <div style={{ position: 'relative', display: 'inline-flex' }}>
              <GlowEffect colors={['#29A6E8', '#0071ba', '#38bdf8', '#0284c7']} mode="breathe" blur="soft" duration={4} scale={1.15} />
              <MagneticButton
                onClick={() => openDemoModal({ mode: 'engineer', solution: 'Plant Walkthrough Audit', notes: 'Initiated from Final CTA' })}
                style={{
                  backgroundColor: '#0071ba',
                  color: '#ffffff',
                  border: 'none',
                  padding: '1rem 2.2rem',
                  fontSize: '1rem',
                  fontWeight: 700,
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 6px 20px rgba(0, 113, 186, 0.35)',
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
                backgroundColor: '#ffffff',
                color: '#0f172a',
                border: '1.5px solid #cbd5e1',
                padding: '1rem 2rem',
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
                textDecoration: 'none'
              }}
            >
              <PhoneCall size={17} color="#0071ba" />
              <span>Contact Chennai HQ</span>
            </MagneticButton>
          </div>
        </div>
      </section>

    </div>
  );
};
