import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, Cpu, FileText, CheckCircle2 } from 'lucide-react';
import { HardwareVideoMatrixGrid } from '../components/hardware/HardwareVideoMatrixGrid';
import { BentoCard } from '../components/ui/bento-card';
import { ShineBadge } from '../components/ui/shine-badge';
import { MagneticButton } from '../components/ui/magnetic-button';
import { GlowEffect } from '../components/ui/glow-effect';

export const HardwareView = () => {
  const { openDemoModal } = useApp();

  return (
    <div 
      id="hardware"
      className="section" 
      style={{ 
        paddingTop: 'clamp(5.5rem, 8vw, 7.5rem)', 
        paddingBottom: '6rem', 
        backgroundColor: 'transparent',
        position: 'relative'
      }}
    >
      <div className="container" style={{ maxWidth: '1360px', margin: '0 auto', padding: '0 clamp(1rem, 2.5vw, 2.5rem)' }}>
        
        {/* =========================================================================
            1. PAGE HERO & SEO H1 (Audit Fix: Clarity, H1 & Instant Quotation CTA)
           ========================================================================= */}
        <div style={{ textAlign: 'center', maxWidth: '920px', margin: '0 auto 3rem auto' }}>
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
            margin: '0 auto 2rem auto',
            maxWidth: '820px'
          }}>
            Rugged handheld computers, fixed UHF portals, industrial barcode printers, and high-speed DPM machine vision scanners engineered for automotive assembly, sterile pharma packaging, and mega fulfillment hubs.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => openDemoModal({ mode: 'quote', solution: 'Enterprise Hardware RFQ', notes: 'Requesting formal price quotation & SLA for hardware fleet' })}
              style={{
                backgroundColor: '#0071ba',
                color: '#ffffff',
                border: '1px solid #005a96',
                borderRadius: '999px',
                padding: '0.8rem 1.85rem',
                fontSize: '0.92rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 14px rgba(0, 113, 186, 0.28)',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.backgroundColor = '#005a96'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.backgroundColor = '#0071ba'; }}
            >
              <FileText size={16} />
              <span>Request Hardware Quotation (RFQ)</span>
            </button>

            <a
              href="#hardware-video-matrix"
              style={{
                backgroundColor: '#ffffff',
                color: '#0f172a',
                border: '1.5px solid #cbd5e1',
                borderRadius: '999px',
                padding: '0.8rem 1.75rem',
                fontSize: '0.92rem',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#0071ba'; e.currentTarget.style.color = '#0071ba'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.color = '#0f172a'; }}
            >
              <span>Explore 360° Studio Models</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

        {/* =========================================================================
            2. AUTHENTIC 360° HARDWARE VIDEO MATRIX & INTERACTIVE FILTERABLE GRID
           ========================================================================= */}
        <div id="hardware-video-matrix">
          <HardwareVideoMatrixGrid />
        </div>

        {/* =========================================================================
            3. CUSTOM INTEGRATION & CONSUMABLES BANNER (Light Enterprise BentoCard)
           ========================================================================= */}
        <BentoCard
          spotlightColor="rgba(0, 113, 186, 0.08)"
          borderColor="#e2e8f0"
          glowBorderColor="rgba(0, 113, 186, 0.45)"
          bgGradient="linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)"
          style={{ 
            padding: '2.5rem 3rem', 
            marginTop: '3.5rem',
            borderRadius: '20px',
            border: '1.5px solid #e2e8f0',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)'
          }}
        >
          <div style={{
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '2rem', 
            alignItems: 'center'
          }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.6rem' }}>
                <span style={{
                  backgroundColor: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  color: '#0071ba',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '999px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em'
                }}>
                  CERTIFIED INDUSTRIAL SUPPLIES
                </span>
              </div>
              <h3 style={{ fontSize: '1.6rem', color: '#0f172a', marginBottom: '0.5rem', fontWeight: 800 }}>
                Specialized RFID Tags, Barcode Labels &amp; Thermal Ribbons
              </h3>
              <p style={{ color: '#475569', fontSize: '0.94rem', margin: 0, maxWidth: '750px', lineHeight: 1.6 }}>
                We supply ISO/IEC compliant tamper-evident barcode labels, metal-mount UHF RFID tags, chemical-resistant tags for pharma autoclaves, and high-resin thermal transfer ribbons.
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-start', position: 'relative' }}>
              <button
                onClick={() => openDemoModal({ solution: 'Consumables & Labels RFQ', notes: 'Inquiry for specialized RFID tags, labels, and ribbons.' })}
                style={{
                  backgroundColor: '#0071ba',
                  color: '#ffffff',
                  border: '1px solid #005a96',
                  borderRadius: '999px',
                  padding: '0.75rem 1.5rem',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 14px rgba(0, 113, 186, 0.25)',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.backgroundColor = '#005a96'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.backgroundColor = '#0071ba'; }}
              >
                <span>Request Consumables Catalog</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </BentoCard>

      </div>
    </div>
  );
};
