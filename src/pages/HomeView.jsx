import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Editable } from '../components/editor/Editable';
import { FactoryBlueprintMap } from '../components/sections/FactoryBlueprintMap';
import { HomeBlogSection } from '../components/sections/HomeBlogSection';
import { ExplorePlatformsSection } from '../components/sections/ExplorePlatformsSection';
import { AuthenticClientsMarquee } from '../components/shared/ClientBrandLogos';
import { MadeInIndiaSection } from '../components/sections/MadeInIndiaSection';
import { Archie3DRobotSection } from '../components/sections/Archie3DRobotSection';
import { MagneticButton } from '../components/ui/magnetic-button';
import { LiveMetricsRibbon } from '../components/ui/live-metrics-ribbon';
import { ATPL_STATS } from '../config/stats';
import { CertificationsAndSlaSection } from '../components/sections/EnterpriseTrustSections';
import { PhoneCall, ArrowRight } from 'lucide-react';

export const HomeView = () => {
  const { openDemoModal, setCurrentView } = useApp();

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
          paddingTop: 'clamp(1.25rem, 2.5vh, 2.25rem)',
          paddingBottom: 'clamp(1.25rem, 2.5vh, 2.25rem)',
          borderBottom: '1px solid rgba(0, 113, 186, 0.16)',
          overflow: 'hidden',
          boxSizing: 'border-box'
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

        <div style={{ width: '100%', maxWidth: 'none', margin: '0 auto', position: 'relative', zIndex: 1, padding: '0 clamp(14px, 2vw, 32px)', boxSizing: 'border-box' }}>
          <style>{`
            .hero-master-split-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 1.25rem;
              align-items: center;
            }
            @media (min-width: 1080px) {
              #hero-split-master {
                min-height: calc(100dvh - 72px);
                display: flex;
                align-items: center;
                padding-top: clamp(1rem, 2vh, 2rem) !important;
                padding-bottom: clamp(1rem, 2vh, 2rem) !important;
              }
              .hero-master-split-grid {
                grid-template-columns: minmax(440px, 0.9fr) minmax(580px, 1.15fr);
                gap: clamp(1.75rem, 3vw, 4rem);
              }
              .hero-split-right-panel .hud-embedded-wrap {
                max-width: min(100%, calc((100dvh - 165px) * 1.7778));
                margin-left: auto;
                width: 100%;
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
              <div style={{ marginBottom: 'clamp(0.65rem, 1.4vh, 1rem)' }}>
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
                  <Editable id="home.hero.badge">ISO 9001:2015 Certified | Industrial AIDC &amp; Automation Solutions</Editable>
                </span>
              </div>

              {/* Main Headline (Optimized H1 for SEO with target keywords) */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                style={{
                  fontSize: 'clamp(1.95rem, min(3.4vw, 5.4vh), 3.45rem)',
                  fontWeight: 900,
                  lineHeight: 1.09,
                  letterSpacing: '-0.03em',
                  color: '#0f172a',
                  marginBottom: 'clamp(0.75rem, 1.5vh, 1.15rem)',
                  fontFamily: 'var(--font-display)'
                }}
              >
                <Editable id="home.hero.title">Connecting Hardware, Software &amp; Industrial Automation</Editable>{' '}<Editable id="home.hero.title2" style={{ color: '#0071ba', background: 'linear-gradient(135deg, #0071ba 0%, #0284c7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>for Smarter Operations.</Editable>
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
                  maxWidth: '640px',
                  marginBottom: 'clamp(1rem, 2.2vh, 1.75rem)'
                }}
              >
                <Editable id="home.hero.sub" multiline>Archery Technocrats delivers integrated AIDC hardware, RFID systems, barcode solutions and enterprise software to streamline manufacturing, warehousing and business operations.</Editable>
              </motion.p>

              {/* Action CTAs: Clean side-by-side Primary + Secondary */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.5rem' }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
                  <a
                    href="/software"
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentView('software');
                    }}
                    className="hero-cta-btn-primary"
                    style={{ position: 'relative', zIndex: 1, padding: '0.8rem 1.35rem', fontSize: '0.92rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    <span>Explore Our Solutions</span>
                    <ArrowRight size={16} />
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      openDemoModal({ mode: 'enquiry', solution: 'Home Hero Enquiry', notes: 'Initiated from Homepage Hero' });
                    }}
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      padding: '0.78rem 1.3rem',
                      fontSize: '0.92rem',
                      fontWeight: 700,
                      borderRadius: '10px',
                      border: '1.5px solid #cbd5e1',
                      backgroundColor: '#ffffff',
                      color: '#0f172a',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <PhoneCall size={15} color="#0071ba" />
                    <span>Enquire Now</span>
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column: Interactive Factory Blueprint Tour */}
            <div className="hero-split-right-panel" style={{ width: '100%', minWidth: 0 }}>
              <FactoryBlueprintMap embedded={true} />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          1B. OUR BLOG SECTION (FROM ATPL-BLOG)
         ========================================================================= */}
      <HomeBlogSection />

      {/* =========================================================================
          2. HARDWARE & SOFTWARE EXPLORE SECTION
         ========================================================================= */}
      <ExplorePlatformsSection />

      {/* =========================================================================
          3. REAL-TIME TELEMETRY & PRODUCTION METRICS RIBBON (21st.dev Animated Live Counter)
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
            TRUSTED BY INDUSTRY LEADERS ACROSS MANUFACTURING &amp; SUPPLY CHAINS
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

      <CertificationsAndSlaSection />

      {/* =========================================================================
          6. FINAL CALL TO ACTION (Executive Midnight Sapphire Banner)
         ========================================================================= */}
      <section style={{
        backgroundColor: '#071326',
        backgroundImage: 'radial-gradient(circle at 18% 20%, rgba(14, 165, 233, 0.22) 0%, transparent 45%), radial-gradient(circle at 84% 78%, rgba(0, 113, 186, 0.28) 0%, transparent 48%), linear-gradient(135deg, #061021 0%, #0b1d3a 55%, #0e264a 100%)',
        padding: '3.5rem 1rem',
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
            <Editable id="home.have-a-bottleneck-on-444d23">Looking to Improve Your Industrial Operations?</Editable>
          </h2>

          <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.65, marginBottom: '2.25rem' }}>
            <Editable id="home.invite-an-atpl-systems-46ebd4" multiline>From AIDC hardware and RFID systems to enterprise software and industrial automation, our team can help you identify the right technology solutions for your business. Let&apos;s discuss your requirements.</Editable>
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '1.25rem' }}>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                openDemoModal({ mode: 'enquiry', solution: 'Home Final CTA Enquiry', notes: 'Initiated from Final CTA' });
              }}
              style={{
                backgroundColor: '#0071ba',
                color: '#ffffff',
                border: '1px solid #38bdf8',
                padding: '1rem 2.2rem',
                fontSize: '1rem',
                fontWeight: 700,
                borderRadius: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 8px 24px rgba(0, 113, 186, 0.4)',
                textDecoration: 'none'
              }}
            >
              <PhoneCall size={17} color="#ffffff" />
              <span>Talk to Our Solutions Team</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
