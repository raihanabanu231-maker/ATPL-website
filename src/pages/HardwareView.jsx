import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, Cpu } from 'lucide-react';
import { HardwareVideoMatrixGrid } from '../components/hardware/HardwareVideoMatrixGrid';
import { BentoCard } from '../components/ui/bento-card';
import { HowBuyingWorksSection } from '../components/sections/EnterpriseTrustSections';

export const HardwareView = () => {
  const { openDemoModal } = useApp();

  return (
    <div
      id="hardware"
      className="section"
      style={{
        paddingTop: 'clamp(2.5rem, 4vw, 3.5rem)',
        paddingBottom: '6rem',
        backgroundColor: 'transparent',
        position: 'relative'
      }}
    >
      <div className="container" style={{ maxWidth: '1360px', margin: '0 auto', padding: '0 clamp(1rem, 2.5vw, 2.5rem)' }}>

        {/* =========================================================================
            1. PAGE HERO & SEO H1
           ========================================================================= */}
        <div style={{ textAlign: 'center', maxWidth: '920px', margin: '0 auto 1.75rem auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            backgroundColor: '#eff6ff',
            border: '1px solid #bfdbfe',
            color: '#0071ba',
            padding: '0.35rem 1rem',
            borderRadius: '999px',
            fontSize: '0.78rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: '1rem'
          }}>
            <Cpu size={14} color="#0071ba" />
            <span>Enterprise Industrial AIDC &amp; RAIN RFID Systems</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.2rem, 4.4vw, 3.4rem)',
            fontWeight: 900,
            color: '#0f172a',
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
            margin: '0 0 1rem 0',
            fontFamily: 'var(--font-display, Inter, sans-serif)'
          }}>
            Enterprise AIDC, Barcode &amp; <span style={{ color: '#0071ba' }}>RAIN RFID Hardware</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 1.25vw, 1.15rem)',
            color: '#475569',
            lineHeight: 1.65,
            margin: '0 auto 1.35rem auto',
            maxWidth: '760px'
          }}>
            ATPL-engineered portals, DPM vision imagers, and certified Honeywell, Zebra, HID Fargo, and Bradma industrial gear ready for your ERP.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {[
              '20+ Studio Turntables',
              '60 FPS Slow-Motion',
              'Drop-Tested IP68 Hardware',
              '<4-Hr Guaranteed Spare Dispatch'
            ].map((chip, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '11.5px',
                  fontWeight: 700,
                  color: '#0f172a',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid #e2e8f0',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#0071ba' }} />
                <span>{chip}</span>
              </span>
            ))}
          </div>
        </div>

        {/* =========================================================================
            2. AUTHENTIC 360° HARDWARE VIDEO MATRIX & INTERACTIVE FILTERABLE GRID
           ========================================================================= */}
        <div id="hardware-video-matrix">
          <HardwareVideoMatrixGrid hideHeader={true} />
        </div>


      </div>

      <div style={{ marginTop: '3.5rem' }}>
        <HowBuyingWorksSection />
      </div>
    </div>
  );
};
