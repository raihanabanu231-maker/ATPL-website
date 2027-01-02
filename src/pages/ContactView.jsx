import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { submitWebsiteEnquiry, saveLeadToDatabase } from '../services/dbService';
import { useSetting } from '../components/editor/ContentContext';
import { Editable } from '../components/editor/Editable';
import {
  HARDWARE_PRODUCTS,
  SOFTWARE_PRODUCTS,
  OTHER_PRODUCT_OPTION,
  ProductMultiDropdown
} from '../components/overlays/LeadModal';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  CheckCircle,
  Building2,
  Laptop,
  Wrench,
  Briefcase,
  Landmark,
  ArrowUpRight,
  Clock,
  ShieldCheck
} from 'lucide-react';
import contactHeroBg from '../assets/contact-hero-bg.jpg';

gsap.registerPlugin(ScrollTrigger);

const ATPL_PALETTE = {
  navyDeep: '#061322',
  navy: '#0A2540',
  blue: '#0071BA',
  sky: '#29A6E8',
  skyLight: '#3EA6E9',
  teal: '#0E87A9',
  coral: '#E8415F',
  charcoal: '#2F4149'
};

export const ContactView = () => {
  const { addLead, addToast, siteSettings } = useApp();
  const phoneDesk = useSetting('settings.phone', '+91 73056 35993');
  const emailMain = useSetting('settings.email', 'info@atplgroup.com');
  const rootRef = useRef(null);
  const cursorRingRef = useRef(null);
  const cursorDotRef = useRef(null);
  const [activeOfficeIdx, setActiveOfficeIdx] = useState(0);

  const [productGroup, setProductGroup] = useState('hardware');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: '',
    customProduct: '',
    location: '',
    notes: '',
    consent: false,
    website: ''
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const params = new URLSearchParams(window.location.search);
      const prod = params.get('product');
      if (prod && prod.trim()) {
        const clean = prod.trim();
        const isSw = SOFTWARE_PRODUCTS.some((s) => s.toLowerCase() === clean.toLowerCase());
        const isHw = HARDWARE_PRODUCTS.some((h) => h.toLowerCase() === clean.toLowerCase());
        setProductGroup(isSw ? 'software' : 'hardware');
        setFormData((prev) => ({
          ...prev,
          product: (isSw || isHw) ? clean : OTHER_PRODUCT_OPTION,
          customProduct: (isSw || isHw) ? '' : clean,
          notes: prev.notes || `Enquiry regarding: ${clean}`
        }));
      }
    } catch {}
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [isOfflineSaved, setIsOfflineSaved] = useState(false);

  // GSAP ScrollTrigger & Custom Cursor Ball Follower
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.atpl-contact-clip').forEach((el, idx) => {
        gsap.from(el, {
          duration: 1.2,
          opacity: 0,
          x: '-4%',
          clipPath: 'inset(0 100% 0 0)',
          ease: 'power2.out',
          clearProps: 'transform,opacity,clipPath',
          scrollTrigger: {
            trigger: el,
            start: idx === 0 ? 'top 95%' : 'top 86%',
            toggleActions: 'play none none none'
          }
        });
      });

      const heroBg = root.querySelector('.atpl-contact-parallax');
      const heroEl = root.querySelector('.atpl-contact-hero');
      if (heroBg && heroEl) {
        gsap.to(heroBg, {
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      const deskCards = gsap.utils.toArray('.atpl-desk-card');
      if (deskCards.length) {
        gsap.from(deskCards, {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.atpl-desk-grid',
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        });
      }

      gsap.utils.toArray('.atpl-contact-scale').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.95, y: 20 },
          {
            scale: 1,
            y: 0,
            ease: 'power1.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 52%',
              scrub: 1.2
            }
          }
        );
      });

      gsap.utils.toArray('.atpl-contact-scroll-color').forEach((para) => {
        const words = para.querySelectorAll('.atpl-word');
        if (!words.length) return;
        gsap.fromTo(
          words,
          { color: '#94a3b8' },
          {
            color: '#0A2540',
            stagger: 0.12,
            ease: 'none',
            scrollTrigger: {
              trigger: para,
              start: 'top 90%',
              end: 'bottom 50%',
              scrub: true
            }
          }
        );
      });

      gsap.utils.toArray('.atpl-map-loc-card').forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 65%',
          end: 'bottom 40%',
          onEnter: () => setActiveOfficeIdx(idx),
          onEnterBack: () => setActiveOfficeIdx(idx)
        });
      });
    }, root);

    const isFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let cursorVisible = false;
    const scaleCleanupFns = [];

    if (isFinePointer && cursorRingRef.current && cursorDotRef.current) {
      const ringEl = cursorRingRef.current;
      const dotEl = cursorDotRef.current;
      const xToRing = gsap.quickTo(ringEl, 'left', { duration: 0.45, ease: 'power3.out' });
      const yToRing = gsap.quickTo(ringEl, 'top', { duration: 0.45, ease: 'power3.out' });
      const xToDot = gsap.quickTo(dotEl, 'left', { duration: 0.14, ease: 'power3.out' });
      const yToDot = gsap.quickTo(dotEl, 'top', { duration: 0.14, ease: 'power3.out' });

      const onMove = (e) => {
        if (!cursorVisible) {
          cursorVisible = true;
          gsap.to([ringEl, dotEl], { opacity: 1, duration: 0.25 });
        }
        xToRing(e.clientX);
        yToRing(e.clientY);
        xToDot(e.clientX);
        yToDot(e.clientY);
      };

      const onLeave = () => {
        cursorVisible = false;
        gsap.to([ringEl, dotEl], { opacity: 0, duration: 0.2 });
      };

      window.addEventListener('mousemove', onMove, { passive: true });
      document.addEventListener('mouseleave', onLeave);

      root.querySelectorAll('.atpl-desk-card, .atpl-contact-clip, .atpl-map-loc-card, button, a').forEach((el) => {
        const enter = () => ringEl.classList.add('atpl-contact-cursor-grow');
        const leave = () => ringEl.classList.remove('atpl-contact-cursor-grow');
        el.addEventListener('mouseenter', enter);
        el.addEventListener('mouseleave', leave);
        scaleCleanupFns.push(() => {
          el.removeEventListener('mouseenter', enter);
          el.removeEventListener('mouseleave', leave);
        });
      });

      return () => {
        window.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseleave', onLeave);
        scaleCleanupFns.forEach((fn) => fn());
        ctx.revert();
      };
    }

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 160);
    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  React.useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      try {
        const queued = JSON.parse(localStorage.getItem('atpl_offline_leads') || '[]');
        if (queued.length > 0) {
          queued.forEach((lead) => addLead(lead));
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.website) return;
    if (!formData.consent) {
      setFormError('Please agree to the Privacy Policy before submitting.');
      return;
    }
    const cleanName = formData.name.trim();
    const cleanCompany = formData.company.trim();
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.phone.replace(/\D/g, '');

    if (cleanName.length < 2 || !/[a-zA-Z]/.test(cleanName)) {
      setFormError('Please enter a valid full name.');
      return;
    }
    if (cleanCompany.length < 2) {
      setFormError('Please enter your company name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Please enter a valid corporate email address.');
      return;
    }
    if (cleanPhone.length < 10 || cleanPhone.length > 15) {
      setFormError('Please enter a valid phone number (10–15 digits, numbers only).');
      return;
    }
    if (formData.product === OTHER_PRODUCT_OPTION && formData.customProduct.trim().length < 2) {
      setFormError('Please specify your custom requirement.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);

    const resolvedSolution =
      formData.product === OTHER_PRODUCT_OPTION
        ? `Other: ${formData.customProduct.trim()}`
        : formData.product || 'General Website Enquiry';

    const combinedNotes = [
      formData.notes.trim(),
      formData.location.trim() ? `Location: ${formData.location.trim()}` : '',
      `Category: ${productGroup === 'software' ? 'Software' : 'Hardware'}`
    ].filter(Boolean).join(' | ');

    const leadPayload = {
      name: cleanName,
      company: cleanCompany,
      email: cleanEmail,
      phone: cleanPhone,
      solution: resolvedSolution,
      industry: productGroup === 'software' ? 'Software' : 'Hardware',
      notes: combinedNotes,
      priority: 'High',
      source: 'Website Contact Page',
      timestamp: new Date().toISOString()
    };

    try {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        const queued = JSON.parse(localStorage.getItem('atpl_offline_leads') || '[]');
        queued.push(leadPayload);
        localStorage.setItem('atpl_offline_leads', JSON.stringify(queued));
        setIsOfflineSaved(true);
      } else {
        const crmRes = await submitWebsiteEnquiry({
          fullName: cleanName,
          company: cleanCompany,
          email: cleanEmail,
          phoneNumber: cleanPhone,
          ourProducts: productGroup === 'software' ? 'Software' : 'Hardware',
          product: resolvedSolution,
          cityLocation: formData.location.trim(),
          message: formData.notes.trim()
        });
        saveLeadToDatabase(leadPayload).catch(() => {});
        addLead({ ...leadPayload, crmLeadId: crmRes?.data?.leadId }, { skipRemoteSync: true, silentToast: true });
        if (addToast) {
          addToast('Enquiry Sent to CRM', crmRes?.message || 'Enquiry submitted successfully.', 'success');
        }
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'generate_lead', form_name: 'contact_page_enquiry' });
        if (typeof window.fbq === 'function') {
          window.fbq('track', 'Lead');
        }
        setIsOfflineSaved(false);
      }

      setIsSuccess(true);
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        product: '',
        customProduct: '',
        location: '',
        notes: '',
        consent: false,
        website: ''
      });
    } catch (err) {
      setFormError(err?.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappDesks = [
    {
      title: 'Sales & Enquiry Desk',
      subtitle: 'Hardware, RFID & Plant Quotes',
      phone: '+91 73056 35993',
      accent: ATPL_PALETTE.teal,
      icon: Briefcase,
      href: 'https://wa.me/917305635993?text=Hello%20ATPL%20Sales%20Team%2C%20I%20would%20like%20to%20inquire%20about%20Industry%204.0%20hardware%2Fsoftware%20solutions.'
    },
    {
      title: 'Software Support',
      subtitle: 'WMS, Trace & Vision AI Desk',
      phone: '+91 79047 48478',
      accent: ATPL_PALETTE.blue,
      icon: Laptop,
      href: 'https://wa.me/917904748478?text=Hello%20ATPL%20Software%20Support%20Desk%2C%20I%20need%20technical%20assistance%20with%20Perfect%20Warehouse%20%2F%20Perfect%20Trace%20%2F%20Computer%20Vision%20System.'
    },
    {
      title: 'Service & AMC Desk',
      subtitle: 'Emergency Field Dispatch & SLA',
      phone: '+91 72001 57626',
      accent: ATPL_PALETTE.coral,
      icon: Wrench,
      href: 'https://wa.me/917200157626?text=Hello%20ATPL%20Field%20Service%20Desk%2C%20I%20need%20urgent%20AMC%20maintenance%20%2F%20engineer%20dispatch.'
    }
  ];

  const offices = [
    {
      shortName: 'Chennai HQ',
      title: 'Registered Office (Kovilambakkam, Chennai)',
      tag: 'Headquarters',
      address: 'Flat AF-3, A-Block, Sripathy Towers, Plot No 1-4, Syndicate Bank Colony, Pallavaram-Thoraipakkam Radial Road, Kovilambakkam, Chennai – 600117',
      mapUrl: 'https://maps.google.com/?q=Sripathy+Towers+Kovilambakkam+Chennai+600117',
      embedUrl: 'https://maps.google.com/maps?q=Sripathy%20Towers%20Kovilambakkam%20Chennai%20600117&t=&z=14&ie=UTF8&iwloc=&output=embed',
      icon: Landmark,
      accent: ATPL_PALETTE.blue
    },
    {
      shortName: 'Hosur Branch',
      title: 'Hosur Branch',
      tag: 'Automotive & Industrial Hub',
      address: 'Archery Technocrats Private Limited, Plot No: 14, 6th Cross, 4th Main Street, Nehru Nagar, Hosur, Tamil Nadu – 635109',
      mapUrl: 'https://maps.google.com/?q=Plot+No+14+6th+Cross+4th+Main+Street+Nehru+Nagar+Hosur+635109',
      embedUrl: 'https://maps.google.com/maps?q=Nehru%20Nagar%20Hosur%20Tamil%20Nadu%20635109&t=&z=14&ie=UTF8&iwloc=&output=embed',
      icon: Building2,
      accent: ATPL_PALETTE.teal
    },
    {
      shortName: 'Madurai Branch',
      title: 'Madurai Branch',
      tag: 'R&D & Software Hub',
      address: 'TCE-TBI, Thiagarajar College of Engineering, Thiruparankundram, Madurai, Tamil Nadu – 625015',
      mapUrl: 'https://maps.google.com/?q=Thiagarajar+College+of+Engineering+Madurai+625015',
      embedUrl: 'https://maps.google.com/maps?q=Thiagarajar%20College%20of%20Engineering%20Madurai%20625015&t=&z=14&ie=UTF8&iwloc=&output=embed',
      icon: Building2,
      accent: ATPL_PALETTE.coral
    }
  ];

  return (
    <div ref={rootRef} className="atpl-contact-page" style={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <style>{`
        .atpl-contact-hero {
          position: relative;
          background: linear-gradient(135deg, #061322 0%, #0A2540 52%, #0071BA 100%);
          padding: clamp(3rem, 6vw, 4.25rem) 0 clamp(4.5rem, 8vw, 6rem);
          overflow: hidden;
          color: #ffffff;
        }
        .atpl-contact-hero::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 3px;
          background: linear-gradient(90deg, #29A6E8 0%, #0E87A9 55%, #E8415F 100%);
        }
        .atpl-contact-wrap {
          max-width: clamp(1160px, 74vw, 1520px);
          margin: 0 auto;
          padding: 0 clamp(0.9rem, 3vw, 2rem);
        }
        .atpl-desk-card {
          background: #ffffff;
          border: 1.5px solid rgba(41, 166, 232, 0.22);
          border-radius: 16px;
          padding: 1.3rem 1.4rem;
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          box-shadow: 0 12px 30px rgba(6, 19, 34, 0.08);
          transition: transform 0.24s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.24s ease, box-shadow 0.24s ease;
        }
        .atpl-desk-card:hover {
          transform: translateY(-4px);
          border-color: #29A6E8;
          box-shadow: 0 18px 38px rgba(0, 113, 186, 0.14);
        }
        .atpl-contact-main-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 2rem;
          align-items: stretch;
        }
        .atpl-contact-panel {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: clamp(1.2rem, 3vw, 2.15rem);
          box-shadow: 0 10px 30px rgba(10, 37, 64, 0.05);
        }
        .atpl-contact-page .form-group label {
          color: #1e293b;
          font-weight: 700;
          font-size: 0.84rem;
        }
        .atpl-contact-page .form-control {
          background: #ffffff;
          color: #0f172a;
          border-radius: 10px;
          border: 1.5px solid #cbd5e1;
          padding: 0.72rem 0.9rem;
          font-size: 0.92rem;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .atpl-contact-page .form-control::placeholder {
          color: #94a3b8;
        }
        .atpl-contact-page .form-control:focus {
          background: #ffffff;
          border-color: #0071ba;
          box-shadow: 0 0 0 3px rgba(0, 113, 186, 0.14);
          outline: none;
        }
        .atpl-contact-page select.form-control option {
          background: #ffffff;
          color: #0f172a;
        }
        .atpl-contact-page .form-group,
        .atpl-contact-page .form-control {
          min-width: 0;
          max-width: 100%;
          box-sizing: border-box;
        }
        @media (max-width: 640px) {
          .atpl-contact-page .grid-2 {
            grid-template-columns: 1fr !important;
            gap: 0.75rem !important;
          }
          .atpl-contact-page .form-control,
          .atpl-contact-page input,
          .atpl-contact-page select,
          .atpl-contact-page textarea {
            font-size: 16px !important;
            min-height: 44px !important;
          }
          .atpl-contact-page .atpl-product-dropdown-panel {
            position: static !important;
            margin-top: 6px !important;
          }
        }
        .atpl-map-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.15fr;
          gap: 2rem;
          align-items: stretch;
        }
        .atpl-map-sticky {
          position: relative;
          background: #ffffff;
          border: 1.5px solid rgba(41, 166, 232, 0.28);
          border-radius: 22px;
          padding: 0.75rem;
          box-shadow: 0 18px 44px rgba(6, 19, 34, 0.1);
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .atpl-map-loc-card {
          width: 100%;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          text-align: left;
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: 16px;
          padding: 1.35rem 1.45rem;
          cursor: pointer;
          transition: transform 0.25s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
        }
        .atpl-map-loc-card:hover {
          transform: translateX(4px);
          border-color: rgba(41, 166, 232, 0.55);
        }
        .atpl-map-loc-card.is-active {
          background: linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%);
          border-color: #0071BA;
          box-shadow: 0 14px 32px rgba(0, 113, 186, 0.14), 0 0 0 1px rgba(232, 65, 95, 0.18);
          transform: translateX(6px);
        }
        @media (max-width: 960px) {
          .atpl-contact-main-grid,
          .atpl-map-grid {
            grid-template-columns: 1fr;
          }
          .atpl-map-sticky {
            position: static;
          }
        }
        .atpl-contact-cursor-ring {
          position: fixed;
          top: -100px;
          left: -100px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1.5px solid #29A6E8;
          background: rgba(41, 166, 232, 0.06);
          transform: translate(-50%, -50%) scale(1);
          pointer-events: none;
          z-index: 99990;
          opacity: 0;
          transition: transform 0.28s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.25s ease, background 0.25s ease;
        }
        .atpl-contact-cursor-ring.atpl-contact-cursor-grow {
          transform: translate(-50%, -50%) scale(2.1);
          border-color: #E8415F;
          background: rgba(41, 166, 232, 0.14);
        }
        .atpl-contact-cursor-dot {
          position: fixed;
          top: -100px;
          left: -100px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #E8415F;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 99991;
          opacity: 0;
        }
        @media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
          .atpl-contact-cursor-ring,
          .atpl-contact-cursor-dot {
            display: none !important;
          }
        }
      `}</style>

      {/* =====================================================================
          1. CLEAN CORPORATE HERO
         ===================================================================== */}
      <section className="atpl-contact-hero" aria-label="Contact Us">
        <img
          src={contactHeroBg}
          alt=""
          aria-hidden="true"
          className="atpl-contact-parallax"
          style={{
            position: 'absolute',
            inset: '-8% 0',
            width: '100%',
            height: '116%',
            objectFit: 'cover',
            objectPosition: 'center right',
            opacity: 0.72,
            pointerEvents: 'none'
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, rgba(6, 19, 34, 0.78) 0%, rgba(6, 19, 34, 0.55) 55%, rgba(6, 19, 34, 0.35) 100%)',
            pointerEvents: 'none'
          }}
        />
        <div className="atpl-contact-wrap" style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '820px' }}>
          <h1
            className="atpl-contact-clip"
            style={{
              fontSize: 'clamp(2.25rem, 4.6vw, 3.35rem)',
              fontWeight: 800,
              color: '#ffffff',
              margin: 0,
              lineHeight: 1.12,
              letterSpacing: '-0.025em'
            }}
          >
            Contact <span style={{ color: ATPL_PALETTE.skyLight }}>Us</span>
          </h1>
        </div>
      </section>

      {/* =====================================================================
          2. FLOATING 3-COLUMN WHATSAPP DESK CARDS
         ===================================================================== */}
      <section style={{ marginTop: '-3.25rem', position: 'relative', zIndex: 5, marginBottom: '2.75rem' }}>
        <div className="atpl-contact-wrap">
          <div className="atpl-desk-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '1.25rem' }}>
            {whatsappDesks.map((desk) => {
              const Icon = desk.icon;
              return (
                <a
                  key={desk.title}
                  href={desk.href}
                  target="_blank"
                  rel="noreferrer"
                  className="atpl-desk-card"
                  style={{ borderTop: `4px solid ${desk.accent}` }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
                    <span
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        background: `linear-gradient(135deg, ${desk.accent} 0%, ${desk.accent}cc 100%)`,
                        color: '#ffffff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: `0 6px 16px ${desk.accent}38`
                      }}
                    >
                      <Icon size={20} />
                    </span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.98rem', color: ATPL_PALETTE.navy }}>{desk.title}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '1px' }}>{desk.subtitle}</div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: desk.accent, marginTop: '4px' }}>{desk.phone}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={18} color="#94a3b8" style={{ flexShrink: 0 }} />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. NEAT 2-COLUMN SPLIT: INQUIRY FORM (LEFT) + DIRECT CHANNELS (RIGHT)
         ===================================================================== */}
      <section style={{ paddingBottom: '4rem' }}>
        <div className="atpl-contact-wrap">
          <div className="atpl-contact-main-grid">
            {/* LEFT: Clean Inquiry Form */}
            <motion.div
              id="contact-form"
              className="atpl-contact-panel atpl-contact-scale"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              style={{ scrollMarginTop: '6rem', borderTop: `4px solid ${ATPL_PALETTE.blue}` }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.6rem' }}>
                <h2 style={{ fontSize: '1.55rem', fontWeight: 800, color: ATPL_PALETTE.navy, margin: 0 }}>
                  <Editable id="contact.send-an-enquiry-9fbdcb">Send an Enquiry</Editable>
                </h2>
              </div>

              {isSuccess ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <div
                    style={{
                      width: '70px',
                      height: '70px',
                      borderRadius: '50%',
                      background: isOfflineSaved ? '#fffbeb' : '#ecfdf5',
                      border: `2px solid ${isOfflineSaved ? '#d97706' : '#059669'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 1.25rem auto'
                    }}
                  >
                    <CheckCircle size={34} color={isOfflineSaved ? '#d97706' : '#059669'} />
                  </div>
                  <h3 style={{ color: ATPL_PALETTE.navy, fontSize: '1.3rem', marginBottom: '0.5rem' }}>
                    {isOfflineSaved ? 'Saved Offline (Auto-Queued)' : 'Enquiry Submitted!'}
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.92rem', maxWidth: '400px', margin: '0 auto 1.5rem auto' }}>
                    {isOfflineSaved
                      ? 'Your enquiry is stored safely and will sync automatically when you reconnect.'
                      : 'Our automation engineering team will reach out shortly.'}
                  </p>
                  <div>
                    <button onClick={() => setIsSuccess(false)} className="btn btn-secondary btn-sm">
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {formError && (
                    <div
                      role="alert"
                      style={{
                        backgroundColor: '#fef2f2',
                        border: '1px solid #fecaca',
                        color: '#b91c1c',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        padding: '0.65rem 0.85rem',
                        borderRadius: '8px',
                        marginBottom: '1rem'
                      }}
                    >
                      {formError}
                    </div>
                  )}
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
                      <label>Company *</label>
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
                        inputMode="numeric"
                        maxLength={15}
                        className="form-control"
                        placeholder="9876543210"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 15) })}
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: '1rem' }}>
                    <div className="form-group">
                      <label htmlFor="contact-category">Our Products</label>
                      <select
                        id="contact-category"
                        className="form-control"
                        value={productGroup}
                        onChange={(e) => {
                          const grp = e.target.value;
                          setProductGroup(grp);
                          setFormData((prev) => ({ ...prev, product: '', customProduct: '' }));
                        }}
                      >
                        <option value="hardware">Hardware</option>
                        <option value="software">Software</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="enquiry-product">
                        {productGroup === 'software' ? 'Software Product' : 'Hardware Product'}
                      </label>
                      <ProductMultiDropdown
                        isSoftwareOnly={productGroup === 'software'}
                        selectedProduct={formData.product}
                        fieldStyle={{
                          width: '100%',
                          padding: '0.72rem 0.9rem',
                          borderRadius: '10px',
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#ffffff',
                          color: '#0f172a',
                          fontSize: '0.9rem',
                          outline: 'none',
                          boxSizing: 'border-box'
                        }}
                        onSelect={(grp, item) => {
                          setProductGroup(grp);
                          setFormData((prev) => ({
                            ...prev,
                            product: item,
                            customProduct: item === OTHER_PRODUCT_OPTION ? prev.customProduct : ''
                          }));
                        }}
                      />
                    </div>
                  </div>

                  {formData.product === OTHER_PRODUCT_OPTION && (
                    <div className="form-group">
                      <label htmlFor="contact-custom-product">Specify Custom Requirement *</label>
                      <input
                        id="contact-custom-product"
                        type="text"
                        className="form-control"
                        required
                        autoFocus
                        placeholder="Type your required model, product, or custom requirement..."
                        value={formData.customProduct}
                        onChange={(e) => setFormData({ ...formData, customProduct: e.target.value })}
                      />
                    </div>
                  )}

                  <div className="form-group">
                    <label htmlFor="contact-location">City / Location</label>
                    <input
                      id="contact-location"
                      type="text"
                      className="form-control"
                      placeholder="e.g. Chennai, Tamil Nadu"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      className="form-control"
                      rows={3}
                      placeholder="Write your message or product requirement..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    />
                  </div>

                  <div style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }} aria-hidden="true">
                    <label htmlFor="contact-website-hp">Website</label>
                    <input
                      id="contact-website-hp"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>

                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.82rem', color: '#475569', marginTop: '0.25rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      required
                      style={{ marginTop: '3px', accentColor: '#0071BA' }}
                    />
                    <span>
                      I agree to the{' '}
                      <a href="/privacy" style={{ color: '#0071BA', fontWeight: 700, textDecoration: 'underline' }}>
                        Privacy Policy
                      </a>{' '}
                      and consent to ATPL contacting me regarding this enquiry.
                    </span>
                  </label>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    disabled={isSubmitting}
                    style={{
                      width: '100%',
                      padding: '0.9rem 1.5rem',
                      marginTop: '0.5rem',
                      borderRadius: '12px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #071729 0%, #0071BA 100%)',
                      color: '#ffffff',
                      fontSize: '0.96rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.55rem',
                      boxShadow: '0 10px 24px rgba(0, 113, 186, 0.25)'
                    }}
                  >
                    <Send size={17} />
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* RIGHT: Phone & Email Contacts */}
            <div className="atpl-contact-panel atpl-contact-scale" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ padding: '1.1rem 1.2rem', borderRadius: '14px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                    <strong style={{ color: ATPL_PALETTE.navy, display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.92rem', marginBottom: '0.6rem' }}>
                      <Phone size={15} color={ATPL_PALETTE.blue} /> Phone Contacts
                    </strong>
                    <div style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.85 }}>
                      <div><strong>Chennai:</strong> <a href="tel:+917305635993" style={{ color: ATPL_PALETTE.blue, fontWeight: 700 }}>+91 73056 35993</a></div>
                      <div><strong>Hosur:</strong> <a href="tel:+918220430990" style={{ color: ATPL_PALETTE.teal, fontWeight: 700 }}>+91 82204 30990</a></div>
                      <div><strong>Madurai:</strong> <a href="tel:+916380859963" style={{ color: ATPL_PALETTE.teal, fontWeight: 700 }}>+91 63808 59963</a></div>
                      <div><strong>Toll Free:</strong> <a href="tel:1800120774777" style={{ color: ATPL_PALETTE.blue, fontWeight: 700 }}>1800-120-774777</a></div>
                    </div>
                  </div>

                  <div style={{ padding: '1.1rem 1.2rem', borderRadius: '14px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                    <strong style={{ color: ATPL_PALETTE.navy, display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.92rem', marginBottom: '0.6rem' }}>
                      <Mail size={15} color={ATPL_PALETTE.coral} /> Departmental Email
                    </strong>
                    <div style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.85 }}>
                      <div><strong>Sales:</strong> <a href="mailto:sales@atplgroup.com" style={{ color: ATPL_PALETTE.blue, fontWeight: 600 }}>sales@atplgroup.com</a></div>
                      <div><strong>General:</strong> <a href={`mailto:${emailMain}`} style={{ color: ATPL_PALETTE.blue, fontWeight: 600 }}>{emailMain}</a></div>
                      <div><strong>Software:</strong> <a href="mailto:softwaresupport@atplgroup.com" style={{ color: ATPL_PALETTE.blue, fontWeight: 600 }}>softwaresupport@atplgroup.com</a></div>
                      <div><strong>Service:</strong> <a href="mailto:support@atplgroup.com" style={{ color: ATPL_PALETTE.blue, fontWeight: 600 }}>support@atplgroup.com</a></div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.25rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0', fontSize: '0.8rem', color: '#475569' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                  <Clock size={14} color={ATPL_PALETTE.teal} /> Mon–Sat • 9:00 AM – 6:30 PM IST
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                  <ShieldCheck size={14} color={ATPL_PALETTE.blue} /> ISO 9001:2015 Certified
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. OUR OFFICES & INTERACTIVE LIVE MAP (SINGLE UNIFIED SECTION)
         ===================================================================== */}
      <section id="contact-offices" style={{ padding: '4rem 0 5rem', backgroundColor: '#F3F9FE', borderTop: '1px solid rgba(41, 166, 232, 0.2)', scrollMarginTop: '5rem' }}>
        <div className="atpl-contact-wrap">
          <div className="atpl-map-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
              {offices.map((office, idx) => {
                const Icon = office.icon;
                const isActive = activeOfficeIdx === idx;
                return (
                  <button
                    key={office.title}
                    type="button"
                    onClick={() => setActiveOfficeIdx(idx)}
                    className={`atpl-map-loc-card ${isActive ? 'is-active' : ''}`}
                    style={{ borderLeft: `4px solid ${isActive ? office.accent : '#cbd5e1'}` }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.4rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '0.98rem', color: ATPL_PALETTE.navy }}>
                        <Icon size={17} color={office.accent} />
                        <span>{office.title}</span>
                      </span>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          color: isActive ? '#ffffff' : office.accent,
                          backgroundColor: isActive ? office.accent : `${office.accent}18`,
                          padding: '0.22rem 0.65rem',
                          borderRadius: '999px',
                          flexShrink: 0
                        }}
                      >
                        {office.tag}
                      </span>
                    </div>
                    <p style={{ color: '#475569', fontSize: '0.85rem', lineHeight: 1.55, margin: '0 0 0.6rem 0' }}>
                      {office.address}
                    </p>
                    <a
                      href={office.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{ fontSize: '0.78rem', fontWeight: 700, color: ATPL_PALETTE.blue, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none' }}
                    >
                      {isActive ? 'Showing on Live Map' : 'Open in Google Maps'} <ArrowUpRight size={13} />
                    </a>
                  </button>
                );
              })}
            </div>

            <div className="atpl-map-sticky">
              <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', backgroundColor: '#e2e8f0', flex: 1, minHeight: '420px', height: '100%' }}>
                <iframe
                  key={offices[activeOfficeIdx].embedUrl}
                  title={`Map for ${offices[activeOfficeIdx].title}`}
                  src={offices[activeOfficeIdx].embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block', minHeight: '420px', height: '100%' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <a
                  href={offices[activeOfficeIdx].mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    position: 'absolute',
                    right: '14px',
                    bottom: '14px',
                    background: '#0071BA',
                    color: '#ffffff',
                    padding: '0.5rem 1rem',
                    borderRadius: '999px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    boxShadow: '0 6px 18px rgba(0, 113, 186, 0.35)'
                  }}
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {typeof document !== 'undefined' &&
        createPortal(
          <>
            <div ref={cursorRingRef} className="atpl-contact-cursor-ring" aria-hidden="true" />
            <div ref={cursorDotRef} className="atpl-contact-cursor-dot" aria-hidden="true" />
          </>,
          document.body
        )}
    </div>
  );
};
