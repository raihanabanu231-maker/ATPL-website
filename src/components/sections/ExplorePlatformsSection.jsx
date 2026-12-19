import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Editable } from '../editor/Editable';

const HEADLINE_WORDS = ['Complete', 'Industrial', 'Solutions.', 'One', 'Technology', 'Partner.'];

const BUTTONS = [
  {
    key: 'hw',
    label: 'Explore Hardware',
    href: '/hardware',
    view: 'hardware',
    modClass: 'atpl-ex-reveal--hw'
  },
  {
    key: 'sw',
    label: 'Explore Software',
    href: '/software',
    view: 'software',
    modClass: 'atpl-ex-reveal--sw'
  }
];

/**
 * Animated Hardware & Software Explore band integrated on the Home page.
 * Matches ATPL's light-grey / dark-mode blueprint canvas, drifting grid, cursor spotlight,
 * corner outline geometry, sequential entrance reveal, and interactive pill buttons.
 */
export const ExplorePlatformsSection = () => {
  const { setCurrentView } = useApp();
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  // Trigger entrance sequence when section enters viewport (or immediately under reduced motion)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95 && rect.bottom >= 0) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMagneticMove = (e) => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !fine) return;

    const wrap = e.currentTarget;
    const rect = wrap.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const moveX = Math.max(-5, Math.min(5, normX * 5));
    const moveY = Math.max(-4, Math.min(4, normY * 4));
    wrap.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0)`;
  };

  const handleMagneticLeave = (e) => {
    e.currentTarget.style.transform = 'translate3d(0, 0, 0)';
  };

  const handlePillClick = (e, view) => {
    e.preventDefault();
    const btn = e.currentTarget;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!reduced) {
      const rect = btn.getBoundingClientRect();
      const hasPointer = e.clientX !== 0 || e.clientY !== 0;
      const x = hasPointer ? e.clientX - rect.left : rect.width / 2;
      const y = hasPointer ? e.clientY - rect.top : rect.height / 2;

      const ripple = document.createElement('span');
      ripple.className = 'atpl-ex-ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    }

    setTimeout(() => {
      setCurrentView(view);
    }, reduced ? 0 : 120);
  };

  return (
    <section
      ref={sectionRef}
      id="home-explore-solutions"
      className={inView ? 'atpl-ex-section is-visible' : 'atpl-ex-section'}
      aria-label="Explore Hardware and Software Solutions"
    >
      <style>{`
        #home-explore-solutions {
          --ex-bg: #f4f6f9;
          --ex-panel: #ffffff;
          --ex-border: #d8dfe9;
          --ex-text: #12233a;
          --ex-muted: #55657d;
          --ex-hw: #0f766e;
          --ex-sw: #1d4ed8;
          --ex-hover-text: #ffffff;
          --ex-grid-line: rgba(18, 35, 58, 0.06);
          --ex-light-hw: rgba(15, 118, 110, 0.16);
          --ex-light-sw: rgba(29, 78, 216, 0.16);
          --ex-shape-hw: rgba(15, 118, 110, 0.2);
          --ex-shape-sw: rgba(29, 78, 216, 0.2);
          --ex-spot-hw: rgba(15, 118, 110, 0.13);
          --ex-spot-sw: rgba(29, 78, 216, 0.12);
          --ex-ring-hw: rgba(15, 118, 110, 0.38);
          --ex-ring-sw: rgba(29, 78, 216, 0.38);
          --ex-shadow-hw: rgba(15, 118, 110, 0.32);
          --ex-shadow-sw: rgba(29, 78, 216, 0.32);
          --ex-shine: rgba(255, 255, 255, 0.72);
          --ex-ripple-hw: rgba(20, 184, 166, 0.52);
          --ex-ripple-sw: rgba(59, 130, 246, 0.52);
          --ex-logo-tint: rgba(15, 118, 110, 0.08);
          --ex-logo-glow: rgba(15, 118, 110, 0.26);
          --ex-ease: cubic-bezier(0.23, 1, 0.32, 1);

          position: relative;
          width: 100%;
          overflow: hidden;
          background-color: var(--ex-bg);
          color: var(--ex-text);
          font-family: "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
          border-bottom: 1px solid var(--ex-border);
          padding-top: clamp(3rem, 5.5vw, 4.75rem);
          padding-right: max(1.25rem, env(safe-area-inset-right));
          padding-bottom: clamp(3.25rem, 6vw, 5rem);
          padding-left: max(1.25rem, env(safe-area-inset-left));
          box-sizing: border-box;
        }

        @media (min-width: 640px) {
          #home-explore-solutions {
            padding-right: max(3.25rem, env(safe-area-inset-right));
            padding-left: max(3.25rem, env(safe-area-inset-left));
          }
        }

        @media (max-width: 639px) {
          #home-explore-solutions {
            padding-top: 2.25rem;
            padding-bottom: 2.5rem;
          }
          #home-explore-solutions .atpl-ex-headline {
            font-size: clamp(1.72rem, 6.8vw, 2.25rem);
            margin-bottom: 0.75rem;
          }
          #home-explore-solutions .atpl-ex-rule {
            margin-bottom: 1.35rem;
          }
        }

        @media (prefers-color-scheme: dark) {
          #home-explore-solutions {
            --ex-bg: #0d1520;
            --ex-panel: #142030;
            --ex-border: #25364d;
            --ex-text: #eef2f8;
            --ex-muted: #9eb0c7;
            --ex-hw: #2dd4bf;
            --ex-sw: #6ea0ff;
            --ex-grid-line: rgba(238, 242, 248, 0.06);
            --ex-light-hw: rgba(45, 212, 191, 0.16);
            --ex-light-sw: rgba(110, 160, 255, 0.16);
            --ex-shape-hw: rgba(45, 212, 191, 0.2);
            --ex-shape-sw: rgba(110, 160, 255, 0.2);
            --ex-spot-hw: rgba(45, 212, 191, 0.15);
            --ex-spot-sw: rgba(110, 160, 255, 0.15);
            --ex-ring-hw: rgba(45, 212, 191, 0.42);
            --ex-ring-sw: rgba(110, 160, 255, 0.42);
            --ex-shadow-hw: rgba(45, 212, 191, 0.28);
            --ex-shadow-sw: rgba(110, 160, 255, 0.3);
            --ex-shine: rgba(238, 242, 248, 0.22);
            --ex-ripple-hw: rgba(45, 212, 191, 0.45);
            --ex-ripple-sw: rgba(110, 160, 255, 0.45);
            --ex-logo-tint: rgba(45, 212, 191, 0.1);
            --ex-logo-glow: rgba(45, 212, 191, 0.34);
          }
        }

        #home-explore-solutions .atpl-ex-grid-wrap {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 0;
          -webkit-mask-image: radial-gradient(ellipse 78% 72% at 50% 48%, var(--ex-text) 28%, transparent 92%);
          mask-image: radial-gradient(ellipse 78% 72% at 50% 48%, var(--ex-text) 28%, transparent 92%);
        }

        #home-explore-solutions .atpl-ex-grid {
          position: absolute;
          inset: -60px;
          background-image:
            linear-gradient(to right, var(--ex-grid-line) 1px, transparent 1px),
            linear-gradient(to bottom, var(--ex-grid-line) 1px, transparent 1px);
          background-size: 60px 60px;
          will-change: transform;
          animation: exGridDrift 20s linear infinite;
        }

        #home-explore-solutions .atpl-ex-light {
          position: absolute;
          border-radius: 9999px;
          pointer-events: none;
          filter: blur(88px);
          will-change: transform;
          z-index: 0;
        }

        #home-explore-solutions .atpl-ex-light--hw {
          width: clamp(280px, 38vw, 480px);
          height: clamp(280px, 38vw, 480px);
          top: -14%;
          left: -4%;
          background: radial-gradient(circle, var(--ex-light-hw) 0%, transparent 70%);
          animation: exLightTeal 18s ease-in-out infinite alternate;
        }

        #home-explore-solutions .atpl-ex-light--sw {
          width: clamp(300px, 40vw, 520px);
          height: clamp(300px, 40vw, 520px);
          bottom: -16%;
          right: -6%;
          background: radial-gradient(circle, var(--ex-light-sw) 0%, transparent 70%);
          animation: exLightBlue 22s ease-in-out infinite alternate;
        }

        #home-explore-solutions .atpl-ex-shapes {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 1;
        }

        #home-explore-solutions .atpl-ex-shape {
          position: absolute;
          will-change: transform;
        }

        #home-explore-solutions .atpl-ex-shape--circle {
          width: 68px;
          height: 68px;
          top: 14%;
          right: 8%;
          border-radius: 9999px;
          border: 1.5px solid var(--ex-shape-hw);
          animation: exShapeOne 24s ease-in-out infinite alternate;
        }

        #home-explore-solutions .atpl-ex-shape--sq1 {
          width: 54px;
          height: 54px;
          bottom: 12%;
          left: 6%;
          border-radius: 14px;
          border: 1.5px solid var(--ex-shape-sw);
          animation: exShapeTwo 28s ease-in-out infinite alternate;
        }

        #home-explore-solutions .atpl-ex-shape--sq2 {
          width: 42px;
          height: 42px;
          bottom: 16%;
          right: 14%;
          border-radius: 11px;
          border: 1.5px solid var(--ex-shape-hw);
          animation: exShapeThree 21s ease-in-out infinite alternate;
        }

        #home-explore-solutions .atpl-ex-container {
          position: relative;
          z-index: 2;
          max-width: 1160px;
          margin: 0 auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Headline & Subtext (Centered Staggered Word Reveal) */
        #home-explore-solutions .atpl-ex-headline {
          max-width: 680px;
          font-size: clamp(2.1rem, 5.4vw, 3.3rem);
          font-weight: 650;
          letter-spacing: -0.025em;
          line-height: 1.13;
          color: var(--ex-text);
          text-align: center;
          margin: 0 auto 1rem auto;
        }

        #home-explore-solutions .atpl-ex-word-wrap {
          display: inline-block;
          margin-right: 0.22em;
          opacity: 0;
          transform: translateY(24px);
        }

        #home-explore-solutions .atpl-ex-word-wrap:last-child {
          margin-right: 0;
        }

        #home-explore-solutions.is-visible .atpl-ex-word-wrap {
          animation: exRise 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          animation-delay: calc(0.2s + var(--wi, 0) * 0.08s);
        }

        #home-explore-solutions .atpl-ex-word-text {
          display: inline-block;
        }

        #home-explore-solutions.is-visible .atpl-ex-word-text {
          animation: exWordShine 7s var(--ex-ease) infinite;
          animation-delay: calc(1.9s + var(--wi, 0) * 0.08s);
        }

        #home-explore-solutions .atpl-ex-subtext {
          font-size: clamp(1rem, 1.5vw, 1.14rem);
          color: var(--ex-muted);
          text-align: center;
          margin: 0 auto 1.2rem auto;
          opacity: 0;
        }

        #home-explore-solutions.is-visible .atpl-ex-subtext {
          animation: exFade 0.45s var(--ex-ease) 0.88s forwards;
        }

        /* Centered 3px x 110px gradient bar */
        #home-explore-solutions .atpl-ex-rule {
          position: relative;
          width: 110px;
          height: 3px;
          border-radius: 9999px;
          overflow: hidden;
          margin: 0 auto 1.8rem auto;
          transform: scaleX(0);
          transform-origin: center center;
        }

        #home-explore-solutions.is-visible .atpl-ex-rule {
          animation: exRuleGrow 0.48s var(--ex-ease) 1.04s forwards;
        }

        #home-explore-solutions .atpl-ex-rule-flow {
          position: absolute;
          inset: 0;
          width: 240%;
          background: linear-gradient(
            90deg,
            var(--ex-hw) 0%,
            var(--ex-sw) 35%,
            var(--ex-hw) 70%,
            var(--ex-sw) 100%
          );
          animation: exRuleFlow 3.4s linear infinite;
        }

        /* Centered Pill buttons */
        #home-explore-solutions .atpl-ex-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.9rem;
        }

        @media (max-width: 480px) {
          #home-explore-solutions .atpl-ex-actions {
            flex-direction: column;
            align-items: center;
            gap: 0.85rem;
          }
        }

        #home-explore-solutions .atpl-ex-reveal {
          display: inline-flex;
          opacity: 0;
          transform: translateY(16px);
        }

        #home-explore-solutions .atpl-ex-reveal--hw {
          --btn-accent: var(--ex-hw);
          --btn-ring: var(--ex-ring-hw);
          --btn-shadow: var(--ex-shadow-hw);
          --btn-ripple: var(--ex-ripple-hw);
        }

        #home-explore-solutions .atpl-ex-reveal--sw {
          --btn-accent: var(--ex-sw);
          --btn-ring: var(--ex-ring-sw);
          --btn-shadow: var(--ex-shadow-sw);
          --btn-ripple: var(--ex-ripple-sw);
        }

        #home-explore-solutions.is-visible .atpl-ex-reveal--hw {
          animation: exRise 0.46s var(--ex-ease) 1.18s forwards;
        }

        #home-explore-solutions.is-visible .atpl-ex-reveal--sw {
          animation: exRise 0.46s var(--ex-ease) 1.33s forwards;
        }

        #home-explore-solutions .atpl-ex-mag {
          position: relative;
          display: inline-flex;
          will-change: transform;
          transition: transform 280ms var(--ex-ease);
        }

        #home-explore-solutions .atpl-ex-ring {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          border: 1.5px solid var(--btn-ring);
          pointer-events: none;
          opacity: 0;
          z-index: 0;
          animation: none;
          transition: opacity 200ms ease;
        }

        #home-explore-solutions .atpl-ex-reveal--hw .atpl-ex-ring {
          animation-delay: 2.55s;
        }

        #home-explore-solutions .atpl-ex-reveal--sw .atpl-ex-ring {
          animation-delay: 3.05s;
        }

        #home-explore-solutions .atpl-ex-pill {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.7rem 1.4rem;
          border-radius: 9999px;
          background-color: var(--ex-panel);
          color: var(--ex-text);
          border: 1px solid var(--ex-border);
          font-size: 0.94rem;
          font-weight: 550;
          text-decoration: none;
          white-space: nowrap;
          overflow: hidden;
          cursor: pointer;
          transition:
            transform 240ms var(--ex-ease),
            color 240ms var(--ex-ease),
            border-color 240ms var(--ex-ease),
            box-shadow 240ms var(--ex-ease);
        }

        #home-explore-solutions .atpl-ex-pill:focus-visible {
          outline: 2px solid var(--btn-accent);
          outline-offset: 3px;
        }

        #home-explore-solutions .atpl-ex-fill {
          position: absolute;
          inset: 0;
          background-color: var(--btn-accent);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 280ms var(--ex-ease);
          pointer-events: none;
          z-index: 0;
        }

        #home-explore-solutions .atpl-ex-shine {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          width: 44%;
          background: linear-gradient(
            105deg,
            transparent 0%,
            var(--ex-shine) 50%,
            transparent 100%
          );
          transform: translateX(-160%) skewX(-18deg);
          pointer-events: none;
          z-index: 1;
          animation: exShineStreak 3.6s var(--ex-ease) infinite;
        }

        #home-explore-solutions .atpl-ex-reveal--hw .atpl-ex-shine {
          animation-delay: 2.8s;
        }

        #home-explore-solutions .atpl-ex-reveal--sw .atpl-ex-shine {
          animation-delay: 3.4s;
        }

        #home-explore-solutions .atpl-ex-label {
          position: relative;
          z-index: 2;
          display: inline-flex;
          align-items: baseline;
        }

        #home-explore-solutions .atpl-ex-char-hover {
          display: inline-block;
          transition: transform 220ms var(--ex-ease);
          transition-delay: 0ms;
        }

        #home-explore-solutions .atpl-ex-char-idle {
          display: inline-block;
          animation: none;
        }

        #home-explore-solutions .atpl-ex-reveal--hw .atpl-ex-label {
          --btn-offset: 2.7s;
        }

        #home-explore-solutions .atpl-ex-reveal--sw .atpl-ex-label {
          --btn-offset: 3.3s;
        }

        #home-explore-solutions .atpl-ex-char-space {
          width: 0.28em;
        }

        #home-explore-solutions .atpl-ex-ripple {
          position: absolute;
          width: 24px;
          height: 24px;
          border-radius: 9999px;
          background-color: var(--btn-ripple);
          transform: translate(-50%, -50%) scale(0);
          pointer-events: none;
          z-index: 3;
          animation: exRipple 520ms var(--ex-ease) forwards;
        }

        @media (hover: hover) and (pointer: fine) {
          #home-explore-solutions .atpl-ex-mag:hover .atpl-ex-ring {
            animation-play-state: paused;
            opacity: 0;
          }

          #home-explore-solutions .atpl-ex-mag:hover .atpl-ex-pill {
            transform: translateY(-3px);
            color: var(--ex-hover-text);
            border-color: var(--btn-accent);
            box-shadow: 0 12px 26px -6px var(--btn-shadow);
          }

          #home-explore-solutions .atpl-ex-mag:hover .atpl-ex-fill {
            transform: scaleX(1);
          }

          #home-explore-solutions .atpl-ex-mag:hover .atpl-ex-shine {
            animation-play-state: paused;
            opacity: 0;
          }

          #home-explore-solutions .atpl-ex-mag:hover .atpl-ex-char-idle {
            animation-play-state: paused;
          }

          #home-explore-solutions .atpl-ex-mag:hover .atpl-ex-char-hover {
            transform: translateY(-6px) scale(1.12);
            transition-delay: calc(var(--ci, 0) * 35ms);
          }
        }

        @keyframes exDraw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes exLogoGlow {
          from { filter: drop-shadow(0 0 2px var(--ex-logo-glow)); }
          to { filter: drop-shadow(0 0 8px var(--ex-logo-glow)); }
        }
        @keyframes exLogoTilt {
          0% { transform: rotate(-2deg); }
          100% { transform: rotate(2deg); }
        }
        @keyframes exFade {
          to { opacity: 1; }
        }
        @keyframes exRise {
          to { opacity: 1; transform: none; }
        }
        @keyframes exWordShine {
          0%, 84%, 100% { color: var(--ex-text); }
          89% { color: var(--ex-hw); }
          94% { color: var(--ex-sw); }
        }
        @keyframes exRuleGrow {
          to { transform: scaleX(1); }
        }
        @keyframes exRuleFlow {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes exGridDrift {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(60px, 60px, 0); }
        }
        @keyframes exLightTeal {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(48px, 34px, 0); }
        }
        @keyframes exLightBlue {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50px, -36px, 0); }
        }
        @keyframes exShapeOne {
          from { transform: translate3d(0, 0, 0) rotate(0deg); }
          to { transform: translate3d(-18px, 16px, 0) rotate(24deg); }
        }
        @keyframes exShapeTwo {
          from { transform: translate3d(0, 0, 0) rotate(0deg); }
          to { transform: translate3d(20px, -18px, 0) rotate(-32deg); }
        }
        @keyframes exShapeThree {
          from { transform: translate3d(0, 0, 0) rotate(12deg); }
          to { transform: translate3d(-14px, -22px, 0) rotate(42deg); }
        }
        @keyframes exRingPulse {
          0% { transform: scale(1); opacity: 0; }
          16% { opacity: 0.72; }
          58% { transform: scale(1.16, 1.38); opacity: 0; }
          100% { transform: scale(1.16, 1.38); opacity: 0; }
        }
        @keyframes exShineStreak {
          0%, 72% { transform: translateX(-160%) skewX(-18deg); }
          100% { transform: translateX(300%) skewX(-18deg); }
        }
        @keyframes exCharWave {
          0%, 78%, 100% { transform: translateY(0); }
          85% { transform: translateY(-3px); }
        }
        @keyframes exRipple {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 0.75; }
          100% { transform: translate(-50%, -50%) scale(12); opacity: 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          #home-explore-solutions,
          #home-explore-solutions *,
          #home-explore-solutions *::before,
          #home-explore-solutions *::after {
            animation: none !important;
            transition: none !important;
          }

          #home-explore-solutions .atpl-ex-shapes,
          #home-explore-solutions .atpl-ex-ring,
          #home-explore-solutions .atpl-ex-shine,
          #home-explore-solutions .atpl-ex-ripple {
            display: none !important;
          }

          #home-explore-solutions .atpl-ex-word-wrap,
          #home-explore-solutions .atpl-ex-subtext,
          #home-explore-solutions .atpl-ex-reveal {
            opacity: 1 !important;
            transform: none !important;
          }

          #home-explore-solutions .atpl-ex-rule {
            transform: scaleX(1) !important;
          }

          @media (hover: hover) and (pointer: fine) {
            #home-explore-solutions .atpl-ex-mag:hover .atpl-ex-pill,
            #home-explore-solutions .atpl-ex-mag:hover .atpl-ex-char-hover {
              transform: none !important;
            }
          }
        }
      `}</style>

      <div className="atpl-ex-grid-wrap" aria-hidden="true">
        <div className="atpl-ex-grid" />
      </div>
      <div className="atpl-ex-light atpl-ex-light--hw" aria-hidden="true" />
      <div className="atpl-ex-light atpl-ex-light--sw" aria-hidden="true" />
      <div className="atpl-ex-shapes" aria-hidden="true">
        <div className="atpl-ex-shape atpl-ex-shape--circle" />
        <div className="atpl-ex-shape atpl-ex-shape--sq1" />
        <div className="atpl-ex-shape atpl-ex-shape--sq2" />
      </div>

      <div className="atpl-ex-container">
        <h2 className="atpl-ex-headline">
          {HEADLINE_WORDS.map((word, wi) => (
            <React.Fragment key={wi}>
              <span
                className="atpl-ex-word-wrap"
                style={{ '--wi': wi }}
              >
                <span className="atpl-ex-word-text">{word}</span>
              </span>
              {wi < HEADLINE_WORDS.length - 1 ? ' ' : ''}
            </React.Fragment>
          ))}
        </h2>

        <p className="atpl-ex-subtext">
          <Editable id="home.explore.choose-a-product-line-356cc8">From industrial hardware and AIDC technologies to intelligent enterprise software, we bring together the tools businesses need to improve operational efficiency, visibility and control.</Editable>
        </p>

        <div className="atpl-ex-rule" aria-hidden="true">
          <div className="atpl-ex-rule-flow" />
        </div>

        <div className="atpl-ex-actions">
          {BUTTONS.map((btn) => (
            <div key={btn.key} className={`atpl-ex-reveal ${btn.modClass}`}>
              <div
                className="atpl-ex-mag"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                <span className="atpl-ex-ring" aria-hidden="true" />
                <a
                  href={btn.href}
                  aria-label={btn.label}
                  className="atpl-ex-pill"
                  onClick={(e) => handlePillClick(e, btn.view)}
                >
                  <span className="atpl-ex-fill" aria-hidden="true" />
                  <span className="atpl-ex-shine" aria-hidden="true" />
                  <span className="atpl-ex-label" aria-hidden="true">
                    {Array.from(btn.label).map((ch, ci) =>
                      ch === ' ' ? (
                        <span
                          key={ci}
                          className="atpl-ex-char-hover atpl-ex-char-space"
                          style={{ '--ci': ci }}
                        >
                          &nbsp;
                        </span>
                      ) : (
                        <span
                          key={ci}
                          className="atpl-ex-char-hover"
                          style={{ '--ci': ci }}
                        >
                          <span
                            className="atpl-ex-char-idle"
                            style={{ '--ci': ci }}
                          >
                            {ch}
                          </span>
                        </span>
                      )
                    )}
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
