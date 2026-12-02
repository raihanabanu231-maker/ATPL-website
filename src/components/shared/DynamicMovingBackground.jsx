import React, { useEffect, useRef } from 'react';

export function DynamicMovingBackground({ currentView }) {
  const canvasRef = useRef(null);
  const isHome = currentView === 'home';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = isHome ? (width < 768 ? 10 : 18) : (width < 768 ? 16 : 30);

    // Floating telemetry node network calibrated for Light Architectural Slate
    const particles = [];
    const colors = [
      { r: 0, g: 113, b: 186 },   // ATPL Royal Blue
      { r: 2, g: 132, b: 199 },   // Sky Sapphire
      { r: 14, g: 165, b: 233 },  // Cerulean
      { r: 232, g: 88, b: 116 },  // Cyber Coral Accent
      { r: 16, g: 185, b: 129 }   // Emerald Telemetry
    ];

    for (let i = 0; i < particleCount; i++) {
      const colorObj = colors[Math.floor(Math.random() * colors.length)];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2.2 + 1.4,
        color: colorObj,
        baseAlpha: isHome ? (Math.random() * 0.16 + 0.12) : (Math.random() * 0.28 + 0.18),
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulseOffset: Math.random() * Math.PI * 2
      });
    }

    // Mouse tracking for gentle push
    let mouse = { x: -1000, y: -1000, radius: 140 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('resize', handleResize);

    let time = 0;

    const render = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Draw gentle glowing floating particles without heavy shadow blur
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dxMouse = mouse.x - p.x;
        const dyMouse = mouse.y - p.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < mouse.radius) {
          const force = (mouse.radius - distMouse) / mouse.radius;
          p.x -= (dxMouse / distMouse) * force * 1.5;
          p.y -= (dyMouse / distMouse) * force * 1.5;
        }

        const currentAlpha = p.baseAlpha + Math.sin(time * p.pulseSpeed * 10 + p.pulseOffset) * 0.12;
        const c = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c.r}, ${c.g}, ${c.b}, ${Math.max(0.1, currentAlpha)})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isHome]);

  return (
    <div
      className="dynamic-bg-container"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden'
      }}
    >
      {/* Architectural Isometric Mesh Matrix */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(0, 113, 186, 0.14) 1px, transparent 1px), linear-gradient(to right, rgba(0, 113, 186, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 113, 186, 0.045) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse 95% 80% at 50% 25%, black 35%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 95% 80% at 50% 25%, black 35%, transparent 90%)',
          opacity: isHome ? 0.45 : 0.75
        }}
      />

      {/* Top Executive Sapphire Spotlight */}
      <div
        style={{
          position: 'absolute',
          top: '-14%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '92vw',
          height: '520px',
          maxWidth: '1400px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at 50% 35%, rgba(0, 113, 186, 0.14) 0%, rgba(14, 165, 233, 0.08) 45%, transparent 75%)',
          filter: 'blur(55px)',
          pointerEvents: 'none'
        }}
      />

      {/* Luminous Soft Aurora Clouds (Sapphire + Warm Indigo/Coral Accent) */}
      <div
        style={{
          position: 'absolute',
          top: '8%',
          left: '-6%',
          width: '54vw',
          height: '54vw',
          maxWidth: '680px',
          maxHeight: '680px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(2, 132, 199, 0.11) 0%, rgba(0, 113, 186, 0.05) 50%, transparent 75%)',
          filter: 'blur(65px)',
          animation: 'orbFloatSlow 22s ease-in-out infinite alternate',
          willChange: 'transform'
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: '28%',
          right: '-8%',
          width: '50vw',
          height: '50vw',
          maxWidth: '640px',
          maxHeight: '640px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.09) 0%, rgba(232, 88, 116, 0.05) 45%, transparent 75%)',
          filter: 'blur(70px)',
          animation: 'orbFloatAlt 26s ease-in-out infinite alternate',
          willChange: 'transform'
        }}
      />

      {/* Interactive Sensor Node Network Canvas (NO dynamic connecting lines) */}
      <canvas 
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 2
        }}
      />

      <style>{`
        @keyframes orbFloatSlow {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(6vw, 10vh, 0) scale(1.18); }
          100% { transform: translate3d(-5vw, 5vh, 0) scale(0.92); }
        }
        @keyframes orbFloatAlt {
          0% { transform: translate3d(0, 0, 0) scale(0.95); }
          50% { transform: translate3d(-8vw, -8vh, 0) scale(1.15); }
          100% { transform: translate3d(4vw, 6vh, 0) scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .dynamic-bg-container * {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
