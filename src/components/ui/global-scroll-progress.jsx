import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * GlobalScrollProgress
 * Renders an ultra-smooth, responsive laser progress bar at the very top of the screen
 * across all pages of the ATPL website. Features an animated glowing spark bead at the
 * leading edge that tracks scroll depth with physical spring dampening.
 */
export function GlobalScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  // Physical spring physics to ensure silky-smooth movement without jitter
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 38,
    restDelta: 0.001
  });

  return (
    <div 
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        zIndex: 999999,
        pointerEvents: 'none',
        overflow: 'visible'
      }}
    >
      {/* Laser Gradient Track */}
      <motion.div
        style={{
          width: '100%',
          height: '100%',
          scaleX,
          transformOrigin: '0%',
          background: 'linear-gradient(90deg, #0071ba 0%, #0284c7 70%, #38bdf8 100%)',
          boxShadow: '0 1px 6px rgba(0, 113, 186, 0.35)',
          position: 'relative'
        }}
      />
    </div>
  );
}

