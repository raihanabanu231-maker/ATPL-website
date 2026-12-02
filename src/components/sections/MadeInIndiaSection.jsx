import React from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, Globe2, Building2, Cpu, Factory, Layers, Headphones } from 'lucide-react';
import { MagneticButton } from '../ui/magnetic-button';
import { GlowEffect } from '../ui/glow-effect';

export const MadeInIndiaSection = () => {
  const { setCurrentView } = useApp();

  const pillars = [
    {
      icon: Building2,
      tag: 'HQ & Demo Hub',
      title: 'Chennai TIDEL Park',
      subtext: 'Solution architecture & executive demo lab',
      color: '#38bdf8'
    },
    {
      icon: Cpu,
      tag: 'R&D Center',
      title: 'Madurai TCE-TBI',
      subtext: 'AI/ML vision, IIoT firmware & SaaS engineering',
      color: '#60a5fa'
    },
    {
      icon: Factory,
      tag: 'Plant Hubs',
      title: 'Hosur, Pune & BLR',
      subtext: 'Staged hardware assembly & line commissioning',
      color: '#34d399'
    },
    {
      icon: Layers,
      tag: 'Software Stack',
      title: '9 In-House Suites',
      subtext: 'Native two-way SAP S/4HANA & Oracle sync',
      color: '#a78bfa'
    },
    {
      icon: Headphones,
      tag: 'Field Response',
      title: '4-Hour On-Site SLA',
      subtext: 'Rapid engineer dispatch across South India',
      color: '#fb7185'
    }
  ];

  const handleLearnMore = () => {
    setCurrentView('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section 
      style={{
        position: 'relative',
        backgroundColor: '#071326',
        background: 'radial-gradient(circle at 20% 25%, rgba(14, 165, 233, 0.22) 0%, transparent 48%), radial-gradient(circle at 82% 75%, rgba(0, 113, 186, 0.28) 0%, transparent 50%), linear-gradient(135deg, #061021 0%, #0b1c36 52%, #0f284e 100%)',
        color: '#f8fafc',
        padding: '5.5rem 1.5rem',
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
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 3.5rem auto' }}>
          
          {/* Authentic National Industrial Pride Micro-Badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              backgroundColor: 'rgba(56, 189, 248, 0.12)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              padding: '0.35rem 0.95rem',
              borderRadius: '999px',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: '#7dd3fc',
              boxShadow: '0 2px 10px rgba(0, 113, 186, 0.2)'
            }}>
              <Globe2 size={13} color="#38bdf8" />
              <span>ATPL Industrial Platform, Domestic R&amp;D, Global Execution</span>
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
            Made in India.<br />
            <span style={{ color: '#38bdf8', background: 'linear-gradient(135deg, #38bdf8 0%, #60a5fa 50%, #93c5fd 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Engineered for the World.</span>
          </h2>

          {/* Electric Cyan & Royal Accent Sheen Line */}
          <div style={{
            width: '64px',
            height: '3.5px',
            background: 'linear-gradient(90deg, #38bdf8 0%, #0071ba 100%)',
            borderRadius: '999px',
            margin: '0 auto 1.5rem auto'
          }} />

          <p style={{
            fontSize: 'clamp(1rem, 1.2vw, 1.12rem)',
            color: '#cbd5e1',
            lineHeight: 1.65,
            maxWidth: '680px',
            margin: '0 auto'
          }}>
            Conceived, coded, and assembled across our Chennai headquarters and Madurai R&amp;D engineering labs — powering shopfloors, EV gigafactories, and sterile pharmaceutical lines across India and global supply chains.
          </p>

        </div>

        {/* =========================================================================
            5-PILLAR ENGINEERING & R&D FOOTPRINT STRIP
           ========================================================================= */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.25rem',
          alignItems: 'stretch',
          marginBottom: '3.25rem'
        }}>
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                style={{
                  textAlign: 'left',
                  padding: '1.4rem 1.25rem',
                  backgroundColor: 'rgba(13, 29, 58, 0.72)',
                  backdropFilter: 'blur(12px)',
                  borderRadius: '16px',
                  boxShadow: '0 10px 28px -10px rgba(2, 6, 23, 0.5)',
                  border: '1px solid rgba(148, 163, 184, 0.22)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.65rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    backgroundColor: `${item.color}22`,
                    border: `1px solid ${item.color}55`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon size={18} color={item.color} />
                  </div>
                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: item.color
                  }}>
                    {item.tag}
                  </span>
                </div>

                <div>
                  <div style={{
                    fontSize: '1.08rem',
                    fontWeight: 800,
                    color: '#ffffff',
                    lineHeight: 1.3,
                    marginBottom: '0.25rem'
                  }}>
                    {item.title}
                  </div>
                  <div style={{
                    fontSize: '0.8rem',
                    color: '#cbd5e1',
                    lineHeight: 1.45
                  }}>
                    {item.subtext}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* =========================================================================
            CTA BUTTON: 21st.dev MagneticButton with Cyan Aura Glow
           ========================================================================= */}
        <div style={{ textAlign: 'center', position: 'relative' }}>
          <div style={{ position: 'relative', display: 'inline-flex' }}>
            <GlowEffect colors={['#29A6E8', '#0071ba', '#38bdf8']} mode="breathe" blur="soft" duration={4} scale={1.12} />
            <MagneticButton
              onClick={handleLearnMore}
              style={{
                backgroundColor: '#0071ba',
                color: '#ffffff',
                border: '1.5px solid #005a96',
                padding: '0.95rem 2.4rem',
                fontSize: '0.88rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                borderRadius: '999px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                boxShadow: '0 8px 24px rgba(0, 113, 186, 0.35)',
                position: 'relative',
                zIndex: 1,
                minHeight: '48px'
              }}
            >
              <span>Explore ATPL Company Heritage</span>
              <ArrowRight size={16} strokeWidth={2.4} />
            </MagneticButton>
          </div>
        </div>

      </div>
    </section>
  );
};
