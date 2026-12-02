import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, Sparkles, Building, Building2, User, Tag, Laptop, Wrench, Briefcase, Factory, FlaskConical, Landmark } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactView = () => {
  const { addLead, siteSettings, setCurrentView } = useApp();
  const [activeTopic, setActiveTopic] = useState('demo');

  const topics = [
    { id: 'demo', label: '3D Plant Demo', icon: Sparkles, solution: '3D Smart Factory & Automation Tour' },
    { id: 'hardware', label: 'Hardware & RFID RFQ', icon: Tag, solution: 'UHF RFID Portals & Scanners' },
    { id: 'software', label: 'Software & WMS Suite', icon: Laptop, solution: 'Perfect Store™ WMS & Serialization' },
    { id: 'amc', label: '24/7 AMC Support Desk', icon: Wrench, solution: 'Emergency Field AMC & Service' },
    { id: 'offices', label: 'Corporate Offices', icon: Building2, solution: null }
  ];

  const handleTopicClick = (topic) => {
    setActiveTopic(topic.id);
    if (topic.id === 'offices') {
      const el = document.getElementById('contact-offices');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (topic.solution) {
      setFormData(prev => ({ ...prev, solution: topic.solution }));
      const el = document.getElementById('contact-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    solution: '3D Smart Factory & Automation Tour',
    budget: '$100,000 - $250,000',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedWaUrl, setSubmittedWaUrl] = useState('');
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [isOfflineSaved, setIsOfflineSaved] = useState(false);

  // Monitor network status and sync offline leads automatically
  React.useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      try {
        const queued = JSON.parse(localStorage.getItem('atpl_offline_leads') || '[]');
        if (queued.length > 0) {
          queued.forEach(lead => addLead(lead));
          localStorage.removeItem('atpl_offline_leads');
          if (siteSettings?.addToast) {
            siteSettings.addToast('Offline Sync', `${queued.length} offline inquiries synchronized to CRM!`, 'success');
          }
        }
      } catch (e) {}
    };

    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [addLead, siteSettings]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const leadPayload = {
      name: formData.name,
      company: formData.company,
      email: formData.email,
      phone: formData.phone,
      solution: formData.solution,
      budget: formData.budget,
      notes: formData.notes,
      priority: 'High',
      source: 'Website Contact Page',
      timestamp: new Date().toISOString()
    };

    setTimeout(() => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        // Offline Fallback
        try {
          const queued = JSON.parse(localStorage.getItem('atpl_offline_leads') || '[]');
          queued.push(leadPayload);
          localStorage.setItem('atpl_offline_leads', JSON.stringify(queued));
          setIsOfflineSaved(true);
        } catch (err) {}
      } else {
        // Online Direct Dispatch
        addLead(leadPayload);
        setIsOfflineSaved(false);

        // Option B: Generate structured WhatsApp notification for ATPL Sales Desk (+91 63808 59963)
        const waLines = [
          `*🔔 NEW ATPL SHOPFLOOR INQUIRY*`,
          `━━━━━━━━━━━━━━━━━━━━━━`,
          `👤 *Name:* ${leadPayload.name || 'Not provided'}`,
          `🏢 *Company:* ${leadPayload.company || 'Not provided'}`,
          `📞 *Phone / WhatsApp:* ${leadPayload.phone || 'Not provided'}`,
          `📧 *Email:* ${leadPayload.email || 'Not provided'}`,
          `⚙️ *Solution:* ${leadPayload.solution || 'Factory Automation'}`,
          leadPayload.budget ? `💰 *Project Scale:* ${leadPayload.budget}` : '',
          leadPayload.notes ? `📝 *Requirements:* ${leadPayload.notes}` : '',
          `━━━━━━━━━━━━━━━━━━━━━━`,
          `🌐 *Source:* ATPL Contact Page`,
          `🕒 *Submitted At:* ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`
        ].filter(Boolean);

        const generatedWaUrl = `https://wa.me/916380859963?text=${encodeURIComponent(waLines.join('\n'))}`;
        setSubmittedWaUrl(generatedWaUrl);

        try {
          window.open(generatedWaUrl, '_blank');
        } catch (err) {}
      }

      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (err) {}

      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        solution: '3D Smart Factory & Automation Tour',
        budget: '$100,000 - $250,000',
        notes: ''
      });
    }, 800);
  };

  return (
    <div className="section" style={{ paddingTop: '4rem' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto 2.5rem auto' }}>
          <div className="badge badge-cyan" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={14} />
            <span>LET'S BUILD THE FUTURE TOGETHER</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: '#0f172a', marginBottom: '1rem', fontWeight: 800 }}>
            Connect with <span className="gradient-text">Our Automation Engineers</span>
          </h1>
          <p style={{ color: '#475569', fontSize: '1.02rem', lineHeight: 1.65, marginBottom: '2.25rem' }}>
            Whether you are planning a new RFID-enabled warehouse, deploying AI vision inspection, or upgrading industrial barcode infrastructure, our experts are ready to assist.
          </p>

          {/* Submenu Topic Pills */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.65rem',
            justifyContent: 'center',
            maxWidth: '900px',
            margin: '0 auto 2.5rem auto'
          }}>
            {topics.map(t => {
              const Icon = t.icon;
              return (
                <motion.button
                  key={t.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => handleTopicClick(t)}
                  style={{
                    backgroundColor: activeTopic === t.id ? '#0071ba' : '#ffffff',
                    border: activeTopic === t.id ? '1.5px solid #0071ba' : '1.5px solid #cbd5e1',
                    color: activeTopic === t.id ? '#ffffff' : '#0f172a',
                    padding: '0.55rem 1.15rem',
                    borderRadius: '10px',
                    fontSize: '0.88rem',
                    fontWeight: activeTopic === t.id ? 700 : 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    boxShadow: activeTopic === t.id ? '0 4px 15px rgba(0, 113, 186, 0.25)' : '0 1px 3px rgba(15, 23, 42, 0.04)'
                  }}
                >
                  <Icon size={15} color={activeTopic === t.id ? '#ffffff' : '#0071ba'} />
                  <span>{t.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* WhatsApp Direct Support Hub (Sales, Software, Service) */}
          <div style={{
            background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 100%)',
            border: '1.5px solid #6ee7b7',
            borderRadius: '16px',
            padding: '1.75rem 2rem',
            maxWidth: '960px',
            margin: '0 auto',
            boxShadow: '0 10px 30px rgba(16, 185, 129, 0.08)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <MessageSquare size={20} color="#059669" />
              <h3 style={{ color: '#0f172a', fontSize: '1.25rem', fontWeight: 800, margin: 0 }}>
                Instant Departmental WhatsApp Direct Channels
              </h3>
            </div>
            <p style={{ color: '#475569', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
              Connect directly with our dedicated technical &amp; sales desks for instant WhatsApp assistance:
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1rem'
            }}>
              {/* 1. Sales Support */}
              <a
                href="https://wa.me/916380859963?text=Hello%20ATPL%20Sales%20Team%2C%20I%20would%20like%20to%20inquire%20about%20Industry%204.0%20hardware%2Fsoftware%20solutions%20and%20request%20a%20quotation."
                target="_blank"
                rel="noreferrer"
                style={{
                  backgroundColor: '#128C7E',
                  color: '#ffffff',
                  padding: '1.1rem 1.25rem',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 14px rgba(18, 140, 126, 0.4)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.backgroundColor = '#25D366';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.backgroundColor = '#128C7E';
                }}
              >
                <Briefcase size={22} />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Sales Support</div>
                  <div style={{ fontSize: '0.78rem', opacity: 0.95 }}>WhatsApp: +91 63808 59963</div>
                  <div style={{ fontSize: '0.72rem', opacity: 0.85 }}>RFQs &amp; Quotations</div>
                </div>
              </a>

              {/* 2. Software Support */}
              <a
                href="https://wa.me/919342173484?text=Hello%20ATPL%20Software%20Support%20Desk%2C%20I%20need%20technical%20assistance%20with%20Perfect%20Store%20WMS%20%2F%20Traceability%20%2F%20Vision%20AI%20software."
                target="_blank"
                rel="noreferrer"
                style={{
                  backgroundColor: '#0071ba',
                  color: '#ffffff',
                  padding: '1.1rem 1.25rem',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 14px rgba(0, 113, 186, 0.4)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.backgroundColor = '#005a96';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.backgroundColor = '#0071ba';
                }}
              >
                <Laptop size={22} />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Software Support</div>
                  <div style={{ fontSize: '0.78rem', opacity: 0.95 }}>WhatsApp: +91 93421 73484</div>
                  <div style={{ fontSize: '0.72rem', opacity: 0.85 }}>WMS, Trace &amp; AI Helpdesk</div>
                </div>
              </a>

              {/* 3. Service & AMC Support */}
              <a
                href="https://wa.me/917200157626?text=Hello%20ATPL%20Field%20Service%20Desk%2C%20I%20need%20urgent%20AMC%20maintenance%20%2F%20engineer%20dispatch%20%2F%20hardware%20calibration%20support."
                target="_blank"
                rel="noreferrer"
                style={{
                  backgroundColor: '#b45309',
                  color: '#ffffff',
                  padding: '1.1rem 1.25rem',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 14px rgba(180, 83, 9, 0.4)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.backgroundColor = '#d97706';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.backgroundColor = '#b45309';
                }}
              >
                <Wrench size={22} />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Service &amp; AMC Support</div>
                  <div style={{ fontSize: '0.78rem', opacity: 0.95 }}>WhatsApp: +91 72001 57626</div>
                  <div style={{ fontSize: '0.72rem', opacity: 0.85 }}>Emergency Field AMC</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid-2" style={{ gap: '2.5rem', alignItems: 'flex-start', marginTop: '2.5rem' }}>
          
          {/* Left: Contact Coordinates */}
          <motion.div 
            id="contact-offices" 
            className="glass-card" 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            style={{ padding: '2.5rem', scrollMarginTop: '6rem' }}
          >
            <h3 style={{ fontSize: '1.45rem', color: '#0f172a', marginBottom: '1.5rem' }}>Corporate Offices &amp; Network</h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#0071ba', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', marginBottom: '0.25rem' }}>
                  <Building2 size={15} /> Head Office (Chennai)
                </strong>
                <p style={{ color: '#475569', fontSize: '0.84rem', lineHeight: 1.5, margin: 0 }}>
                  TIDEL Park, G11 Ground Floor, Canal Bank Road, Taramani, Chennai - 600113
                </p>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#0071ba', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', marginBottom: '0.25rem' }}>
                  <Landmark size={15} /> Registered Office
                </strong>
                <p style={{ color: '#475569', fontSize: '0.84rem', lineHeight: 1.5, margin: 0 }}>
                  275/11, S1, Second Floor, Gandhi Road, West Tambaram, Chennai - 600045
                </p>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#0071ba', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', marginBottom: '0.25rem' }}>
                  <MapPin size={15} /> Branch 1: Bangalore Hub
                </strong>
                <p style={{ color: '#475569', fontSize: '0.84rem', lineHeight: 1.5, margin: 0 }}>
                  Novel Tech Park, 46/4, GB Palya, Kudlu Gate, Bangalore - 560068
                </p>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#0071ba', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', marginBottom: '0.25rem' }}>
                  <FlaskConical size={15} /> Branch 2: Madurai R&amp;D
                </strong>
                <p style={{ color: '#475569', fontSize: '0.84rem', lineHeight: 1.5, margin: 0 }}>
                  TCE, Thiyagarajar College Of Engineering, Madurai - 625015
                </p>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#0071ba', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', marginBottom: '0.25rem' }}>
                  <Wrench size={15} /> Branch 3: Pune Industrial Hub
                </strong>
                <p style={{ color: '#475569', fontSize: '0.84rem', lineHeight: 1.5, margin: 0 }}>
                  102, Suman Business Center, Kalyani Nagar, Pune, Maharashtra - 411014
                </p>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#0071ba', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', marginBottom: '0.25rem' }}>
                  <Factory size={15} /> Branch 4: Hosur Manufacturing Hub
                </strong>
                <p style={{ color: '#475569', fontSize: '0.84rem', lineHeight: 1.5, margin: 0 }}>
                  Plot no-51, 2/749-6 MM.Nagar, Mookandapalli, Hosur - 635126
                </p>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem', backgroundColor: '#eff6ff', padding: '1.25rem', borderRadius: '12px', border: '1px solid #bfdbfe' }}>
              <strong style={{ color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.96rem', marginBottom: '0.5rem' }}>
                <Phone size={16} color="#0071ba" /> Direct Phone &amp; Mobile Desks
              </strong>
              <div style={{ color: '#334155', fontSize: '0.88rem', lineHeight: 1.7, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.5rem' }}>
                <div><strong>Toll Free:</strong> <a href="tel:1800120774777" style={{ color: '#0071ba', fontWeight: 700 }}>1800 120 774777</a></div>
                <div><strong>Chennai Desk:</strong> 044 3553 7618</div>
                <div><strong>Sales / WhatsApp:</strong> <a href="tel:+916380859963" style={{ color: '#047857', fontWeight: 700 }}>+91 63808 59963</a></div>
                <div><strong>Direct Line:</strong> <a href="tel:+917305535993" style={{ color: '#0071ba' }}>+91 73055 35993</a></div>
                <div><strong>Direct Line:</strong> <a href="tel:+917305635993" style={{ color: '#0071ba' }}>+91 73056 35993</a></div>
                <div><strong>Software Support:</strong> <a href="tel:+919342173484" style={{ color: '#0071ba' }}>+91 93421 73484</a></div>
                <div><strong>Service Mobile:</strong> <a href="tel:+917200157626" style={{ color: '#b45309', fontWeight: 600 }}>+91 72001 57626</a></div>
              </div>
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <strong style={{ color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
                <Mail size={16} color="#0071ba" /> Official Departmental Emails
              </strong>
              <div style={{ color: '#475569', fontSize: '0.88rem', lineHeight: 1.65 }}>
                <div><strong>Sales:</strong> <a href="mailto:sales@atplgroup.com" style={{ color: '#0071ba', fontWeight: 600 }}>sales@atplgroup.com</a></div>
                <div><strong>General:</strong> <a href="mailto:info@atplgroup.com" style={{ color: '#0071ba', fontWeight: 600 }}>info@atplgroup.com</a></div>
                <div><strong>Software Support:</strong> <a href="mailto:softwaresupport@atplgroup.com" style={{ color: '#0071ba', fontWeight: 600 }}>softwaresupport@atplgroup.com</a></div>
                <div><strong>Service Desk:</strong> <a href="mailto:support@atplgroup.com" style={{ color: '#0071ba', fontWeight: 600 }}>support@atplgroup.com</a></div>
              </div>
            </div>

            <div style={{ background: '#f0f9ff', padding: '1.25rem', borderRadius: '12px', border: '1px solid #bae6fd' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.25rem' }}>
                <Sparkles size={16} color="#0071ba" /> Want an Interactive 3D Demo?
              </strong>
              <p style={{ color: '#475569', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                Experience our AI RoboGuide walking through all software and hardware products right in your browser.
              </p>
              <button 
                onClick={() => {
                  setCurrentView('factory-3d');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn btn-cyan btn-sm"
              >
                Launch 3D Virtual Tour
              </button>
            </div>
          </motion.div>

          {/* Right: Inquiry Form */}
          <motion.div 
            id="contact-form" 
            className="glass-card" 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            style={{ padding: '2.5rem', scrollMarginTop: '6rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ fontSize: '1.45rem', color: '#0f172a', margin: 0 }}>Send Inquiry / Request PoC</h3>
              <span style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                color: isOnline ? '#047857' : '#b45309',
                backgroundColor: isOnline ? '#ecfdf5' : '#fffbeb',
                border: `1px solid ${isOnline ? '#a7f3d0' : '#fde68a'}`,
                padding: '0.2rem 0.65rem',
                borderRadius: '999px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: isOnline ? '#059669' : '#d97706', display: 'inline-block' }} />
                {isOnline ? 'Online (Direct CRM Sync)' : 'Offline Resilient (Auto-Queue)'}
              </span>
            </div>

            {isSuccess ? (
              <div style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
                <div style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: isOfflineSaved ? '#fffbeb' : '#ecfdf5',
                  border: `2px solid ${isOfflineSaved ? '#d97706' : '#059669'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem auto',
                  boxShadow: `0 8px 24px ${isOfflineSaved ? 'rgba(217, 119, 6, 0.2)' : 'rgba(5, 150, 105, 0.2)'}`
                }}>
                  <CheckCircle size={38} color={isOfflineSaved ? '#d97706' : '#059669'} />
                </div>
                <h3 style={{ color: '#0f172a', fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                  {isOfflineSaved ? 'Inquiry Saved Offline (Auto-Queued)' : 'Inquiry Transmitted to CRM!'}
                </h3>
                <p style={{ color: '#475569', fontSize: '0.92rem', maxWidth: '420px', margin: '0 auto 1.5rem auto' }}>
                  {isOfflineSaved 
                    ? 'Your inquiry is stored safely in local storage. As soon as your device reconnects to the network, it will automatically transmit to ATPL automation specialists.'
                    : 'Your request has been logged into the ATPL Admin Lead Queue. An automation specialist will get in touch with you shortly.'}
                </p>

                {/* Option B: WhatsApp Fast-Track Notification */}
                {submittedWaUrl && (
                  <div style={{
                    background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 100%)',
                    border: '1.5px solid #10b981',
                    borderRadius: '12px',
                    padding: '1.25rem',
                    margin: '0 auto 1.5rem auto',
                    maxWidth: '460px',
                    textAlign: 'center',
                    boxShadow: '0 8px 24px rgba(16, 185, 129, 0.12)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', color: '#047857', fontWeight: 800, fontSize: '0.98rem', marginBottom: '0.35rem' }}>
                      <MessageSquare size={18} />
                      <span>Instant WhatsApp Sales Desk Ping</span>
                    </div>
                    <p style={{ color: '#334155', fontSize: '0.84rem', margin: '0 0 1rem 0', lineHeight: 1.5 }}>
                      A formatted copy of your inquiry is ready to send directly to our Senior Engineering Desk on WhatsApp at <strong>+91 63808 59963</strong>.
                    </p>
                    <a
                      href={submittedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{
                        background: '#16a34a',
                        color: '#ffffff',
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.7rem 1.4rem',
                        borderRadius: '30px',
                        textDecoration: 'none',
                        boxShadow: '0 4px 14px rgba(22, 163, 74, 0.35)',
                        fontSize: '0.88rem'
                      }}
                    >
                      <MessageSquare size={16} />
                      <span>Send via WhatsApp (+91 63808 59963)</span>
                    </a>
                  </div>
                )}

                <button
                  onClick={() => setIsSuccess(false)}
                  className="btn btn-secondary btn-sm"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Rajesh Kumar"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Company / Organization *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Bharat Manufacturing Ltd"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label>Corporate Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="name@company.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="+91 98765 43210"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label>Solution Scope</label>
                    <select
                      className="form-control"
                      value={formData.solution}
                      onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                    >
                      <option value="Perfect Store (WMS) & ERP Middleware">Perfect Store™ (WMS) & ERP Middleware</option>
                      <option value="PerfectEdge MDM (Mobile Device Management)">PerfectEdge MDM™ (Mobile Device Management)</option>
                      <option value="Perfect Labeler (Automated Print & Apply)">Perfect Labeler™ (Automated Print & Apply)</option>
                      <option value="Perfect Trace (GS1 Serialization)">Perfect Trace™ (GS1 Serialization)</option>
                      <option value="Perfect AI Vision System (Defect Detection)">Perfect AI Vision System™ (Defect Detection)</option>
                      <option value="Perfect Audit (ISO Audit Management SaaS)">Perfect Audit™ (ISO Audit Management SaaS)</option>
                      <option value="Fixed UHF RFID Dock Portals">Fixed UHF RFID Dock Portals</option>
                      <option value="3D Digital Twin & Smart Factory Simulator">3D Digital Twin & Smart Factory Simulator</option>
                      <option value="Annual Maintenance Contract (AMC) & Field SLA">Annual Maintenance Contract (AMC) & Field SLA</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Estimated Project Scale</label>
                    <select
                      className="form-control"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    >
                      <option value="₹5 Lakhs - ₹15 Lakhs">₹5 Lakhs - ₹15 Lakhs (Pilot / Single Line)</option>
                      <option value="₹15 Lakhs - ₹50 Lakhs">₹15 Lakhs - ₹50 Lakhs (Plant Scale)</option>
                      <option value="₹50 Lakhs - ₹1.5 Crore">₹50 Lakhs - ₹1.5 Crore (Multi-Line Scale)</option>
                      <option value="₹1.5 Crore+ Enterprise">₹1.5 Crore+ (Enterprise Multi-Plant)</option>
                      <option value="Custom RFQ / AMC Tender">Custom RFQ / AMC Tender</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Project Details / Facility Requirements</label>
                  <textarea
                    className="form-control"
                    rows={4}
                    placeholder="Briefly describe your facility setup, current throughput targets, or pain points..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%', marginTop: '0.75rem', cursor: 'pointer' }}
                  disabled={isSubmitting}
                >
                  <Send size={18} />
                  <span>{isSubmitting ? 'Transmitting Data...' : 'Submit Inquiry to Engineering Desk'}</span>
                </motion.button>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </div>
  );
};
