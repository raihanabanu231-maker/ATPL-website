import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ATPL_STATS } from '../../config/stats';
import {
  ClipboardList,
  SearchCheck,
  PlayCircle,
  FileSpreadsheet,
  Truck,
  Headphones,
  ShieldCheck,
  Award,
  ChevronDown,
  Clock,
  ArrowRight,
  AlertCircle
} from 'lucide-react';

/**
 * 6-Step Industrial Procurement Flow
 * CONTENT_TODO: Confirm step timelines and SLA wording with sales & engineering leadership.
 */
export const HowBuyingWorksSection = () => {
  const { openDemoModal } = useApp();

  const steps = [
    {
      num: '01',
      title: 'Enquiry & Bottleneck Brief',
      desc: 'Share SKU count, barcode or RFID surface, ERP platform (SAP/Oracle), and shift targets.',
      icon: ClipboardList
    },
    {
      num: '02',
      title: 'On-Site Floor Study',
      desc: 'ATPL automation engineers inspect lighting, mounting clearances, PLC signals, and RF interference.',
      icon: SearchCheck
    },
    {
      num: '03',
      title: 'Live Hardware & Software Demo',
      desc: 'Test scanning and edge software directly on your actual labels, parts, and cartons.',
      icon: PlayCircle
    },
    {
      num: '04',
      title: 'Clear Engineering Quote',
      desc: 'Bill of Materials separating ATPL-engineered systems, Partner OEM hardware, and ERP integration.',
      icon: FileSpreadsheet
    },
    {
      num: '05',
      title: 'Staged Factory Deployment',
      desc: 'Lab pre-staging, panel mounting, live ERP sync checks, and operator handover with zero downtime.',
      icon: Truck
    },
    {
      num: '06',
      title: 'AMC & Field Support',
      desc: `Scheduled calibration, hot-swap standby hardware, and ${ATPL_STATS.sla.shortBadgeDisplay} on-site SLA support.`,
      icon: Headphones
    }
  ];

  return (
    <section
      id="how-buying-works"
      aria-label="How ATPL automation procurement works"
      style={{
        padding: 'clamp(3rem, 5vw, 4.5rem) clamp(1rem, 3vw, 2.5rem)',
        backgroundColor: '#f8fafc',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0'
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
          <span style={{
            display: 'inline-block',
            fontSize: '0.75rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#005a96',
            backgroundColor: '#eff6ff',
            border: '1px solid #bfdbfe',
            padding: '0.35rem 0.9rem',
            borderRadius: '999px',
            marginBottom: '0.85rem'
          }}>
            Transparent 6-Step Process
          </span>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', fontWeight: 900, color: '#0f172a', margin: '0 0 0.75rem 0', letterSpacing: '-0.025em' }}>
            How Buying &amp; Deployment Works
          </h2>
          <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
            Every project moves from physical floor study to staged handover with signed engineering checkpoints.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.15rem'
        }}>
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  borderRadius: '16px',
                  padding: '1.4rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                  boxShadow: '0 2px 10px rgba(15, 23, 42, 0.04)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    backgroundColor: '#eff6ff',
                    color: '#0071ba',
                    display: 'grid',
                    placeItems: 'center'
                  }}>
                    <Icon size={19} />
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.82rem', fontWeight: 800, color: '#64748b' }}>
                    STEP {s.num}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{s.title}</h3>
                <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.55, margin: 0 }}>{s.desc}</p>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button
            type="button"
            onClick={() => openDemoModal({ mode: 'engineer', solution: 'Site Study & Step 01 Enquiry', notes: 'Initiated from How Buying Works section' })}
            style={{
              backgroundColor: '#0071ba',
              color: '#ffffff',
              border: 'none',
              borderRadius: '999px',
              padding: '0.8rem 1.75rem',
              fontSize: '0.94rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: '0 4px 14px rgba(0, 113, 186, 0.28)'
            }}
          >
            <span>Start Step 01: Request a Site Study</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

