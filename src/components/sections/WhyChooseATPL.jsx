import { useEffect, useRef, useState } from "react";

/**
 * WhyChooseATPL: a quiet, self-playing comparison table.
 *
 * Left: what other solutions make you do. Right: what ATPL does instead.
 * When the section scrolls into view it plays by itself, row by row: the old
 * way is struck out and the ATPL answer is written in. Hover to pause, click
 * a row to switch it on or off yourself, or use Pause / Replay below.
 *
 * Usage: <WhyChooseATPL onCta={() => navigate("/contact")} />
 */

const DATA = [
  {
    id: "labeler",
    tab: "Perfect Labeler",
    mark: "barcode",
    pairs: [
      ["Manual Template Coding", "AI Prompt Label Creation", "Describe the label in words, then fine-tune the draft."],
      ["Complex Database Scripts", "Excel & PDF Direct Import", "Map the columns from your file. No scripts."],
      ["Local Desktop Installs", "Cloud Multi-Branch Sync", "Every branch prints the same approved label."],
      ["Per-Printer Seat Licensing", "Zero Extra Printer Fees", "Add printers as your plants grow, at no extra fee."],
      ["Steep Designer Learning Curve", "No Technical Training Needed", "Operators start printing without a training course."],
      ["Paid Encoding Plugins", "Built-In Barcode & RFID", "Encoding ships inside the product, not as an add-on."],
      ["Heavy Workstation Setup", "Instant Browser Deployment", "Open a browser and print. Nothing to install."],
      ["Slow Ticket Escalations", "Direct ATPL Support Desk", "Talk straight to the ATPL team, with no hand-offs."],
    ],
  },
  {
    id: "mdm",
    tab: "Perfect MDM",
    mark: "icon",
    icon: "phone",
    pairs: [
      ["Devices set up one by one", "Bulk Device Enrollment", "Enroll a whole batch of handhelds in one go."],
      ["Apps updated by hand on each device", "Remote App Push", "Push apps and updates to every device from one console."],
      ["Lost devices, lost data", "Remote Lock & Wipe", "Lock or wipe a lost device from anywhere."],
      ["Staff changing device settings", "Kiosk Mode Lockdown", "Limit each device to the apps its job needs."],
      ["No view of the device fleet", "Live Fleet Dashboard", "See the status of every device in one place."],
      ["Separate setup for every branch", "One Policy For All Branches", "Apply the same rules to every plant."],
    ],
  },
  {
    id: "wms",
    tab: "WMS",
    mark: "icon",
    icon: "warehouse",
    pairs: [
      ["Paper pick lists", "Scanner-Guided Picking", "Pickers scan to confirm, so fewer wrong picks."],
      ["Stock counts that stop the floor", "Cycle Counting While You Run", "Count a few locations at a time. No shutdown."],
      ["Not sure where stock is", "Bin-Level Stock Location", "Know the exact bin as soon as it is put away."],
      ["A separate system per warehouse", "Every Warehouse In One View", "Compare stock across sites from one screen."],
      ["Hand-written dispatch paperwork", "Labels & Dispatch Docs Generated", "Print straight from the order."],
      ["ERP updated hours later", "Live ERP Sync", "Stock movements reach your ERP as they happen."],
    ],
  },
];

const ICONS = {
  phone: (<><rect x="12" y="4" width="20" height="36" rx="4" /><path d="M19 9h6" /><circle cx="22" cy="34" r="1.5" /></>),
  warehouse: (<><path d="M5 20L22 8l17 12v18H5z" /><path d="M15 38V26h14v12M15 32h14" /></>),
};

const HOLD_MS = 2800;
const STEP_MS = 1200;

