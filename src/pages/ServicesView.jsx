import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { 
  Headphones, 
  ShieldCheck, 
  Wrench, 
  Clock, 
  CheckCircle2, 
  Send, 
  Sparkles, 
  PhoneCall, 
  AlertCircle, 
  Zap, 
  Layers, 
  Check, 
  ArrowRight,
  Settings,
  Flame,
  FileCheck,
  Eye
} from 'lucide-react';
import { ScrollReveal } from '../components/ui/scroll-reveal';

export const ServicesView = () => {
  const { openDemoModal } = useApp();
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeTopic, setActiveTopic] = useState('all');

  const topics = [
    { id: 'all', label: 'All Services & AMC' },
    { id: 'amc-tiers', label: 'Structured AMC Tiers' },
    { id: 'quick-dispatch', label: 'Urgent Dispatch & SLA' },
    { id: 'scope', label: 'Comprehensive Engineering Scope' },
    { id: 'faqs', label: 'AMC FAQs' }
  ];

  const scrollToSection = (id) => {
    setActiveTopic(id);
    if (id === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const faqs = [
    {
      q: 'What is included in an ATPL Annual Maintenance Contract (AMC)?',
      a: 'ATPL AMCs cover comprehensive hardware maintenance (scanners, RFID portals, printers, and handhelds), optical sensor cleaning and calibration, routine firmware updates, quarterly on-site audits, priority emergency breakdown dispatch, and buffer spare parts stocking.'
    },
    {
      q: 'How fast is your emergency on-site engineer dispatch SLA?',
      a: 'Under our Enterprise 24/7 AMC tier, we guarantee an on-site engineer response time of under 4 hours across major industrial corridors (Chennai, Bangalore, NCR, Pune, Ahmedabad). For plants running continuous 24/7 manufacturing operations, we provide Resident On-Site Engineers.'
    },
    {
      q: 'Do you support multi-vendor barcode and RFID hardware?',
      a: 'Yes, our certified automation engineers service and maintain ATPL integrated systems as well as standard industrial OEM hardware including Zebra, Honeywell, Cognex, Datalogic, SATO, and TSC printers and scanners.'
    },
    {
      q: 'How do we log and track support tickets?',
      a: 'You can raise a support ticket directly through this portal, call our 24/7 direct toll-free hotline, or message our dedicated WhatsApp dispatch desk. Each ticket is assigned a priority level and tracked against our strict SLA timer.'
    }
  ];

  return (
    <div className="section" style={{ paddingTop: '4rem' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge badge-cyan" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={14} />
            <span>ANNUAL MAINTENANCE CONTRACTS (AMC) & SUPPORT</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: '#0f172a', marginBottom: '1rem', fontWeight: 800 }}>
            Guaranteed SLAs &amp; <span className="gradient-text">24/7 Engineering Field Services</span>
          </h1>
          <p style={{ color: '#475569', fontSize: '1.02rem', lineHeight: 1.65, marginBottom: '2.25rem' }}>
            Keep your production lines running at peak OEE with structured Annual Maintenance Contracts (AMC). From ISO-grade optical calibration and hot-swap hardware spares to 24/7 software support, our field engineers protect your uptime with measurable SLAs.
          </p>

          {/* Submenu Topic Pills */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.65rem',
            justifyContent: 'center',
            maxWidth: '920px',
            margin: '0 auto'
          }}>
            {topics.map(t => (
              <button
                key={t.id}
                onClick={() => scrollToSection(t.id)}
                style={{
                  backgroundColor: activeTopic === t.id ? '#0071ba' : '#ffffff',
                  border: activeTopic === t.id ? '1.5px solid #0071ba' : '1.5px solid #cbd5e1',
                  color: activeTopic === t.id ? '#ffffff' : '#0f172a',
                  padding: '0.55rem 1.15rem',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  fontWeight: activeTopic === t.id ? 700 : 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: activeTopic === t.id ? '0 4px 15px rgba(0, 113, 186, 0.25)' : '0 1px 3px rgba(15, 23, 42, 0.04)'
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Official Pillars from atplgroup.com/amc-service/ */}
        <ScrollReveal variant="fade-up" distance={35} duration={0.65}>
          <div style={{ marginBottom: '4.5rem' }}>
            <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 2.5rem auto' }}>
              <div className="badge badge-cyan" style={{ marginBottom: '0.5rem' }}>ATPL SERVICE EXCELLENCE</div>
              <h2 style={{ fontSize: '2.1rem', color: '#0f172a', fontWeight: 800 }}>
                The Four Pillars of ATPL Maintenance &amp; Engineering Support
              </h2>
              <p style={{ color: '#475569', fontSize: '0.95rem', marginTop: '0.5rem' }}>
                From ISO-standard hardware testing to 24/7 software emergency hotlines and nationwide on-site engineer deployment.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.75rem' }}>
              {/* Pillar 1: Hardware */}
              <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderTop: '3px solid #0071ba' }}>
                <div>
                  <div style={{ width: '46px', height: '46px', borderRadius: '10px', background: '#eff6ff', border: '1px solid #bfdbfe', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <Wrench size={22} color="#0071ba" />
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#0071ba', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                    ISO STANDARDS &amp; CALIBRATION
                  </div>
                  <h3 style={{ color: '#0f172a', fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.85rem' }}>
                    Hardware Maintenance
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
                    Every deployment follows strict ISO 9001:2015 quality protocols. Our QA engineering team conducts pre-delivery inspections and manages preventive maintenance for printers, scanners, and handheld fleets directly at your plant.
                  </p>
                </div>
                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: '0.8rem', color: '#0071ba', fontWeight: 700 }}>
                    ✓ Printers, Scanners &amp; Handhelds
                  </span>
                </div>
              </div>

              {/* Pillar 2: Software */}
              <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderTop: '3px solid #059669' }}>
                <div>
                  <div style={{ width: '46px', height: '46px', borderRadius: '10px', background: '#ecfdf5', border: '1px solid #a7f3d0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <Layers size={22} color="#059669" />
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#059669', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                    24/7 DEDICATED ONLINE DESK
                  </div>
                  <h3 style={{ color: '#0f172a', fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.85rem' }}>
                    Software AMC (24/7)
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
                    Round-the-clock 24/7 online AMC coverage for both ATPL proprietary platforms and existing plant software—backed by complete project documentation and proactive monitoring to prevent unplanned line stoppages.
                  </p>
                </div>
                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 700 }}>
                    ✓ Round-the-clock 24/7 Live Support
                  </span>
                </div>
              </div>

              {/* Pillar 3: Installation & Training */}
              <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderTop: '3px solid #d97706' }}>
                <div>
                  <div style={{ width: '46px', height: '46px', borderRadius: '10px', background: '#fffbeb', border: '1px solid #fde68a', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <Settings size={22} color="#d97706" />
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#b45309', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                    DEMOS, CALIBRATION &amp; INDEPENDENCE
                  </div>
                  <h3 style={{ color: '#0f172a', fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.85rem' }}>
                    Installation &amp; Training
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
                    On-site product demonstrations, sensor calibration, and hands-on operator training led by field engineers and QA specialists—empowering your plant team to run daily operations independently.
                  </p>
                </div>
                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: '0.8rem', color: '#b45309', fontWeight: 700 }}>
                    ✓ On-site Staff Hands-on Training
                  </span>
                </div>
              </div>

              {/* Pillar 4: Onsite service (PAN India) */}
              <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderTop: '3px solid #7c3aed' }}>
                <div>
                  <div style={{ width: '46px', height: '46px', borderRadius: '10px', background: '#f5f3ff', border: '1px solid #ddd6fe', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <ShieldCheck size={22} color="#7c3aed" />
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#6d28d9', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                    NATIONWIDE FIELD DISPATCH
                  </div>
                  <h3 style={{ color: '#0f172a', fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.85rem' }}>
                    PAN-India Onsite Service
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
                    Nationwide field service deploying skilled engineers directly to your facility for scheduled health checks, preventive audits, and rapid fault resolution before minor wear becomes downtime.
                  </p>
                </div>
                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: '0.8rem', color: '#6d28d9', fontWeight: 700 }}>
                    ✓ Scheduled Health Checks &amp; Preventive Audits
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Quick Service Request Action Strip */}
        <div id="quick-dispatch" className="glass-card" style={{
          padding: '1.75rem 2.5rem',
          marginBottom: '4rem',
          marginTop: '2.5rem',
          background: 'linear-gradient(90deg, #eff6ff 0%, #f0f9ff 100%)',
          border: '1.5px solid #bfdbfe',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
              <span className="pulse-dot"></span>
              <span style={{ color: '#0f172a', fontWeight: 800, fontSize: '1.1rem' }}>Need Immediate Field Service or Hardware Calibration?</span>
            </div>
            <p style={{ color: '#475569', fontSize: '0.88rem', margin: 0 }}>
              Raise an urgent ticket for quick engineer dispatch, printhead replacement, or scanner alignment.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => openDemoModal({ mode: 'service', solution: 'Urgent AMC Service Ticket', notes: 'Urgent breakdown / support dispatch request.' })}
              className="btn btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Wrench size={16} />
              <span>Raise Service Ticket</span>
            </button>
            <a
              href="https://wa.me/917200157626?text=Hello%20ATPL%20Field%20Service%20Desk%2C%20I%20need%20urgent%20AMC%20maintenance%20%2F%20service%20dispatch."
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <PhoneCall size={16} color="#059669" />
              <span>WhatsApp Service Desk</span>
            </a>
          </div>
        </div>

        {/* SLA Tiers Grid */}
        <div id="amc-tiers" style={{ textAlign: 'center', marginBottom: '2.5rem', scrollMarginTop: '6rem' }}>
          <div className="badge badge-emerald" style={{ marginBottom: '0.5rem' }}>STRUCTURED AMC TIERS</div>
          <h2 style={{ fontSize: '2rem', color: '#0f172a' }}>Choose the Right SLA Coverage for Your Plant</h2>
        </div>

        <div className="grid-3" style={{ gap: '2rem', marginBottom: '4.5rem' }}>
          
          {/* Tier 1 */}
          <motion.div 
            className="glass-card" 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div>
              <div className="badge badge-cyan" style={{ marginBottom: '1rem' }}>Tier 1: Standard</div>
              <h3 style={{ fontSize: '1.5rem', color: '#0f172a', marginBottom: '0.5rem', fontWeight: 800 }}>Standard Business AMC</h3>
              <p style={{ color: '#475569', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
                Ideal for single-shift distribution centers, standard warehouse hubs, and non-continuous packaging lines.
              </p>
              
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#0071ba', fontFamily: 'var(--font-mono)', marginBottom: '1.5rem' }}>
                8-Hour SLA
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.88rem', color: '#334155' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#059669" /> <span>Business hours remote helpdesk (9 AM - 7 PM)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#059669" /> <span>Quarterly on-site preventive audit &amp; cleaning</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#059669" /> <span>Annual firmware upgrades &amp; driver patches</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#059669" /> <span>Discounted rates on consumable printheads &amp; batteries</span>
                </li>
              </ul>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openDemoModal({ mode: 'service', solution: 'Standard 8-Hour AMC', notes: 'Request for Standard AMC Contract proposal.' })}
              className="btn btn-secondary"
              style={{ marginTop: '2rem', width: '100%', cursor: 'pointer' }}
            >
              Select Standard AMC
            </motion.button>
          </motion.div>

          {/* Tier 2 */}
          <motion.div 
            className="glass-card" 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            style={{
              padding: '2.5rem',
              border: '2px solid #0071ba',
              boxShadow: '0 18px 40px rgba(0, 113, 186, 0.14)',
              background: 'linear-gradient(180deg, #0b162c 0%, #0f172a 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'visible'
            }}
          >
            <div style={{
              position: 'absolute',
              top: '-13px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'linear-gradient(90deg, #0071ba 0%, #0284c7 100%)',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '0.72rem',
              padding: '0.25rem 1rem',
              borderRadius: '20px',
              letterSpacing: '0.05em',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 12px rgba(0, 113, 186, 0.35)'
            }}>
              MOST POPULAR FOR MANUFACTURING
            </div>

            <div>
              <div className="badge badge-emerald" style={{ marginBottom: '1rem', marginTop: '0.5rem' }}>Tier 2: 24/7 Enterprise</div>
              <h3 style={{ fontSize: '1.5rem', color: '#ffffff', marginBottom: '0.5rem', fontWeight: 800 }}>Enterprise 24/7 AMC</h3>
              <p style={{ color: '#cbd5e1', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
                Designed for high-speed pharmaceutical packaging, automotive assembly lines, and 24/7 fulfillment centers.
              </p>
              
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#34d399', fontFamily: 'var(--font-mono)', marginBottom: '1.5rem' }}>
                4-Hour On-Site SLA
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.88rem', color: '#e2e8f0' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#34d399" /> <span>24/7 round-the-clock priority emergency hotline</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#34d399" /> <span>Guaranteed 4-hour on-site engineer dispatch SLA</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#34d399" /> <span>Free hot-swap replacement standby units during repair</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#34d399" /> <span>Monthly OEE &amp; barcode scan grade optimization audit</span>
                </li>
              </ul>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openDemoModal({ mode: 'service', solution: 'Enterprise 24/7 AMC', notes: 'Request for Enterprise 24/7 AMC Contract proposal with 4h SLA.' })}
              className="btn btn-primary"
              style={{ marginTop: '2rem', width: '100%', cursor: 'pointer' }}
            >
              Select Enterprise 24/7 AMC
            </motion.button>
          </motion.div>

          {/* Tier 3 */}
          <motion.div 
            className="glass-card" 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div>
              <div className="badge badge-purple" style={{ marginBottom: '1rem' }}>Tier 3: Continuous Operations</div>
              <h3 style={{ fontSize: '1.5rem', color: '#0f172a', marginBottom: '0.5rem', fontWeight: 800 }}>Resident Engineer AMC</h3>
              <p style={{ color: '#475569', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
                Full-time ATPL automation engineers permanently stationed inside your facility with on-site spare inventory.
              </p>
              
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#6d28d9', fontFamily: 'var(--font-mono)', marginBottom: '1.5rem' }}>
                Instant Zero-Delay SLA
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.88rem', color: '#334155' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#059669" /> <span>Dedicated engineer(s) stationed at your plant</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#059669" /> <span>On-site consignment spare parts &amp; hot-swap vault</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#059669" /> <span>Daily shift changeover inspections &amp; calibration</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="#059669" /> <span>Continuous shopfloor operator training &amp; certifications</span>
                </li>
              </ul>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openDemoModal({ mode: 'service', solution: 'Resident Engineer AMC', notes: 'Request for Resident Engineer AMC proposal.' })}
              className="btn btn-secondary"
              style={{ marginTop: '2rem', width: '100%', cursor: 'pointer' }}
            >
              Select Resident AMC
            </motion.button>
          </motion.div>

        </div>

        {/* What AMC Covers */}
        <div id="scope" className="glass-card" style={{ padding: '3rem', background: '#f8fafc', marginBottom: '4rem', scrollMarginTop: '6rem' }}>
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 2.5rem auto' }}>
            <h3 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '0.5rem' }}>
              Comprehensive Scope of ATPL Field Maintenance
            </h3>
            <p style={{ color: '#475569', fontSize: '0.94rem' }}>
              We take complete lifecycle responsibility for the health of your industrial track &amp; trace, scanning, printing, and optical inspection equipment.
            </p>
          </div>

          <div className="grid-3" style={{ gap: '1.5rem' }}>
            {[
              {
                icon: Eye,
                title: 'Optical Cleaning & Calibration',
                desc: 'Precision laser lens cleaning, focal length calibration, and ambient lighting adjustment for barcode verifiers and vision cameras.'
              },
              {
                icon: Zap,
                title: 'Printhead & Platen Care',
                desc: 'Thermal printhead resistance testing, platen roller resurfacing, and ribbon tension balancing to avoid barcode grading drops.'
              },
              {
                icon: ShieldCheck,
                title: 'RFID Portal Tuning',
                desc: 'Power output calibration, RF reflection filtering, and antenna radiation pattern alignment for 100% read reliability.'
              },
              {
                icon: Settings,
                title: 'Firmware & Security Patches',
                desc: 'Scheduled software updates, security vulnerability remediation, and database index optimization for WMS and serialization servers.'
              },
              {
                icon: FileCheck,
                title: 'Audit & Compliance Reports',
                desc: 'Periodic ISO/IEC 15415 scan verification audit certificates for your FDA, DSCSA, or European export compliance binders.'
              },
              {
                icon: Headphones,
                title: '24/7 Telemetry Diagnostics',
                desc: 'Remote edge monitoring detecting degraded signal strength or micro-errors before an unexpected machine line stoppage occurs.'
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(15, 23, 42, 0.03)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: '#eff6ff', border: '1px solid #bfdbfe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={18} color="#0071ba" />
                    </div>
                    <h4 style={{ color: '#0f172a', fontSize: '1.05rem', margin: 0 }}>{item.title}</h4>
                  </div>
                  <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: 1.55, margin: 0 }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQs */}
        <div id="faqs" style={{ maxWidth: '850px', margin: '0 auto', scrollMarginTop: '6rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.8rem', color: '#0f172a' }}>Frequently Asked Questions About AMC</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                className="glass-card"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.15 }}
                style={{ padding: '1.5rem', cursor: 'pointer' }}
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <h4 style={{ color: '#0f172a', fontSize: '1.05rem', margin: 0 }}>{faq.q}</h4>
                  <span style={{ color: '#0071ba', fontSize: '1.25rem', fontWeight: 800, flexShrink: 0 }}>
                    {activeFaq === i ? '−' : '+'}
                  </span>
                </div>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.6, marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0', marginBottom: 0 }}>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
