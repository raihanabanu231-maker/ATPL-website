import React from 'react';
import { AtplLogo } from './AtplLogo';

/**
 * Branded ATPL Loading Page used for both initial boot and lazy route transitions.
 */
export const AtplLoadingPage = ({
  fullScreen = false,
  fadingOut = false,
  statusText = 'Loading Industrial Automation & AIDC Systems…'
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Archery Technocrats"
      style={{
        ...(fullScreen
          ? {
              position: 'fixed',
              inset: 0,
              zIndex: 999999
            }
          : {
              minHeight: '64vh',
              width: '100%'
            }),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.25rem',
        backgroundColor: '#eff6ff',
        backgroundImage:
          'radial-gradient(rgba(0, 113, 186, 0.12) 1px, transparent 1px), linear-gradient(135deg, #e9f3ff 0%, #f6faff 50%, #edf4fc 100%)',
        backgroundSize: '28px 28px, 100% 100%',
        opacity: fadingOut ? 0 : 1,
        pointerEvents: fadingOut ? 'none' : 'auto',
        transition: 'opacity 0.32s ease'
      }}
    >
      <style>{`
        @keyframes atplOrbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes atplOrbitSpinRev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes atplSweepBar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(240%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .atpl-loader-ring, .atpl-loader-ring-rev, .atpl-loader-bar {
            animation: none !important;
          }
        }
      `}</style>

      {/* Animated Orbital Emblem */}
      <div
        style={{
          position: 'relative',
          width: '104px',
          height: '104px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.35rem'
        }}
      >
        <div
          className="atpl-loader-ring"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '2.5px solid rgba(0, 113, 186, 0.14)',
            borderTopColor: '#0071ba',
            borderRightColor: '#38bdf8',
            animation: 'atplOrbitSpin 1.15s linear infinite'
          }}
        />
        <div
          className="atpl-loader-ring-rev"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '10px',
            borderRadius: '50%',
            border: '2px dashed rgba(232, 88, 116, 0.35)',
            borderBottomColor: '#E85874',
            animation: 'atplOrbitSpinRev 2.2s linear infinite'
          }}
        />
        <div
          style={{
            width: '66px',
            height: '66px',
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            border: '1px solid #dbeafe',
            boxShadow: '0 10px 26px rgba(0, 113, 186, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <AtplLogo size={42} showText={false} />
        </div>
      </div>

      {/* Brand Wordmark */}
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <div
          style={{
            fontFamily: 'var(--font-display, sans-serif)',
            fontSize: 'clamp(1.15rem, 2.2vw, 1.45rem)',
            fontWeight: 900,
            letterSpacing: '0.03em',
            color: '#0f172a',
            textTransform: 'uppercase'
          }}
        >
          ARCHERY TECHNOCRATS
        </div>
        <div
          style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            letterSpacing: '0.22em',
            color: '#E85874',
            textTransform: 'uppercase',
            marginTop: '0.2rem'
          }}
        >
          TARGET PERFECTION
        </div>
      </div>

      {/* Progress Bar */}
      <div
        style={{
          width: 'min(240px, 72vw)',
          height: '4px',
          borderRadius: '999px',
          backgroundColor: '#dbeafe',
          overflow: 'hidden',
          marginBottom: '0.75rem'
        }}
      >
        <div
          className="atpl-loader-bar"
          style={{
            width: '44%',
            height: '100%',
            borderRadius: '999px',
            background: 'linear-gradient(90deg, #0071ba, #38bdf8, #0071ba)',
            animation: 'atplSweepBar 1.05s ease-in-out infinite'
          }}
        />
      </div>

      <p
        style={{
          margin: 0,
          fontSize: '0.82rem',
          fontWeight: 600,
          color: '#475569',
          textAlign: 'center'
        }}
      >
        {statusText}
      </p>
    </div>
  );
};