export default function WhyChooseATPL({ onCta, ctaHref = "/contact" }) {
  const [tabId, setTabId] = useState(DATA[0].id);
  const [sel, setSel] = useState(() => new Set());
  const [cur, setCur] = useState(-1);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef(null);

  const tab = DATA.find((d) => d.id === tabId);
  const total = tab.pairs.length;
  const n = sel.size;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReduced(true);
      setAuto(false);
      setSel(new Set(DATA[0].pairs.map((_, i) => i)));
    }
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return setInView(true);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || hover || reduced) return;
    const t = setTimeout(
      () => {
        if (sel.size >= total) {
          setSel(new Set());
          setCur(-1);
          return;
        }
        const next = new Set(sel);
        for (let i = 0; i < total; i++) {
          if (!next.has(i)) {
            next.add(i);
            setCur(i);
            break;
          }
        }
        setSel(next);
      },
      sel.size >= total ? HOLD_MS : sel.size === 0 ? 600 : STEP_MS
    );
    return () => clearTimeout(t);
  }, [auto, inView, hover, reduced, sel, total]);

  const switchTab = (id) => {
    setTabId(id);
    setSel(new Set());
    setCur(-1);
    setAuto(!reduced);
  };

  const toggle = (i) => {
    const next = new Set(sel);
    if (next.has(i)) next.delete(i);
    else {
      next.add(i);
      setCur(i);
    }
    setAuto(false);
    setSel(next);
  };

  const playPause = () => {
    if (auto) return setAuto(false);
    if (sel.size >= total) {
      setSel(new Set());
      setCur(-1);
    }
    setAuto(true);
  };

  const replay = () => {
    setSel(new Set());
    setCur(-1);
    setAuto(true);
  };

  const cta = (e) => {
    if (onCta) {
      e.preventDefault();
      onCta({ product: tab.tab, removed: [...sel].map((i) => tab.pairs[i][0]) });
    }
  };

  return (
    <section className="wc" ref={root} aria-labelledby="wc-title">
      <style>{CSS}</style>

      <header className="wc-head">
        <div>
          <h2 id="wc-title" className="wc-title">Why choose ATPL software solutions</h2>
        </div>
        <div className="wc-tabs" role="tablist" aria-label="Product">
          {DATA.map((d) => (
            <button key={d.id} role="tab" aria-selected={d.id === tabId} className="wc-tab" onClick={() => switchTab(d.id)}>
              {d.tab}
            </button>
          ))}
        </div>
      </header>

      <div className="wc-heads" aria-hidden="true">
        <span className="wc-h wc-h-old">Other solutions</span>
        <span />
        <span className="wc-h wc-h-new">{tab.tab}</span>
      </div>

      <ul className="wc-list" key={tabId} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        {tab.pairs.map(([old, label, detail], i) => {
          const on = sel.has(i);
          return (
            <li key={old} className="wc-row" data-on={on} data-cur={cur === i}>
              <button className="wc-pair" aria-pressed={on} onClick={() => toggle(i)}>
                <span className="wc-old">
                  <span className="wc-old-t">{old}</span>
                </span>

                <span className="wc-node" aria-hidden="true">
                  <svg viewBox="0 0 12 12" width="12" height="12">
                    <path d="M2.5 6.4l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>

                <span className="wc-new">
                  <span className="wc-new-in">
                    <span className="wc-new-txt">
                      <span className="wc-name">{label}</span>
                      <span className="wc-detail">{detail}</span>
                    </span>
                    {tab.mark === "barcode" ? (
                      <span className="wc-bars" aria-hidden="true" />
                    ) : (
                      <svg className="wc-mark" viewBox="0 0 44 44" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {ICONS[tab.icon]}
                      </svg>
                    )}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <footer className="wc-foot">
        <div className="wc-controls">
          <button className="wc-txtbtn" onClick={playPause}>{auto ? "Pause" : "Play"}</button>
          <button className="wc-txtbtn" onClick={replay}>Replay</button>
        </div>
        <p className="wc-count">
          <strong>{n} of {total}</strong> headaches removed
        </p>
        <a className="wc-cta" href={ctaHref} onClick={cta}>Talk to an Engineer</a>
      </footer>
    </section>
  );
}

const CSS = `
.wc{--blue:#0b6cb0;--ink:#13263b;--gray:#5d6f82;--line:#e3ebf3;--red:#c8284a;
  font-family:inherit;color:#13263b;background:transparent;padding:clamp(8px,2vw,24px) 0;max-width:1100px;margin:0 auto;box-sizing:border-box}
.wc *,.wc *::before,.wc *::after{box-sizing:border-box}
.wc button{font:inherit}

.wc-head{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin-bottom:28px}
.wc .wc-title{margin:0;font-size:clamp(26px,3.6vw,38px);line-height:1.1;font-weight:800;letter-spacing:-.025em;color:#13263b}

.wc-tabs{display:flex;gap:24px}
.wc .wc-tab{background:none;border:0;padding:6px 0;cursor:pointer;font-weight:700;font-size:15px;color:#7a8b9c;
  border-bottom:2px solid transparent;transition:color .2s,border-color .2s}
.wc .wc-tab:hover{color:#13263b}
.wc .wc-tab[aria-selected="true"]{color:#0b6cb0;border-bottom-color:#0b6cb0}
.wc-tab:focus-visible,.wc-txtbtn:focus-visible,.wc-cta:focus-visible,.wc-pair:focus-visible{outline:2px solid #0b6cb0;outline-offset:3px}

.wc-heads,.wc-pair{display:grid;grid-template-columns:1fr 44px 1fr;align-items:center}
.wc-heads{padding-bottom:10px;border-bottom:2px solid #13263b}
.wc .wc-h{font-size:14px;font-weight:800}
.wc .wc-h-old{text-align:right;color:#c8284a;padding-right:10px}
.wc .wc-h-new{color:#0b6cb0;padding-left:10px}

.wc-list{list-style:none;margin:0;padding:0;position:relative}
.wc-list::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;margin-left:-1px;background:#e3ebf3}
.wc-row{position:relative;border-bottom:1px solid #e3ebf3;transition:background .4s}
.wc-row[data-cur="true"]{background:#f1f7fc}
.wc-pair{width:100%;background:none;border:0;margin:0;padding:15px 0;cursor:pointer;text-align:left}
.wc-pair:hover .wc-name{color:#0b6cb0}

/* left */
.wc-old{text-align:right;padding-right:10px}
.wc-old-t{position:relative;display:inline-block}
.wc .wc-old-t{font-size:16px;font-weight:500;color:#33465a;transition:color .35s .1s}
.wc-old-t::after{content:"";position:absolute;left:-4px;right:-4px;top:54%;height:2px;background:#c8284a;
  transform:scaleX(0) rotate(-1.2deg);transform-origin:left center;transition:transform .35s cubic-bezier(.7,0,.25,1)}
.wc .wc-row[data-on="true"] .wc-old-t{color:#93a2b1}
.wc-row[data-on="true"] .wc-old-t::after{transform:scaleX(1) rotate(-1.2deg)}

/* centre node on the rule */
.wc-node{position:relative;justify-self:center;width:22px;height:22px;border-radius:50%;background:#fff;border:2px solid #c3d1de;
  color:transparent;display:grid;place-items:center;transition:background .25s,border-color .25s,color .25s}
.wc-row[data-on="true"] .wc-node{background:#0b6cb0;border-color:#0b6cb0;color:#fff}

/* right */
.wc-new{padding-left:10px;min-height:44px;display:flex;align-items:center}
.wc-new-in{display:flex;align-items:center;justify-content:space-between;gap:18px;width:100%;
  clip-path:inset(0 100% 0 0);transition:clip-path .8s steps(14,end)}
.wc-row[data-on="true"] .wc-new-in{clip-path:inset(0 0 0 0)}
.wc-new::before{content:"";flex:1;border-bottom:2px dotted #c9d6e2;transition:opacity .2s}
.wc-row[data-on="true"] .wc-new::before{display:none}
.wc-new-txt{display:block}
.wc .wc-name{display:block;font-size:17px;font-weight:800;line-height:1.25;color:#13263b;transition:color .2s}
.wc .wc-detail{display:block;margin-top:2px;font-size:13.5px;line-height:1.35;color:#5d6f82}
.wc .wc-mark{flex:none;color:#0b6cb0}
.wc-bars{flex:none;width:40px;height:26px;
  background:repeating-linear-gradient(90deg,#0b6cb0 0 2px,transparent 2px 4px,#0b6cb0 4px 5px,transparent 5px 8px,#0b6cb0 8px 11px,transparent 11px 13px)}

/* footer */
.wc-foot{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;margin-top:22px}
.wc-controls{display:flex;gap:18px}
.wc .wc-txtbtn{background:none;border:0;padding:4px 0;cursor:pointer;font-weight:700;font-size:14px;color:#5d6f82;
  text-decoration:underline;text-underline-offset:4px}
.wc .wc-txtbtn:hover{color:#0b6cb0}
.wc .wc-count{margin:0;font-size:15px;color:#5d6f82}
.wc .wc-count strong{color:#13263b;font-variant-numeric:tabular-nums}
.wc .wc-cta{background:#13263b;color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:12px 22px;border-radius:8px;transition:background .2s}
.wc .wc-cta:hover{background:#0b6cb0;color:#fff}

@media (max-width:720px){
  .wc-heads{display:none}
  .wc-list::before{display:none}
  .wc-pair{grid-template-columns:1fr;gap:8px;padding:14px 0}
  .wc-old{text-align:left;padding:0}
  .wc-node{display:none}
  .wc-new{padding-left:0}
  .wc-foot{justify-content:center}
}
@media (prefers-reduced-motion:reduce){
  .wc *,.wc *::before,.wc *::after{transition:none!important;animation:none!important}
}
`;
