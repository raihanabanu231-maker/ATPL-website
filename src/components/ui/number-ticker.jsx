import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const WHEEL = [...DIGITS, ...DIGITS, ...DIGITS];

function RollingDigit({ digit, active, delay, duration, reduced }) {
  const numericDigit = Number(digit);

  if (Number.isNaN(numericDigit)) {
    return (
      <span aria-hidden="true" style={{ display: 'inline-block', lineHeight: 1.1 }}>
        {digit}
      </span>
    );
  }

  // Land on second cycle for a rich vertical odometer roll
  const targetIndex = reduced ? numericDigit : 10 + numericDigit;

  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-block',
        height: '1.12em',
        lineHeight: '1.12em',
        overflow: 'hidden',
        verticalAlign: 'bottom',
        position: 'relative',
      }}
    >
      <motion.span
        initial={{ y: '0em' }}
        animate={active ? { y: `-${targetIndex * 1.12}em` } : { y: '0em' }}
        transition={
          reduced
            ? { duration: 0 }
            : {
                duration,
                delay,
                ease: [0.16, 1, 0.3, 1],
              }
        }
        style={{
          display: 'flex',
          flexDirection: 'column',
          willChange: 'transform',
        }}
      >
        {WHEEL.map((d, i) => (
          <span
            key={i}
            style={{
              display: 'block',
              height: '1.12em',
              lineHeight: '1.12em',
              textAlign: 'center',
            }}
          >
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * GPU-accelerated vertical odometer number-scroll ticker.
 * Replays smoothly whenever scrolled into view (with prefers-reduced-motion support).
 */
export function NumberTicker({
  value,
  direction = 'up',
  delay = 0,
  duration = 1.45,
  replay = true,
  className = '',
  decimalPlaces = 0,
  prefix = '',
  suffix = '',
  style = {}
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, {
    once: !replay,
    amount: 0.25,
  });
  const [hasAnimated, setHasAnimated] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const numericTarget = Number.isFinite(Number(value)) ? Number(value) : 0;
  const formattedTarget = Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(numericTarget);

  useEffect(() => {
    if (isInView) {
      setHasAnimated(true);
    } else if (replay) {
      setHasAnimated(false);
    }
  }, [isInView, replay]);

  if (!mounted) {
    return (
      <span
        ref={ref}
        className={className}
        style={{
          display: 'inline-flex',
          alignItems: 'baseline',
          fontVariantNumeric: 'tabular-nums',
          letterSpacing: '-0.02em',
          lineHeight: 1.12,
          ...style,
        }}
      >
        {prefix}{formattedTarget}{suffix}
      </span>
    );
  }

  const active = prefersReducedMotion || hasAnimated;
  const chars = formattedTarget.split('');

  return (
    <span
      ref={ref}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontVariantNumeric: 'tabular-nums',
        letterSpacing: '-0.02em',
        lineHeight: 1.12,
        ...style,
      }}
    >
      <span
        style={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: 0,
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0
        }}
      >
        {prefix}{formattedTarget}{suffix}
      </span>
      <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'baseline' }}>
        {prefix && <span>{prefix}</span>}
        {chars.map((char, idx) => (
          <RollingDigit
            key={`${idx}-${char}`}
            digit={char}
            active={active}
            delay={delay + idx * 0.08}
            duration={duration + (direction === 'down' ? 0.15 : 0)}
            reduced={Boolean(prefersReducedMotion)}
          />
        ))}
        {suffix && <span>{suffix}</span>}
      </span>
    </span>
  );
}
