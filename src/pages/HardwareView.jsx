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
            fontSize: 'clamp(1.75rem, 4.4vw, 3.4rem)',
            fontWeight: 900,
            color: '#0f172a',
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
            margin: '0 0 0.75rem 0',
            fontFamily: 'var(--font-display, Inter, sans-serif)'
          }}>
            Enterprise AIDC, Barcode &amp; <span style={{ color: '#0071ba' }}>RFID Hardware</span>
          </h1>

          <p style={{
            fontSize: 'clamp(0.92rem, 1.25vw, 1.15rem)',
            color: '#475569',
            lineHeight: 1.6,
            margin: '0 auto 1rem auto',
            maxWidth: '760px'
          }}>
            ATPL-engineered portals, DPM vision imagers, and certified Honeywell, Zebra, HID Fargo, and Bradma industrial gear ready for your ERP.
          </p>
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
