import React from 'react';
import { Globe2 } from 'lucide-react';

export const MadeInIndiaSection = () => {
  return (
    <section 
      style={{
        position: 'relative',
        backgroundColor: '#071326',
        background: 'radial-gradient(circle at 20% 25%, rgba(14, 165, 233, 0.22) 0%, transparent 48%), radial-gradient(circle at 82% 75%, rgba(0, 113, 186, 0.28) 0%, transparent 50%), linear-gradient(135deg, #061021 0%, #0b1c36 52%, #0f284e 100%)',
        color: '#f8fafc',
        padding: '3.25rem 1.5rem',
        overflow: 'hidden',
        borderTop: '1px solid rgba(56, 189, 248, 0.22)',
        borderBottom: '1px solid rgba(56, 189, 248, 0.22)'
      }}
    >
      {/* Background Volumetric Glows */}
      <div 
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '75%',
          height: '450px',
          background: 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.16) 0%, rgba(0, 113, 186, 0.08) 45%, transparent 72%)',
          filter: 'blur(55px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      {/* Industrial Blueprint & Circuit Mesh Background (Proprietary ATPL Engineering Motif) */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.2,
          zIndex: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(56, 189, 248, 0.25) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.25) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 82%)'
        }}
        aria-hidden="true"
      />

      <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '1320px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto' }}>
          
          {/* Authentic National Industrial Pride Micro-Badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              backgroundColor: 'rgba(56, 189, 248, 0.12)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              padding: '0.35rem 0.85rem',
              borderRadius: '999px',
              fontSize: 'clamp(0.7rem, 2.7vw, 0.8rem)',
              lineHeight: 1.35,
              fontWeight: 700,
              color: '#7dd3fc',
              boxShadow: '0 2px 10px rgba(0, 113, 186, 0.2)'
            }}>
              <Globe2 size={13} color="#38bdf8" />
              <span>INDUSTRIAL TECHNOLOGY | ENGINEERING | INNOVATION</span>
            </span>
          </div>

          <h2 style={{
            fontSize: 'clamp(2.3rem, 4.5vw, 3.6rem)',
            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            color: '#ffffff',
            margin: '0 0 1.25rem 0',
            fontFamily: 'var(--font-display, Inter, sans-serif)'
          }}>
            Engineered in India.<br />
            <span style={{ color: '#38bdf8', background: 'linear-gradient(135deg, #38bdf8 0%, #60a5fa 50%, #93c5fd 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Empowering Industries Worldwide.</span>
          </h2>

          <p style={{ color: '#cbd5e1', fontSize: '1.02rem', lineHeight: 1.65, maxWidth: '680px', margin: '0 auto 1.5rem auto' }}>
            Combining industrial hardware, intelligent software and automation technologies to help businesses build connected, efficient and future-ready operations.
          </p>

          {/* Electric Cyan & Royal Accent Sheen Line */}
          <div style={{
            width: '64px',
            height: '3.5px',
            background: 'linear-gradient(90deg, #38bdf8 0%, #0071ba 100%)',
            borderRadius: '999px',
            margin: '0 auto'
          }} />

        </div>

      </div>
    </section>
  );
};
