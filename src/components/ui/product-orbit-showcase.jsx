import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
    motion,
    AnimatePresence,
    useReducedMotion,
    useInView,
    useMotionValue,
    useSpring,
    useTransform,
    useMotionTemplate
} from 'framer-motion';
import { ArrowRight, ChevronRight, ExternalLink, RotateCcw } from 'lucide-react';

const TAU = Math.PI * 2;
const FALLBACK_IMG = '/assets/images/software_blueprint.svg';
const LABELS = { mdm: 'Explore MDM', labeler: 'Explore Labeler', flow360: 'Explore Flow 360' };
const RING_MS = 4200;   // how long the small ring stays before it splits
const GAP = 20;         // space between the full project cards
const SHADOW = '0 10px 26px -10px rgba(15,23,42,.45)';
const CARD_SHADOW = '0 14px 30px -14px rgba(15,23,42,.35)';
const rand = (s) => {
    const x = Math.sin(s * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
};

const CSS = `
.rs-section{position:relative;overflow:hidden;background:#f7f7f8;border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;padding:3rem 0 2.5rem}
.rs-bigword{position:absolute;left:0;right:0;top:50%;transform:translateY(-58%);text-align:center;font-weight:900;line-height:1;font-size:clamp(7rem,27vw,23rem);letter-spacing:.02em;color:transparent;background-image:radial-gradient(circle,#dcdfe5 38%,transparent 42%);background-size:.11em .11em;-webkit-background-clip:text;background-clip:text;pointer-events:none;user-select:none;font-family:Inter,Arial,sans-serif}
.rs-wrap{position:relative;max-width:1360px;margin:0 auto;padding:0 1.5rem}
.rs-head{text-align:center;margin-bottom:.5rem;position:relative;z-index:2}
.rs-pill{display:inline-block;background:#fff;border:1px solid #bfdbfe;color:#0071ba;padding:.35rem 1rem;border-radius:999px;font-size:.78rem;font-weight:700;margin-bottom:.75rem}
.rs-title{font-size:clamp(1.75rem,3vw,2.4rem);font-weight:900;color:#0f172a;margin:0 0 .5rem}
.rs-sub{font-size:.96rem;color:#64748b;max-width:640px;margin:0 auto}
.rs-replay{display:inline-flex;align-items:center;gap:6px;margin-top:.9rem;background:#fff;border:1px solid #cbd5e1;border-radius:999px;padding:.45rem 1rem;font-weight:700;font-size:.85rem;color:#0f172a;cursor:pointer}
.rs-stage{position:relative;overflow:hidden}
.rs-ringlayer{position:absolute;left:0;right:0;top:0}
.rs-card{position:absolute;left:50%;top:50%;background:#fff;border:1px solid rgba(15,23,42,.1);overflow:hidden}
.rs-card img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
.rs-pwrap{position:absolute;left:0;top:0}
.rs-pcard{position:relative;width:100%;height:100%;display:flex;flex-direction:column;background:#fff;border:1px solid rgba(15,23,42,.1);border-radius:14px;overflow:hidden}
.rs-glare{position:absolute;inset:0;pointer-events:none;z-index:4;transition:opacity .25s ease}
.rs-pbar{height:4px;flex-shrink:0}
.rs-pimg{position:relative;overflow:hidden;flex-shrink:0;background:#e2e8f0}
.rs-pimg img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
@media (max-width:700px){
  .rs-section{padding:1.75rem 0 2rem}
  .rs-wrap{padding:0 .85rem}
  .rs-bigword{display:none}
  .rs-stage{height:auto!important;overflow:visible!important}
  .rs-ringlayer{display:none!important}
  .rs-mobile-grid{display:grid;grid-template-columns:1fr;gap:1rem}
  .rs-pwrap--mobile{position:relative!important;left:auto!important;top:auto!important;width:100%!important;height:auto!important}
}
.rs-shine{position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.6),transparent);pointer-events:none}
.rs-chip{position:absolute;left:10px;top:10px;display:inline-flex;align-items:center;font-size:.68rem;font-weight:800;color:#fff;padding:.2rem .55rem;border-radius:999px}
.rs-chipdot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#fff;margin-right:5px;animation:rsPulse 1.6s ease-in-out infinite}
@keyframes rsPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.6)}}
@media (prefers-reduced-motion: reduce){.rs-chipdot{animation:none}}
.rs-pbody{display:flex;flex-direction:column;gap:.4rem;padding:.9rem 1rem 1rem;flex:1;min-height:0}
.rs-pname{margin:0;font-size:1.12rem;font-weight:900;line-height:1.2}
.rs-ptag{font-size:.82rem;font-weight:700;color:#475569;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rs-ppara{margin:0;font-size:.8rem;color:#475569;line-height:1.5;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.rs-pbtns{display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;margin-top:auto}
.rs-pbtn{display:inline-flex;align-items:center;gap:5px;min-height:34px;padding:.4rem .75rem;border-radius:8px;border:none;font-size:.76rem;font-weight:800;cursor:pointer;text-decoration:none;white-space:nowrap}
`;

const rise = {
    hidden: { opacity: 0, y: 16, filter: 'blur(5px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)' }
};
const riseReduced = { hidden: { opacity: 0 }, show: { opacity: 1 } };

// One full project card. Outer layer = flies out of the ring. Inner layer = float, tilt, glare.
const ProjectCard = ({ p, i, w, h, x, y, from, reduce, mobile, onKnowMore, onViewDetails }) => {
    const accent = p.color || '#0071ba';
    const isLabeler = p.id === 'labeler';
    const exploreLabel = LABELS[p.id] || 'Explore Portal';
    const tag = p.screenData && p.screenData.tag;
    const base = 0.55 + i * 0.09;                 // text starts after the card has landed
    const item = reduce ? riseReduced : rise;
    const fly = reduce
        ? { x, y, opacity: 0 }
        : { x: from.x - w / 2, y: from.y - h / 2, scale: 0.12, opacity: 0, rotate: (i % 2 ? 1 : -1) * 35 };
    const text = (k) => ({ duration: 0.5, delay: base + k * 0.07, ease: [0.16, 1, 0.3, 1] });

    const [hovered, setHovered] = useState(false);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const rotX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 150, damping: 16 });
    const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 16 });
    const gx = useTransform(mx, [-0.5, 0.5], ['0%', '100%']);
    const gy = useTransform(my, [-0.5, 0.5], ['0%', '100%']);
    const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.4), transparent 55%)`;

    const onMove = (e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
    };
    const onLeave = () => {
        mx.set(0);
        my.set(0);
        setHovered(false);
    };

    // idle: steady card (no bobbing or 3D wobble). hover: subtle elevation.
    const innerAnimate = reduce
        ? { y: 0, scale: 1, boxShadow: CARD_SHADOW }
        : hovered
            ? { y: -4, scale: 1.01, boxShadow: `0 20px 40px -16px ${accent}66` }
            : { y: 0, scale: 1, boxShadow: CARD_SHADOW };
    const innerTransition = reduce
        ? { duration: 0 }
        : { default: { duration: 0.22, ease: 'easeOut' } };

    return (
        <motion.div
            className={mobile ? 'rs-pwrap rs-pwrap--mobile' : 'rs-pwrap'}
            style={mobile ? { width: '100%', height: 'auto', zIndex: 5 } : { width: w, height: h, zIndex: hovered ? 20 : 5 }}
            initial={mobile ? { opacity: 0, y: 12 } : fly}
            animate={mobile ? { opacity: 1, y: 0 } : { x, y, scale: 1, opacity: 1, rotate: 0 }}
            exit={mobile ? { opacity: 0 } : { ...fly, transition: { duration: 0.45, delay: i * 0.02 } }}
            transition={mobile ? { duration: 0.25, delay: i * 0.05 } : { type: 'spring', stiffness: 90, damping: 16, delay: 0.15 + i * 0.09 }}
        >
            <motion.article
                className="rs-pcard"
                animate={innerAnimate}
                transition={innerTransition}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={onLeave}
            >
                <motion.div
                    className="rs-glare"
                    style={{ background: glare, opacity: hovered && !reduce ? 1 : 0 }}
                />
                <motion.div
                    className="rs-pbar"
                    style={{
                        background: `linear-gradient(90deg, ${accent} 0%, rgba(255,255,255,.75) 50%, ${accent} 100%)`,
                        backgroundSize: '200% 100%',
                        transformOrigin: 'left center'
                    }}
                    initial={{ scaleX: 0 }}
                    animate={reduce ? { scaleX: 1 } : { scaleX: 1, backgroundPositionX: ['0%', '200%'] }}
                    transition={{
                        scaleX: { duration: 0.7, delay: base, ease: [0.16, 1, 0.3, 1] },
                        backgroundPositionX: { duration: 3.2, repeat: Infinity, ease: 'linear' }
                    }}
                />
                <div className="rs-pimg" style={{ height: mobile ? 175 : Math.round(h * 0.36) }}>
                    <motion.img
                        src={p.image}
                        alt={p.tagline ? `${p.name} — ${p.tagline}` : p.name}
                        draggable={false}
                        initial={{ scale: 1.04 }}
                        animate={{ scale: 1.04 }}
                        transition={{ duration: 0.3 }}
                        onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMG;
                        }}
                    />
                    {!reduce ? (
                        <motion.span
                            className="rs-shine"
                            style={{ skewX: -20 }}
                            initial={{ x: '-130%' }}
                            animate={{ x: '330%' }}
                            transition={{ duration: 1.1, delay: base + 0.1, ease: 'easeInOut' }}
                        />
                    ) : null}
                    {tag ? (
                        <motion.span
                            className="rs-chip"
                            style={{ background: accent }}
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: base + 0.1 }}
                        >
                            <span className="rs-chipdot" />
                            {tag}
                        </motion.span>
                    ) : null}
                </div>
                <div className="rs-pbody">
                    <motion.h3
                        className="rs-pname"
                        style={{ color: accent }}
                        variants={item}
                        initial="hidden"
                        animate="show"
                        transition={text(0)}
                    >
                        <a
                            href={`/software/${p.slug || p.id}`}
                            style={{ color: 'inherit', textDecoration: 'none' }}
                        >
                            {p.titlePrimary}{' '}
                            <span style={{ color: '#0f172a' }}>{p.titleSecondary}</span>
                        </a>
                    </motion.h3>
                    <motion.div className="rs-ptag" variants={item} initial="hidden" animate="show" transition={text(1)}>
                        {p.tagline}
                    </motion.div>
                    <motion.p className="rs-ppara" variants={item} initial="hidden" animate="show" transition={text(2)}>
                        {p.authenticParagraph}
                    </motion.p>
                    <div className="rs-pbtns">
                        {onKnowMore ? (
                            <motion.button
                                type="button"
                                className="rs-pbtn"
                                style={{ background: '#0071ba', color: '#fff' }}
                                variants={item}
                                initial="hidden"
                                animate="show"
                                transition={text(3)}
                                whileHover={reduce ? undefined : { y: -2, scale: 1.06 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => onKnowMore(p)}
                            >
                                Enquiry Now
                                <span style={{ display: 'inline-flex' }}>
                                    <ArrowRight size={14} />
                                </span>
                            </motion.button>
                        ) : null}
                        {onViewDetails ? (
                            <motion.button
                                type="button"
                                className="rs-pbtn"
                                style={{ background: '#fff', color: '#0071ba', border: '1.5px solid #bfdbfe' }}
                                variants={item}
                                initial="hidden"
                                animate="show"
                                transition={text(5)}
                                whileHover={reduce ? undefined : { y: -2, scale: 1.06 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => onViewDetails(p.id)}
                            >
                                Full specs <ChevronRight size={14} />
                            </motion.button>
                        ) : null}
                    </div>
                </div>
            </motion.article>
        </motion.div>
    );
};

export const ProductOrbitShowcase = ({
    products = [],
    onViewDetails,
    onKnowMore,
    eyebrow = '',
    title = 'Featured ATPL',
    titleAccent = 'Software Ecosystem',
    subtitle = ''
}) => {
    const n = products.length;
    const reduce = useReducedMotion();
    const sectionRef = useRef(null);
    const stageRef = useRef(null);
    const inView = useInView(sectionRef, { once: true, amount: 0.2 });
    const [width, setWidth] = useState(1100);
    const [phase, setPhase] = useState('split'); // render full cards immediately for SSR & zero duplicate section
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const measure = () => {
            if (stageRef.current) setWidth(stageRef.current.clientWidth || 1100);
        };
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, []);

    const mobile = width < 700;
    const reps = n ? Math.ceil(26 / n) : 1;
    const total = n * reps;
    const ringH = mobile ? 480 : 660;
    const R = Math.min(width * 0.3, ringH * 0.4);

    // full-card grid maths
    const cols = width < 640 ? 1 : width < 980 ? 2 : Math.min(Math.max(n, 1), 4);
    const cardW = (width - GAP * (cols - 1)) / cols;
    const cardH = width < 640 ? 470 : 450;
    const rows = Math.ceil(n / cols);
    const gridH = rows * cardH + (rows - 1) * GAP + 24;
    const ringCenter = { x: width / 2, y: ringH / 2 };

    // collapse -> ring -> split (and stay split). Starts only once the section is on screen; skip ring only for reduced motion.
    useEffect(() => {
        if (!n) return undefined;
        if (reduce) {
            setPhase('split');
            return undefined;
        }
        if (!inView) return undefined;
        let t;
        if (phase === 'collapse') {
            t = setTimeout(() => setPhase('ring'), 700);
        } else if (phase === 'ring') {
            t = setTimeout(() => setPhase('split'), RING_MS);
        }
        return () => clearTimeout(t);
    }, [phase, n, inView, mobile, reduce]);

    const sizes = useMemo(
        () =>
            Array.from({ length: total }, (_, s) => {
                const w = (mobile ? 46 : 74) + rand(s + 3) * (mobile ? 30 : 60);
                return { w, h: w * 0.64, z: (rand(s + 11) - 0.5) * 16 };
            }),
        [total, mobile]
    );

    if (!n) return null;

    const stateFor = (s) => {
        const a = (s / total) * TAU - Math.PI / 2;
        const cx = Math.cos(a);
        const sy = Math.sin(a);
        if (phase === 'collapse') {
            return { x: 0, y: 0, scale: 0, opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, boxShadow: SHADOW };
        }
        if (phase === 'ring') {
            return { x: cx * R, y: sy * R, scale: 1, opacity: 1, rotate: sizes[s].z, rotateX: sy * 22, rotateY: -cx * 50, boxShadow: SHADOW };
        }
        // split: the small ring cards burst outward and fade as the full cards open
        return { x: cx * R * 2.4, y: sy * R * 2.4, scale: 0.3, opacity: 0, rotate: sizes[s].z * 4, rotateX: sy * 22, rotateY: -cx * 50, boxShadow: SHADOW };
    };

    const ringCards = [];
    const renderTotal = mounted ? total : n;
    for (let s = 0; s < renderTotal; s += 1) {
        const p = products[s % n];
        const delay = phase === 'ring' ? s * 0.06 : phase === 'split' ? s * 0.015 : 0;
        const dur = phase === 'ring' ? 1.4 : phase === 'split' ? 0.8 : 0.7;
        ringCards.push(
            <motion.div
                key={s}
                className="rs-card"
                role="button"
                tabIndex={phase === 'ring' ? 0 : -1}
                aria-label={p.name}
                onClick={() => { if (phase === 'ring') setPhase('split'); }}
                onKeyDown={(e) => { if (e.key === 'Enter' && phase === 'ring') setPhase('split'); }}
                initial={false}
                animate={stateFor(s)}
                transition={{ duration: dur, delay, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    width: sizes[s].w,
                    height: sizes[s].h,
                    marginLeft: -sizes[s].w / 2,
                    marginTop: -sizes[s].h / 2,
                    transformPerspective: 1100,
                    zIndex: 1,
                    cursor: phase === 'ring' ? 'pointer' : 'default'
                }}
            >
                <img
                    src={p.image}
                    alt={s < n ? (p.imageAlt || (p.tagline ? `${p.name} — ${p.tagline}` : p.name)) : ''}
                    aria-hidden={s >= n ? 'true' : undefined}
                    draggable={false}
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMG;
                    }}
                />
            </motion.div>
        );
    }

    return (
        <section ref={sectionRef} id="software-interactive-showcase" className="rs-section">
            <style>
                {CSS}
            </style>
            <div className="rs-wrap">
                <div className="rs-head">
                    {eyebrow && (
                        <div className="rs-pill">
                            {eyebrow}
                        </div>
                    )}
                    <h3 className="rs-title">
                        {title}{' '}
                        <span style={{ color: '#0071ba' }}>
                            {titleAccent}
                        </span>
                    </h3>
                    {subtitle && (
                        <p className="rs-sub">
                            {subtitle}
                        </p>
                    )}
                </div>

                <motion.div
                    ref={stageRef}
                    className="rs-stage"
                    initial={false}
                    animate={mobile ? { height: phase === 'split' ? 'auto' : ringH } : { height: phase === 'split' ? gridH : ringH }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div
                        className="rs-ringlayer"
                        style={{ height: ringH, pointerEvents: phase === 'ring' ? 'auto' : 'none' }}
                    >
                        {ringCards}
                    </div>

                    {mobile ? (
                        phase === 'split' ? (
                            <div className="rs-mobile-grid">
                                {products.map((p, i) => (
                                    <ProjectCard
                                        key={p.id}
                                        p={p}
                                        i={i}
                                        w={cardW}
                                        h={cardH}
                                        x={0}
                                        y={0}
                                        from={ringCenter}
                                        reduce={reduce}
                                        mobile={true}
                                        onKnowMore={onKnowMore}
                                        onViewDetails={onViewDetails}
                                    />
                                ))}
                            </div>
                        ) : null
                    ) : (
                        <AnimatePresence>
                            {phase === 'split'
                                ? products.map((p, i) => (
                                    <ProjectCard
                                        key={p.id}
                                        p={p}
                                        i={i}
                                        w={cardW}
                                        h={cardH}
                                        x={(i % cols) * (cardW + GAP)}
                                        y={Math.floor(i / cols) * (cardH + GAP)}
                                        from={ringCenter}
                                        reduce={reduce}
                                        mobile={false}
                                        onKnowMore={onKnowMore}
                                        onViewDetails={onViewDetails}
                                    />
                                ))
                                : null}
                        </AnimatePresence>
                    )}
                </motion.div>
            </div>
        </section>
    );
};

export default ProductOrbitShowcase;