/**
 * Certifications & Support SLA Matrix Placeholder
 * CONTENT_TODO: Populate verified ISO 9001:2015 certificate numbers & scope, and confirm 21 CFR Part 11 documentation.
 */
export const CertificationsAndSlaSection = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: 'What does ATPL build in-house vs supply from partners?',
      a: 'ATPL builds all 9 Perfect software suites in-house along with custom RFID dock portals, vision enclosures, and kiosks. We supply and integrate Partner OEM hardware from Honeywell, Zebra, HID Fargo, Bradma, Datalogic, and SOTI.'
    },
    {
      q: 'How do you connect hardware directly into SAP S/4HANA or Oracle?',
      a: 'Our middleware adapters sync via standard SAP BAPIs/IDocs/OData and Oracle REST APIs, buffering shopfloor scans locally during Wi-Fi drops so zero transactions are lost.'
    },
    {
      q: 'What are your support and emergency SLA response terms?',
      a: `Emergency dispatch covers major South & West India corridors within ${ATPL_STATS.sla.shortBadgeDisplay} under Annual Maintenance Contracts (AMC), with 24/7 WhatsApp/phone triage and standby spares.`
    },
    {
      q: 'Can we validate hardware on our own cartons or etched parts first?',
      a: 'Yes. Step 02–03 includes an on-site floor study and sample-part validation so read rates, fixtures, and ERP payload tests are verified before fleet purchase.'
    }
  ];

  return (
    <section
      id="certifications-sla-faq"
      aria-label="Certifications, SLA terms and buyer FAQs"
      style={{
        padding: 'clamp(3rem, 5vw, 4.5rem) clamp(1rem, 3vw, 2.5rem)',
        backgroundColor: '#ffffff'
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
        <div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0f172a', margin: '0 0 0.65rem 0', letterSpacing: '-0.02em' }}>
            Compliance &amp; Support SLAs
          </h2>
          <p style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
            Standard quality governance and field service terms engineered for audit-ready plants.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {/* CONTENT_TODO: Attach ISO 9001:2015 certificate ref & expiry */}
            <div style={{ padding: '1rem 1.15rem', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#0f172a', fontSize: '0.95rem' }}>
                  <Award size={16} color="#0071ba" />
                  <span>ISO 9001:2015 Quality Management</span>
                </strong>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', backgroundColor: '#eff6ff', color: '#005a96', border: '1px solid #bfdbfe' }}>
                  Certificate Ref Pending Upload
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>
                Quality system framework covering software engineering, AIDC staging, and plant commissioning.
              </p>
            </div>

            {/* CONTENT_TODO: Verify 21 CFR Part 11 compliance status */}
            <div style={{ padding: '1rem 1.15rem', borderRadius: '12px', backgroundColor: '#fffbeb', border: '1px solid #fde68a' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#0f172a', fontSize: '0.95rem' }}>
                  <AlertCircle size={16} color="#b45309" />
                  <span>21 CFR Part 11 Electronic Audit Readiness</span>
                </strong>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fcd34d' }}>
                  Verification Required
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#78350f', lineHeight: 1.5 }}>
                Placeholder capability notice: CSV validation packs for pharmaceutical electronic signatures are supplied only following formal audit review.
              </p>
            </div>

            <div style={{ padding: '1rem 1.15rem', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#0f172a', fontSize: '0.95rem' }}>
                  <Clock size={16} color="#0071ba" />
                  <span>Support &amp; AMC SLA Terms</span>
                </strong>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', backgroundColor: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0' }}>
                  {ATPL_STATS.sla.shortBadgeDisplay} On-Site
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>
                {ATPL_STATS.sla.region} priority dispatch, preventive quarterly calibration, and standby loaner units per AMC tier.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0f172a', margin: '0 0 0.65rem 0', letterSpacing: '-0.02em' }}>
            Frequently Asked Buyer Questions
          </h2>
          <p style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
            Clear answers on hardware sourcing, SAP/Oracle integration, and field support.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  style={{
                    border: '1px solid #cbd5e1',
                    borderRadius: '12px',
                    backgroundColor: '#ffffff',
                    overflow: 'hidden'
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '1rem 1.15rem',
                      background: isOpen ? '#eff6ff' : '#ffffff',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      textAlign: 'left',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      color: '#0f172a',
                      cursor: 'pointer'
                    }}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease'
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0.85rem 1.15rem 1rem 1.15rem', fontSize: '0.88rem', color: '#475569', lineHeight: 1.6, backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Structured Case Study Templates (Problem -> Solution -> Measured Result)
 * CONTENT_TODO: Replace placeholder benchmarks with signed client-approved case numbers.
 */
export const CaseStudyTemplatesSection = () => {
  const templates = [
    {
      sector: 'Automotive & EV Assembly',
      status: 'Template — Client Sign-Off Pending',
      problem: 'High-speed engine & battery cells suffered unreadable etched codes under glare, stalling assembly interlocks.',
      solution: 'ATPL mounted liquid-lens DPM scanners with diffused dome lighting wired to Perfect Trace™.',
      result: 'Verified cell-to-pack genealogy per shift (attach signed OEE/PPM benchmark before release).'
    },
    {
      sector: '3PL & Finished-Goods Dispatch',
      status: 'Template — Client Sign-Off Pending',
      problem: 'Manual pallet barcode checks forced forklift stops at dock doors and delayed SAP goods receipts.',
      solution: 'Installed ATPL fixed RAIN RFID portals paired with Perfect Store™ WMS and handheld exceptions.',
      result: 'Continuous drive-through pallet verification synced to ERP (insert audited dock time delta).'
    },
    {
      sector: 'Pharmaceutical Serialization',
      status: 'Template — Client Sign-Off Pending',
      problem: 'High-speed carton & shipper aggregation lacked offline recovery and standardized audit logs.',
      solution: 'Deployed multi-camera verification stations running Perfect Trace™ & Perfect Audit™.',
      result: 'Structured Item-to-Pallet hierarchy matching export mandates (attach CSV validation summary).'
    }
  ];

  return (
    <section
      id="case-study-templates"
      aria-label="Structured case study summaries"
      style={{
        padding: 'clamp(3rem, 5vw, 4rem) clamp(1rem, 3vw, 2.5rem)',
        backgroundColor: '#f8fafc',
        borderTop: '1px solid #e2e8f0'
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2rem auto' }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.75rem',
            fontWeight: 800,
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            color: '#005a96',
            marginBottom: '0.5rem'
          }}>
            <ShieldCheck size={14} />
            <span>Problem · Solution · Measured Result</span>
          </span>
          <h2 style={{ fontSize: 'clamp(1.65rem, 3vw, 2.25rem)', fontWeight: 900, color: '#0f172a', margin: 0 }}>
            Deployment Case Study Framework
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {templates.map((c) => (
            <article
              key={c.sector}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: '16px',
                padding: '1.4rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.96rem', color: '#0071ba' }}>{c.sector}</strong>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', backgroundColor: '#f1f5f9', color: '#475569' }}>
                  {c.status}
                </span>
              </div>
              <div style={{ fontSize: '0.86rem', color: '#334155', lineHeight: 1.55 }}>
                <strong>Problem:</strong> {c.problem}
              </div>
              <div style={{ fontSize: '0.86rem', color: '#334155', lineHeight: 1.55 }}>
                <strong>Solution:</strong> {c.solution}
              </div>
              <div style={{ fontSize: '0.86rem', color: '#0f172a', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', padding: '0.65rem 0.85rem', borderRadius: '10px', lineHeight: 1.5 }}>
                <strong>Measured Result:</strong> {c.result}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

