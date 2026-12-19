import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ATPL_STATS } from '../../config/stats';
import { Editable } from '../editor/Editable';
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
  ArrowRight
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
      title: 'Requirement Brief',
      desc: 'Share your application, operating environment, barcode or RFID requirements, expected volumes and integration needs.',
      icon: ClipboardList
    },
    {
      num: '02',
      title: 'On-Site RF & Line Survey',
      desc: 'Where required, assess the facility, workflow, RF conditions, conveyor or production-line setup and hardware placement.',
      icon: SearchCheck
    },
    {
      num: '03',
      title: 'Live Hardware Demo',
      desc: 'Review suitable hardware and validate scanning, printing, RFID or marking performance against the intended application.',
      icon: PlayCircle
    },
    {
      num: '04',
      title: 'Itemized Bill of Materials',
      desc: 'Receive a structured quotation covering the recommended equipment, accessories and relevant solution components.',
      icon: FileSpreadsheet
    },
    {
      num: '05',
      title: 'Installation & Go-Live',
      desc: 'Plan installation, configuration, testing and handover according to the agreed project scope.',
      icon: Truck
    },
    {
      num: '06',
      title: 'AMC & SLA Support',
      desc: 'Discuss available support, maintenance and service arrangements based on the selected products and agreed service terms.',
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
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', fontWeight: 900, color: '#0f172a', margin: '0 0 0.75rem 0', letterSpacing: '-0.025em' }}>
            <Editable id="home.trust.how-hardware-procurement-deployment-55d9c5">How Hardware Procurement &amp; Deployment Works</Editable>
          </h2>
          <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
            <Editable id="home.trust.from-hardware-sizing-and-b9ec4a">From requirement assessment and product selection to installation and after-sales support, our team helps you plan your hardware deployment.</Editable>
          </p>
        </div>

        <style>{`
          .atpl-buying-steps-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 1.25rem;
          }
          @media (max-width: 960px) {
            .atpl-buying-steps-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }
          @media (max-width: 620px) {
            .atpl-buying-steps-grid {
              grid-template-columns: 1fr;
            }
          }
        `}</style>
        <div className="atpl-buying-steps-grid">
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
                  height: '100%',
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
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              openDemoModal({ mode: 'hardware', solution: 'Hardware & AIDC Enquiry', notes: 'Initiated from Hardware Buying & Deployment section' });
            }}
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
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(0, 113, 186, 0.28)'
            }}
          >
            <span>Request a Hardware Consultation</span>
            <ArrowRight size={16} />
          </a>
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
      q: 'What products and solutions does Archery Technocrats offer?',
      a: 'Archery Technocrats provides industrial AIDC hardware, barcode scanners, industrial printers, RFID systems, mobile computers, industrial automation equipment and enterprise software solutions for businesses.'
    },
    {
      q: 'Does ATPL provide barcode and RFID solutions for manufacturing industries?',
      a: 'Yes. ATPL offers barcode and RFID hardware and software solutions that support product identification, inventory tracking, manufacturing traceability and warehouse operations.'
    },
    {
      q: 'Which industrial hardware brands does ATPL support?',
      a: 'ATPL works with leading industrial technology brands, including Honeywell, Zebra, Brady, Datalogic and other technology partners. Product availability and compatibility depend on the requirement.'
    },
    {
      q: 'Does ATPL provide industrial barcode scanners and printers?',
      a: 'Yes. ATPL offers industrial barcode scanners, handheld scanners, fixed-mount scanners, thermal barcode printers, RFID printers and related identification equipment.'
    },
    {
      q: 'What software solutions does Archery Technocrats offer?',
      a: 'ATPL offers PerfectFlow360 for business management, PerfectMDM for Android device management, Perfect Labeler for barcode and RFID labeling, and PerfectStock WMS for warehouse management.'
    },
    {
      q: 'Can ATPL integrate barcode and RFID hardware with ERP systems?',
      a: "ATPL provides AIDC hardware and integration-oriented solutions for business operations. Integration requirements involving platforms such as SAP and Oracle can be evaluated based on the customer's existing infrastructure and technical requirements."
    },
    {
      q: 'Does ATPL provide solutions for multiple warehouse and manufacturing locations?',
      a: 'ATPL offers hardware and software solutions that support centralized operations, inventory visibility and multi-location business workflows, depending on the selected product and deployment configuration.'
    },
    {
      q: 'How can I request a quotation for industrial hardware or software?',
      a: 'Contact our team through the website enquiry form, email or phone. Share your product requirements, quantity and application details, and our team can assist you with the appropriate solution and quotation.'
    }
  ];

  return (
    <section
      id="certifications-sla-faq"
      aria-label="Certifications, SLA terms and buyer FAQs"
      style={{
        padding: 'clamp(2.5rem, 4vw, 3.5rem) clamp(1rem, 3vw, 2.5rem)',
        backgroundColor: '#ffffff'
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
        <div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0f172a', margin: '0 0 0.65rem 0', letterSpacing: '-0.02em' }}>
            <Editable id="home.trust.compliance-support-slas-6183b5">Committed to Quality. Focused on Reliability.</Editable>
          </h2>
          <p style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
            <Editable id="home.trust.standard-quality-governance-and-c0eb8f">Our approach to industrial technology is built around quality, reliability and consistent service. We focus on delivering dependable hardware, software and automation solutions that support critical business operations.</Editable>
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {/* CONTENT_TODO: Attach ISO 9001:2015 certificate ref & expiry */}
            <div style={{ padding: '1rem 1.15rem', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#0f172a', fontSize: '0.95rem' }}>
                  <Award size={16} color="#0071ba" />
                  <span>ISO 9001:2015 – Quality Management System</span>
                </strong>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', backgroundColor: '#eff6ff', color: '#005a96', border: '1px solid #bfdbfe' }}>
                  ISO 9001:2015 Certified
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>
                <Editable id="home.trust.quality-system-framework-covering-9b7ee1">Quality system framework covering software engineering, AIDC staging, and plant commissioning.</Editable>
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0f172a', margin: '0 0 0.65rem 0', letterSpacing: '-0.02em' }}>
            <Editable id="home.trust.frequently-asked-buyer-questions-d145eb">Frequently Asked Buyer Questions</Editable>
          </h2>
          <p style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
            <Editable id="home.trust.clear-answers-on-hardware-c41d15">Clear answers on hardware sourcing, SAP/Oracle integration, and field support.</Editable>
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
                  <div
                    style={{
                      display: isOpen ? 'block' : 'none',
                      padding: '0.85rem 1.15rem 1rem 1.15rem',
                      fontSize: '0.88rem',
                      color: '#475569',
                      lineHeight: 1.6,
                      backgroundColor: '#ffffff',
                      borderTop: '1px solid #e2e8f0'
                    }}
                  >
                    {item.a}
                  </div>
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
      solution: 'Installed ATPL fixed RFID portals paired with Perfect Store™ WMS and handheld exceptions.',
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
            <Editable id="home.trust.deployment-case-study-framework-b05a97">Deployment Case Study Framework</Editable>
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

