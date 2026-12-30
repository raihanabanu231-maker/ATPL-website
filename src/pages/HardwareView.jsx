import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, Cpu } from 'lucide-react';
import { HardwareExplorer } from '../components/hardware/HardwareExplorer';
import { BentoCard } from '../components/ui/bento-card';
import { HowBuyingWorksSection } from '../components/sections/EnterpriseTrustSections';

export const HardwareView = () => {
  const { openDemoModal } = useApp();

  useEffect(() => {
    if (typeof window !== 'undefined' && !window.location.hash) {
      window.scrollTo(0, 0);
      window.lenis?.scrollTo(0, { immediate: true });
    }
  }, []);

  return (
    <div
      id="hardware"
      className="section"
      style={{
        paddingTop: 'clamp(1.5rem, 3.5vw, 3.5rem)',
        paddingBottom: 'clamp(3rem, 5vw, 6rem)',
        backgroundColor: 'transparent',
        position: 'relative'
      }}
    >
      <div className="container" style={{ maxWidth: '1360px', margin: '0 auto', padding: '0 clamp(0.85rem, 2.5vw, 2.5rem)' }}>

        {/* =========================================================================
            1. PAGE HERO & SEO H1
           ========================================================================= */}
        <div style={{ textAlign: 'center', maxWidth: '920px', margin: '0 auto clamp(1rem, 2.5vw, 1.75rem) auto' }}>
          <h1 style={{
            fontSize: 'clamp(1.75rem, 4.4vw, 3.25rem)',
            fontWeight: 900,
            color: '#0f172a',
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
            margin: '0 0 0.75rem 0',
            fontFamily: 'var(--font-display, Inter, sans-serif)'
          }}>
            Enterprise AIDC, Barcode &amp; <span style={{ color: '#0071ba' }}>RFID Hardware Solutions</span>
          </h1>

          <h2 style={{
            fontSize: 'clamp(1.02rem, 1.8vw, 1.35rem)',
            fontWeight: 700,
            color: '#1e293b',
            lineHeight: 1.4,
            margin: '0 auto 0.75rem auto',
            maxWidth: '820px'
          }}>
            Industrial hardware for accurate identification, real-time tracking and connected operations.
          </h2>

          <p style={{
            fontSize: 'clamp(0.92rem, 1.15vw, 1.05rem)',
            color: '#475569',
            lineHeight: 1.65,
            margin: '0 auto 1.35rem auto',
            maxWidth: '840px'
          }}>
            Archery Technocrats (ATPL) supplies enterprise AIDC hardware and industrial identification solutions for manufacturing, warehousing, logistics and field operations. Our portfolio spans barcode scanners, industrial printers, rugged mobile computers, RFID readers and tags, machine vision systems, direct part marking equipment and connected shop-floor devices — backed by OEM partnerships with Zebra, Brady (formerly Honeywell), Datalogic, TSC Printronix and other global leaders. Whether you're deploying handheld scanners on a shop floor or Zone-rated mobile computers in a hazardous area, our team helps you identify the right hardware for your application, operating environment and integration requirements.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            <a
              href="#hardware-video-matrix"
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
              <span>Explore Hardware</span>
              <ArrowRight size={16} />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                openDemoModal({ mode: 'hardware', solution: 'Hardware Quotation Request', notes: 'Initiated from Hardware Hero' });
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
              <span>Request a Quotation</span>
            </a>
          </div>
        </div>

        {/* =========================================================================
            2. INTERACTIVE CATEGORY -> SUB-TYPE -> BRAND -> MODEL EXPLORER
           ========================================================================= */}
        <div id="hardware-video-matrix">
          <HardwareExplorer />
        </div>


      </div>

      <div style={{ marginTop: '3.5rem' }}>
        <HowBuyingWorksSection />
      </div>

      {/* Closing Call-to-Action */}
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
            Need Help Selecting the Right Industrial Hardware?
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '1.02rem', lineHeight: 1.65, margin: '0 0 1.75rem 0' }}>
            Tell us about your application, environment and operational requirements. Our team can help shortlist suitable barcode, RFID, mobile computing, printing and industrial identification hardware for your business.
          </p>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              openDemoModal({ mode: 'hardware', solution: 'Hardware Specialist Consultation', notes: 'Initiated from Hardware Closing CTA' });
            }}
            style={{
              backgroundColor: '#0071ba',
              color: '#ffffff',
              border: '1px solid #38bdf8',
              borderRadius: '10px',
              padding: '0.88rem 1.75rem',
              fontSize: '0.96rem',
              fontWeight: 700,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <span>Enquiry Now</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
};
