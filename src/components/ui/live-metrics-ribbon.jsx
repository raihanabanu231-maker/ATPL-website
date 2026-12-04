import React from 'react';
import { motion } from 'framer-motion';
import { NumberTicker } from './number-ticker';
import { SpotlightCard } from './spotlight-card';
import { ShieldCheck, Activity, Zap, Cpu, Award, CheckCircle2 } from 'lucide-react';
import { ATPL_STATS } from '../../config/stats';

export function LiveMetricsRibbon() {
  // CONTENT_TODO: Confirm plant count (200+ vs 250+) and attach evidence for 99.98% / <8ms / "Live Verified"
  const metrics = [
    {
      value: ATPL_STATS.years.value,
      suffix: '+',
      label: ATPL_STATS.years.label,
      subtext: 'Founder & engineering leadership in industrial AIDC',
      icon: Award,
      color: '#0071ba'
    },
    {
      value: ATPL_STATS.plants.value,
      suffix: '+',
      label: ATPL_STATS.plants.label,
      subtext: 'Ola, Pegatron, Hero, Motherson, Sun Pharma',
      icon: Cpu,
      color: '#0284c7'
    },
    {
      value: ATPL_STATS.uptime.value,
      suffix: '%',
      decimalPlaces: 2,
      label: 'DPM Read Accuracy',
      subtext: 'Curved metal, reflective cast & EV battery cells',
      icon: ShieldCheck,
      color: '#059669'
    },
    {
      value: ATPL_STATS.latency.visionMs,
      prefix: '< ',
      suffix: 'ms',
      label: 'Vision Inspection Takt',
      subtext: 'Sub-second AI pokayoke inspection benchmark',
      icon: Zap,
      color: '#7c3aed'
    }
  ];

  return (
    <div style={{
      width: '100%',
      position: 'relative',
      padding: '2.75rem 0 3.25rem 0',
      background: 'linear-gradient(180deg, #e7f0fa 0%, #f1f6fc 55%, #ffffff 100%)',
      backgroundImage: 'radial-gradient(rgba(0, 113, 186, 0.08) 1px, transparent 1px), linear-gradient(180deg, #e7f0fa 0%, #f1f6fc 55%, #ffffff 100%)',
      backgroundSize: '26px 26px, 100% 100%',
      borderTop: '1px solid rgba(0, 113, 186, 0.16)',
      borderBottom: '1px solid rgba(0, 113, 186, 0.14)',
      overflow: 'hidden'
    }}>
      {/* Background Ambient Lighting */}
      <div 
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70%',
          height: '100%',
          background: 'radial-gradient(ellipse at center, rgba(41, 166, 232, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <div className="container" style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 clamp(1rem, 2vw, 2.5rem)', position: 'relative', zIndex: 1 }}>
        
        {/* Header Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
            <span style={{ position: 'relative', display: 'flex', width: '10px', height: '10px' }}>
              <span style={{
                position: 'absolute',
                display: 'inline-flex',
                height: '100%',
                width: '100%',
                borderRadius: '9999px',
                backgroundColor: '#10b981',
                opacity: 0.75,
                animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite'
              }} />
              <span style={{
                position: 'relative',
                display: 'inline-flex',
                borderRadius: '9999px',
                height: '10px',
                width: '10px',
                backgroundColor: '#10b981'
              }} />
            </span>
            <span style={{
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#0071ba',
              fontFamily: 'var(--font-mono, monospace)'
            }}>
              VERIFIED ATPL DEPLOYMENT FOOTPRINT
            </span>
          </div>

          <div style={{
            fontSize: '0.76rem',
            color: '#475569',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontFamily: 'var(--font-mono, monospace)'
          }}>
            <Activity size={13} color="#0071ba" />
            <span>SAP S/4HANA &amp; Oracle ERP Integrated</span>
          </div>
        </div>

        {/* 4 Spotlight Metric Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem'
        }}>
          {metrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <SpotlightCard
                key={idx}
                spotlightColor="rgba(41, 166, 232, 0.15)"
                borderColor="rgba(0, 113, 186, 0.15)"
                backgroundColor="#ffffff"
                style={{
                  padding: '1.65rem 1.45rem',
                  borderRadius: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '175px',
                  boxShadow: '0 8px 24px rgba(0, 113, 186, 0.06)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      backgroundColor: `${m.color}15`,
                      border: `1px solid ${m.color}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon size={19} color={m.color === '#00f0ff' ? '#0071ba' : m.color} />
                    </div>

                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: m.color === '#00f0ff' ? '#0071ba' : m.color,
                      backgroundColor: `${m.color}12`,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '999px',
                      border: `1px solid ${m.color}30`
                    }}>
                      {/* CONTENT_TODO: Replace "Live Verified" with factual metric source/scope */}
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: m.color === '#00f0ff' ? '#0071ba' : m.color }} />
                      <span>Live Verified</span>
                    </div>
                  </div>

                  {/* Animated Big Number */}
                  <div style={{
                    fontSize: 'clamp(2.1rem, 3.2vw, 2.75rem)',
                    fontWeight: 900,
                    color: '#0f172a',
                    lineHeight: 1.1,
                    marginBottom: '0.35rem',
                    fontFamily: 'var(--font-display, Inter, sans-serif)'
                  }}>
                    <NumberTicker
                      value={m.value}
                      prefix={m.prefix || ''}
                      suffix={m.suffix || ''}
                      decimalPlaces={m.decimalPlaces || 0}
                      delay={idx * 0.15}
                    />
                  </div>

                  <div style={{
                    fontSize: '0.94rem',
                    fontWeight: 800,
                    color: '#0071ba',
                    marginBottom: '0.35rem'
                  }}>
                    {m.label}
                  </div>
                </div>

                <div style={{
                  fontSize: '0.78rem',
                  color: '#475569',
                  lineHeight: 1.45,
                  borderTop: '1px solid rgba(0, 113, 186, 0.08)',
                  paddingTop: '0.65rem',
                  marginTop: '0.65rem'
                }}>
                  {m.subtext}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}

