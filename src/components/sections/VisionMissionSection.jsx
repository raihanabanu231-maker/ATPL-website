import React, { useState, useEffect, useRef, useCallback } from 'react';
import atplRobotMascot from '../../assets/atpl-robot-mascot.png';
import './VisionMissionSection.css';

const VISION_POINTS = [
  'Leading smart industrial automation solutions',
  'Empowering manufacturers with practical technology',
  'Reliable shopfloor hardware and software systems',
  'Scalable solutions tailored to factory workflows',
  'Innovation driven by real throughput requirements',
  'Quality-focused engineering and field service delivery',
  'Direct integration with SAP, Oracle, and plant PLCs',
  'Long-term enterprise operational reliability'
];

const MISSION_GOALS = [
  'Discover and engineer cost-effective AIDC & IoT solutions',
  'Partner globally with Honeywell, Zebra, TSC, and CSL',
  'Improve plant productivity, traceability, and security',
  'Deliver fast deployment with minimal floor disruption',
  'Build enduring long-term client relationships'
];

export const VisionMissionSection = () => {
  const [mascotSrc, setMascotSrc] = useState(atplRobotMascot);
  const [vi, setVi] = useState(0);
  const [paused, setPaused] = useState(false);
  const [scopeTilt, setScopeTilt] = useState(0);
  const [visionEntered, setVisionEntered] = useState(false);
  const [missionEntered, setMissionEntered] = useState(false);
  const [missionSeen, setMissionSeen] = useState(false);

  const [hitCount, setHitCount] = useState(0);
  const [arrowVisible, setArrowVisible] = useState(true);

  const visionBoxRef = useRef(null);
  const missionBoxRef = useRef(null);
  const missionSectionRef = useRef(null);
  const stageRef = useRef(null);
  const goalRefs = useRef([]);
  const tipRef = useRef(null);
  const nockRef = useRef(null);
  const strRef = useRef(null);

  const busyRef = useRef(false);
  const hitCountRef = useRef(0);
  const waitingRef = useRef(false);
  const resetTimeoutRef = useRef(null);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Strip solid light background via corner flood-fill so mascot is transparent on both dark & light bands
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) return;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;
        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const isBg = (idx) => {
          const r = data[idx * 4];
          const g = data[idx * 4 + 1];
          const b = data[idx * 4 + 2];
          return r >= 232 && g >= 232 && b >= 232 && Math.max(r, g, b) - Math.min(r, g, b) <= 18;
        };

        const pushIfBg = (x, y) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const idx = y * w + x;
          if (visited[idx] || !isBg(idx)) return;
          visited[idx] = 1;
          queue[tail++] = idx;
        };

        pushIfBg(0, 0);
        pushIfBg(w - 1, 0);
        pushIfBg(0, h - 1);
        pushIfBg(w - 1, h - 1);

        while (head < tail) {
          const idx = queue[head++];
          data[idx * 4 + 3] = 0;
          const x = idx % w;
          const y = (idx - x) / w;
          pushIfBg(x + 1, y);
          pushIfBg(x - 1, y);
          pushIfBg(x, y + 1);
          pushIfBg(x, y - 1);
        }

        ctx.putImageData(imgData, 0, 0);
        if (active) setMascotSrc(canvas.toDataURL('image/png'));
      } catch {
        // fallback to original image
      }
    };
    img.src = atplRobotMascot;
    return () => {
      active = false;
    };
  }, []);

  // Vision auto-advance
  const showVision = useCallback((nextIdx) => {
    const wrapped = (nextIdx + VISION_POINTS.length) % VISION_POINTS.length;
    setVi(wrapped);
    setScopeTilt(((wrapped % 4) - 1.5) * 4);
    setTimeout(() => setScopeTilt(0), 450);
  }, []);

  useEffect(() => {
    if (paused || prefersReduced) return undefined;
    const timer = setInterval(() => {
      setVi((prev) => {
        const next = (prev + 1) % VISION_POINTS.length;
        setScopeTilt(((next % 4) - 1.5) * 4);
        setTimeout(() => setScopeTilt(0), 450);
        return next;
      });
    }, 2800);
    return () => clearInterval(timer);
  }, [paused, prefersReduced, vi]);

  // Entrance & visibility observers
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setVisionEntered(true);
      setMissionEntered(true);
      setMissionSeen(true);
      return undefined;
    }

    const enterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === visionBoxRef.current) setVisionEntered(true);
            if (entry.target === missionBoxRef.current) setMissionEntered(true);
            enterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    if (visionBoxRef.current) enterObserver.observe(visionBoxRef.current);
    if (missionBoxRef.current) enterObserver.observe(missionBoxRef.current);

    const missionObserver = new IntersectionObserver(
      (entries) => {
        setMissionSeen(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.35 }
    );
    if (missionSectionRef.current) missionObserver.observe(missionSectionRef.current);

    return () => {
      enterObserver.disconnect();
      missionObserver.disconnect();
    };
  }, []);

  const pullBow = (k) => {
    const x = 12 * k;
    if (nockRef.current) {
      nockRef.current.setAttribute('transform', `translate(${x},0)`);
    }
    if (strRef.current) {
      strRef.current.setAttribute('d', `M64 48L${64 + x} 125L64 202`);
    }
  };

  const animatePull = (from, to, ms, fn, done) => {
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / ms, 1);
      fn(from + (to - from) * p);
      if (p < 1) {
        requestAnimationFrame(step);
      } else if (done) {
        done();
      }
    };
    requestAnimationFrame(step);
  };

  const resetArrows = useCallback(() => {
    if (stageRef.current) {
      stageRef.current.querySelectorAll('.vm-flying').forEach((el) => el.remove());
    }
    hitCountRef.current = 0;
    setHitCount(0);
  }, []);

  const shoot = useCallback(() => {
    if (busyRef.current) return;
    const currentN = hitCountRef.current;
    if (currentN >= MISSION_GOALS.length) {
      resetArrows();
      return;
    }

    const target = goalRefs.current[currentN];
    const stage = stageRef.current;
    const tip = tipRef.current;
    if (!target || !stage || !tip) return;

    busyRef.current = true;
    animatePull(0, 1, prefersReduced ? 1 : 380, pullBow, () => {
      const s = tip.getBoundingClientRect();
      const sr = stage.getBoundingClientRect();
      const tr = target.getBoundingClientRect();
      const sx = s.left + s.width / 2 - sr.left;
      const sy = s.top + s.height / 2 - sr.top;
      const ex = tr.right - sr.left - 18;
      const ey = tr.top + tr.height / 2 - sr.top;
      const dx = ex - sx;
      const dy = ey - sy;
      const rot = (Math.atan2(dy, dx) * 180) / Math.PI - 180;

      const arrowEl = document.createElement('div');
      arrowEl.className = 'vm-flying';
      arrowEl.style.left = `${sx}px`;
      arrowEl.style.top = `${sy - 4}px`;
      arrowEl.innerHTML =
        '<svg width="110" height="8" viewBox="0 0 110 8"><line x1="4" y1="4" x2="100" y2="4" stroke="currentColor" stroke-width="3"/><polygon points="0,4 14,0 14,8" fill="#19b5d0"/><polygon points="96,4 110,0 104,4 110,8" fill="currentColor"/></svg>';
      stage.appendChild(arrowEl);

      setArrowVisible(false);
      pullBow(0);

      const fly = arrowEl.animate(
        [
          { transform: `translate(0,0) rotate(${rot}deg)` },
          { transform: `translate(${dx}px,${dy}px) rotate(${rot}deg)` }
        ],
        {
          duration: prefersReduced ? 1 : 620,
          easing: 'cubic-bezier(.3,.1,.6,1)',
          fill: 'forwards'
        }
      );

      fly.onfinish = () => {
        const nextCount = currentN + 1;
        hitCountRef.current = nextCount;
        setHitCount(nextCount);
        busyRef.current = false;
        setArrowVisible(true);
      };
    });
  }, [prefersReduced, resetArrows]);

  // Automatic shooting while Mission band is visible
  useEffect(() => {
    if (prefersReduced) return undefined;
    const interval = setInterval(() => {
      if (!missionSeen || busyRef.current || waitingRef.current) return;
      if (hitCountRef.current >= MISSION_GOALS.length) {
        waitingRef.current = true;
        resetTimeoutRef.current = setTimeout(() => {
          waitingRef.current = false;
          if (missionSeen && !busyRef.current) {
            shoot();
          }
        }, 3000);
        return;
      }
      shoot();
    }, 1400);

    return () => {
      clearInterval(interval);
      if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current);
    };
  }, [missionSeen, prefersReduced, shoot]);

  useEffect(() => () => resetArrows(), [resetArrows]);

  const hintText =
    hitCount === 0
      ? 'Plays automatically. Click the archer to shoot yourself.'
      : hitCount < MISSION_GOALS.length
      ? `${hitCount} of ${MISSION_GOALS.length} goals hit`
      : `All ${MISSION_GOALS.length} goals hit`;

  return (
    <div className="vm-wrapper">
      {/* VISION BAND */}
      <section className="vm-band vm-band--v" id="atpl-value-vision">
        <div className="vm-inner">
          <div ref={visionBoxRef} className={`vm-rbox ${visionEntered ? 'go' : ''}`}>
            <div className="vm-rwrap">
              <img
                src={mascotSrc}
                alt="Archery Technocrats robot mascot holding a telescope"
                className="vm-scope-img"
                style={{ transform: scopeTilt ? `rotate(${scopeTilt}deg)` : undefined }}
              />
              <div className="vm-bino" aria-hidden="true">
                <svg viewBox="0 0 320 60" width="100%">
                  <defs>
                    <linearGradient id="vmMt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#c4cfde" />
                      <stop offset=".3" stopColor="#76849d" />
                      <stop offset=".7" stopColor="#36425b" />
                      <stop offset="1" stopColor="#1a2338" />
                    </linearGradient>
                    <radialGradient id="vmLn" cx=".35" cy=".3" r=".9">
                      <stop offset="0" stopColor="#e8fdff" />
                      <stop offset=".35" stopColor="#19b5d0" />
                      <stop offset="1" stopColor="#0b3a6e" />
                    </radialGradient>
                  </defs>
                  <g stroke="rgba(255,255,255,.6)" strokeWidth="1.2" strokeLinejoin="round">
                    <rect x="2" y="22" width="36" height="16" rx="6" fill="url(#vmMt)" />
                    <rect x="34" y="17" width="132" height="26" rx="5" fill="url(#vmMt)" />
                    <path d="M162 15H234L252 6H296V54H252L234 45H162Z" fill="url(#vmMt)" />
                  </g>
                  <rect x="68" y="17" width="5" height="26" fill="#ff5a3c" />
                  <rect x="132" y="17" width="5" height="26" fill="#ff5a3c" />
                  <rect x="204" y="12" width="5" height="36" fill="#ff5a3c" />
                  <path d="M44 21H160M170 12H230" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" strokeLinecap="round" />
                  <ellipse cx="296" cy="30" rx="7" ry="24" fill="url(#vmLn)" stroke="#0f1a33" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <div className="vm-label">Our Vision</div>
            <h2 className="vm-h2">
              Visi<b>on</b>
            </h2>
            <p className="vm-sub">Where we are heading.</p>
            <div
              className="vm-vstage"
              aria-live="polite"
            >
              <div key={`num-${vi}`} className="vm-num">
                {String(vi + 1).padStart(2, '0')}
              </div>
              <p key={`txt-${vi}`} className="vm-vtxt">
                {VISION_POINTS[vi]}
              </p>
              <div
                className="vm-ticks"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
              >
                {VISION_POINTS.map((_, idx) => {
                  const cls = [
                    'vm-tick',
                    idx < vi ? 'done' : idx === vi ? 'on' : '',
                    idx === vi && !paused && !prefersReduced ? 'run' : ''
                  ]
                    .filter(Boolean)
                    .join(' ');
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={cls}
                      aria-label={`Vision point ${idx + 1}`}
                      onClick={() => showVision(idx)}
                    />
                  );
                })}
              </div>
              <div className="vm-ctrls">
                <button type="button" className="vm-lnk" onClick={() => showVision(vi - 1)}>
                  Previous
                </button>
                <button type="button" className="vm-lnk main" onClick={() => showVision(vi + 1)}>
                  Next point →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION BAND */}
      <section ref={missionSectionRef} className="vm-band vm-band--m" id="atpl-value-mission">
        <div className="vm-inner vm-inner--rev">
          <div ref={stageRef} className="vm-mstage">
            <div className="vm-label">Our Mission</div>
            <h2 className="vm-h2">
              Missi<b>on</b>
            </h2>
            <p className="vm-sub">How we get there.</p>
            <div className="vm-goals">
              {MISSION_GOALS.map((goal, idx) => (
                <div
                  key={goal}
                  ref={(el) => {
                    goalRefs.current[idx] = el;
                  }}
                  className={`vm-goal ${idx < hitCount ? 'hit' : ''}`}
                >
                  <svg viewBox="0 0 30 30" aria-hidden="true">
                    <circle className="ring" cx="15" cy="15" r="12" />
                    <circle className="ring" cx="15" cy="15" r="6.5" />
                    <circle className="dotc" cx="15" cy="15" r="2.6" />
                    <path className="chk" d="M8 15.5l4.5 4.5L22 10" />
                  </svg>
                  <span>{goal}</span>
                </div>
              ))}
            </div>
            <div className="vm-mctrl">
              <button type="button" className="vm-lnk main" onClick={shoot}>
                {hitCount >= MISSION_GOALS.length ? 'Shoot again →' : 'Take the shot →'}
              </button>
              <span className="vm-hint">{hintText}</span>
            </div>
          </div>

          <div
            ref={missionBoxRef}
            className={`vm-rbox vm-archer ${missionEntered ? 'go' : ''}`}
            title="Take the shot"
            onClick={shoot}
          >
            <img
              src={mascotSrc}
              alt="Robot mascot drawing a bow"
              className="vm-archer-img"
            />
            <svg className="asv" viewBox="0 0 300 380" role="img" aria-label="Bow and arrow">
              <path d="M64 48Q-8 125 64 202" stroke="#19b5d0" strokeWidth="6" fill="none" strokeLinecap="round" />
              <path ref={strRef} d="M64 48L64 125L64 202" stroke="currentColor" strokeWidth="1.6" fill="none" />
              <g ref={nockRef}>
                <g style={{ opacity: arrowVisible ? 1 : 0 }}>
                  <line x1="8" y1="125" x2="70" y2="125" stroke="currentColor" strokeWidth="3" />
                  <polygon points="2,125 16,120 16,130" fill="#19b5d0" />
                  <polygon points="66,125 80,120 74,125 80,130" fill="#ff5a3c" />
                </g>
              </g>
              <circle ref={tipRef} cx="4" cy="125" r="1" fill="none" />
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
};
