import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AtplLogo } from '../shared/AtplLogo';
import { preloadRoute } from '../../utils/routePreload';
import { useSetting } from '../editor/ContentContext';
import { toast } from 'sonner';
import {
  MapPin,
  Mail,
  Phone,
  ShieldCheck,
  ArrowUpRight,
  Send
} from 'lucide-react';

const SocialIcons = {
  LinkedIn: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  ),
  YouTube: () => (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  Facebook: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  Instagram: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  WhatsApp: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.299.144.35.49 1.196.533 1.284.043.088.072.19.014.305-.058.115-.087.19-.174.289-.087.101-.183.226-.262.304-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.435 5.178L2 22l4.957-1.408C8.423 21.493 10.153 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
    </svg>
  )
};

export const Footer = () => {
  const { setCurrentView } = useApp();
  const phoneDesk = useSetting('settings.phone', '+91 73056 35993');
  const emailMain = useSetting('settings.email', 'info@atplgroup.com');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNav = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid work email address.');
      return;
    }
    toast.success('Subscribed! You will receive ATPL engineering updates.');
    setNewsletterEmail('');
  };

  return (
    <footer
      style={{
        width: '100%',
        backgroundColor: '#071326',
        borderTop: '1px solid rgba(148, 163, 184, 0.16)',
        padding: 'clamp(2.75rem, 5vw, 4rem) clamp(1.25rem, 4vw, 3rem) 1.75rem',
        color: '#cbd5e1',
        position: 'relative',
        zIndex: 10
      }}
    >
      <style>{`
        .atpl-corp-wrap {
          max-width: 1320px;
          margin: 0 auto;
        }
        .atpl-corp-grid {
          display: grid;
          grid-template-columns: 1.35fr 0.75fr 1.35fr 1fr;
          gap: clamp(1.75rem, 3.5vw, 3rem);
          padding-bottom: clamp(2rem, 4vw, 2.75rem);
        }
        .atpl-corp-label {
          font-size: 0.76rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #cbd5e1;
          margin-bottom: 1.1rem;
        }
        .atpl-corp-link {
          color: #ffffff;
          text-decoration: none;
          font-size: 0.89rem;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          transition: color 0.16s ease;
        }
        .atpl-corp-link:hover {
          color: #38bdf8;
        }
        .atpl-corp-social {
          width: 48px;
          height: 42px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.24);
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: border-color 0.16s ease, color 0.16s ease, background-color 0.16s ease;
        }
        .atpl-corp-social:hover {
          border-color: #38bdf8;
          color: #ffffff;
          background: rgba(56, 189, 248, 0.16);
        }
        .atpl-corp-news {
          padding: 1.25rem 0;
          border-top: 1px solid rgba(148, 163, 184, 0.14);
          border-bottom: 1px solid rgba(148, 163, 184, 0.14);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.25rem;
          flex-wrap: wrap;
        }
        .atpl-corp-news-form {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          flex: 0 1 460px;
          width: 100%;
        }
        .atpl-corp-input {
          flex: 1;
          min-width: 0;
          height: 40px;
          padding: 0 0.9rem;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.28);
          color: #ffffff;
          font-size: 0.86rem;
          outline: none;
        }
        .atpl-corp-input::placeholder {
          color: #cbd5e1;
        }
        .atpl-corp-input:focus {
          border-color: #38bdf8;
        }
        .atpl-corp-btn {
          height: 40px;
          padding: 0 1.15rem;
          border-radius: 8px;
          border: none;
          background: #0071ba;
          color: #ffffff;
          font-size: 0.85rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          cursor: pointer;
          white-space: nowrap;
          transition: background-color 0.16s ease;
        }
        .atpl-corp-btn:hover {
          background: #0284c7;
        }
        @media (max-width: 1024px) {
          .atpl-corp-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }
        @media (max-width: 640px) {
          .atpl-corp-grid {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
          .atpl-corp-news-form {
            flex: 1 1 100%;
          }
          .atpl-corp-bottom {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 0.75rem !important;
          }
        }
      `}</style>

      <div className="atpl-corp-wrap">
        <div className="atpl-corp-grid">
          {/* Column 1: Brand & Overview */}
          <div>
            <div style={{ marginBottom: '1.15rem' }}>
              <AtplLogo size={58} showText={true} lightText={true} />
            </div>

            <p style={{
              margin: '0 0 1.1rem 0',
              fontSize: '0.88rem',
              lineHeight: 1.65,
              color: '#e2e8f0',
              maxWidth: '320px'
            }}>
              Industrial automation, AIDC hardware, RFID portals, and enterprise shopfloor software engineered for mission-critical manufacturing.
            </p>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.78rem',
              fontWeight: 600,
              color: '#ffffff',
              marginBottom: '1.15rem'
            }}>
              <ShieldCheck size={15} color="#38bdf8" />
              <span>ISO 9001:2015 Certified Enterprise</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              {[
                { name: 'LinkedIn', icon: SocialIcons.LinkedIn, href: 'https://www.linkedin.com/company/archery-technocrats/' },
                { name: 'Instagram', icon: SocialIcons.Instagram, href: 'https://www.instagram.com/archery_technocrats/' },
                { name: 'Facebook', icon: SocialIcons.Facebook, href: 'https://www.facebook.com/archery.technocrats.9/' },
                { name: 'YouTube', icon: SocialIcons.YouTube, href: 'https://www.youtube.com/@archerytechnocrats' },
                { name: 'WhatsApp', icon: SocialIcons.WhatsApp, href: 'https://wa.me/917305635993?text=Hello%20ATPL%20Team%2C%20I%20would%20like%20to%20connect%20with%20your%20engineering%20team.' }
              ].map((soc) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.name}
                    className="atpl-corp-social"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Company & Solutions */}
          <div>
            <div className="atpl-corp-label">Solutions &amp; Company</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              {[
                { label: 'Home', view: 'home', path: '/' },
                { label: 'About Us', view: 'about', path: '/about' },
                { label: 'Software', view: 'software', path: '/software' },
                { label: 'Hardware', view: 'hardware', path: '/hardware' },
                { label: 'Partners', view: 'partners', path: '/partners' },
                { label: 'Blog', view: 'blog', path: '/blog' },
                { label: 'Contact Us', view: 'contact', path: '/contact' }
              ].map(({ label, view, path }) => (
                <a
                  key={view}
                  href={path}
                  className="atpl-corp-link"
                  onMouseEnter={() => preloadRoute(view)}
                  onFocus={() => preloadRoute(view)}
                  onClick={(e) => { e.preventDefault(); handleNav(view); }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Offices */}
          <div>
            <div className="atpl-corp-label">Regional Offices</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff', marginBottom: '2px' }}>
                    Chennai Headquarters (Kovilambakkam)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                    Flat AF-3, A-Block, Sripathy Towers, Plot No 1-4, Syndicate Bank Colony, Pallavaram-Thoraipakkam Radial Rd, Kovilambakkam, Chennai, Tamil Nadu 600117, India
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff', marginBottom: '2px' }}>
                    Hosur Branch
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                    Archery Technocrats Private Limited, Plot No: 14, 6th Cross, 4th Main Street, Nehru Nagar, Hosur, Tamil Nadu 635109, India
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff', marginBottom: '2px' }}>
                    Madurai Branch
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                    TCE-TBI, Thiagarajar College of Engineering, Thiruparankundram, Madurai, Tamil Nadu 625015, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Direct Helplines & Portals */}
          <div>
            <div className="atpl-corp-label">Support &amp; Portals</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <a href="tel:+917305635993" className="atpl-corp-link">
                <Phone size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>+91 73056 35993 (Chennai)</span>
              </a>
              <a href="tel:+918220430990" className="atpl-corp-link">
                <Phone size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>+91 82204 30990 (Hosur)</span>
              </a>
              <a href="tel:+916380859963" className="atpl-corp-link">
                <Phone size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>+91 63808 59963 (Madurai)</span>
              </a>
              <a href="tel:1800120774777" className="atpl-corp-link">
                <Phone size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>1800-120-774777 (Toll Free)</span>
              </a>
              <a href="mailto:sales@atplgroup.com" className="atpl-corp-link">
                <Mail size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>sales@atplgroup.com</span>
              </a>
              <a href={`mailto:${emailMain}`} className="atpl-corp-link">
                <Mail size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>{emailMain}</span>
              </a>

              <div style={{ borderTop: '1px solid rgba(148, 163, 184, 0.14)', marginTop: '0.4rem', paddingTop: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {[
                  { label: 'PerfectEdge MDM Portal', href: 'https://perfectedgemdm.atplgroup.org/' },
                  { label: 'Perfect Labeler Cloud', href: 'https://perfectlabeler.atplgroup.org/' },
                  { label: 'Perfect Flow 360 Portal', href: 'https://perfectflow360.atplgroup.org' }
                ].map((portal) => (
                  <a
                    key={portal.label}
                    href={portal.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="atpl-corp-link"
                    style={{ fontSize: '0.85rem', color: '#7dd3fc' }}
                  >
                    <span>{portal.label}</span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Row */}
        <div className="atpl-corp-news">
          <div>
            <div style={{ fontSize: '0.94rem', fontWeight: 700, color: '#ffffff' }}>
              Subscribe to our Newsletter
            </div>
            <div style={{ fontSize: '0.82rem', color: '#cbd5e1', marginTop: '2px' }}>
              Product updates, firmware releases, and industrial automation insights.
            </div>
          </div>

          <form className="atpl-corp-news-form" onSubmit={handleNewsletterSubmit}>
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your work email"
              aria-label="Email address for newsletter"
              className="atpl-corp-input"
            />
            <button type="submit" className="atpl-corp-btn">
              <Send size={14} />
              <span>Subscribe</span>
            </button>
          </form>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div
          className="atpl-corp-bottom"
          style={{
            paddingTop: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem 1.5rem',
            fontSize: '0.8rem',
            color: '#cbd5e1'
          }}
        >
          <div>
            © 2027 Archery Technocrats Private Limited. All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem 1rem' }}>
            {[
              { label: 'Terms & Conditions', view: 'terms' },
              { label: 'Privacy Policy', view: 'privacy' }
            ].map((item, idx, arr) => (
              <React.Fragment key={item.label}>
                <a
                  href={`/${item.view}`}
                  className="atpl-corp-link"
                  onClick={(e) => { e.preventDefault(); handleNav(item.view); }}
                  style={{ fontSize: '0.8rem', color: '#e2e8f0' }}
                >
                  {item.label}
                </a>
                {idx < arr.length - 1 && <span style={{ color: 'rgba(148, 163, 184, 0.35)' }}>·</span>}
              </React.Fragment>
            ))}
            <span style={{ color: 'rgba(148, 163, 184, 0.35)' }}>·</span>
            <button
              type="button"
              className="atpl-corp-link"
              onClick={() => window.dispatchEvent(new CustomEvent('atpl:open-cookie-settings'))}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                fontSize: '0.8rem',
                color: '#e2e8f0'
              }}
            >
              Cookie settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
