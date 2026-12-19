import { Fragment, useEffect, useRef, useState } from "react";

/*
  ATPL Vision & Mission section
  - Words appear one by one (fade + rise + blur-in) when the block scrolls into view.
  - Vision plays first, then Mission, even if both are on screen at once.
  - No dependencies. Styles are included below.
*/

const BLOCKS = [
  {
    label: "Our Vision",
    color: "#1ca0e0", // logo blue
    text: "To be a trusted technology partner that understands and fulfils customers’ product, service and solution needs through reliable, innovative and practical industrial technology.",
  },
  {
    label: "Our Mission",
    color: "#fc3864", // logo pink
    text: "To discover, develop and deliver technology-driven solutions that help customers solve operational challenges, improve productivity, strengthen security and build more efficient business infrastructure.",
  },
];

const STEP = 70; // ms between words (smaller = faster)

export function VisionMissionSection() {
  const refs = useRef([]);
  const free = useRef(0); // time when the previous block finishes, so Mission waits for Vision
  const [state, setState] = useState(BLOCKS.map(() => ({ show: false, base: 0 })));

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const i = Number(entry.target.dataset.i);
          const now = performance.now();
          const base = Math.max(0, free.current - now) + 200;
          free.current = now + base + BLOCKS[i].text.split(" ").length * STEP + 400;
          setState((s) => s.map((x, k) => (k === i ? { show: true, base } : x)));
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="vm">
      <style>{css}</style>
      <div className="vm-inner">
        {BLOCKS.map((b, i) => (
          <div className="vm-block" key={b.label} style={{ "--c": b.color }}>
            <h2 className="vm-label">{b.label}</h2>
            <p
              className="vm-stmt"
              ref={(el) => (refs.current[i] = el)}
              data-i={i}
              aria-label={b.text}
            >
              {b.text.split(" ").map((w, k) => (
                <Fragment key={k}>
                  <span
                    aria-hidden="true"
                    className={"vm-w" + (state[i].show ? " in" : "")}
                    style={{ transitionDelay: state[i].show ? `${state[i].base + k * STEP}ms` : "0ms" }}
                  >
                    {w}
                  </span>{" "}
                </Fragment>
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default VisionMissionSection;

const css = `
.vm{
  --vm-bg:#f3f5f8; --vm-ink:#2c3c44; --vm-muted:#5f6f78;
  background:var(--vm-bg); color:var(--vm-ink); padding:88px 28px;
}
.vm-inner{max-width:980px;margin:0 auto}
.vm-block{padding:8px 0 8px 28px;border-left:5px solid var(--c)}
.vm-block + .vm-block{margin-top:max(72px,18vh)}
.vm-label{margin:0 0 14px;font:600 18px/1.4 system-ui,sans-serif;color:var(--c);filter:brightness(.82)}
.vm-stmt{
  margin:0;max-width:21em;letter-spacing:-.015em;
  font:600 clamp(28px,3.9vw,46px)/1.2 "Bricolage Grotesque","Segoe UI",system-ui,sans-serif;
}
.vm-w{
  display:inline-block;opacity:0;transform:translateY(.45em);filter:blur(7px);
  transition:opacity .5s ease,transform .5s cubic-bezier(.2,.8,.2,1),filter .5s ease;
}
.vm-w.in{opacity:1;transform:none;filter:none}
@media (max-width:640px){
  .vm{padding:56px 20px}
  .vm-block{padding-left:18px}
  .vm-block + .vm-block{margin-top:52px}
}
@media (prefers-reduced-motion:reduce){
  .vm-w{opacity:1;transform:none;filter:none;transition:none}
}
`;
