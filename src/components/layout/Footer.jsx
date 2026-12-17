import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AtplLogo } from '../shared/AtplLogo';
import { preloadRoute } from '../../utils/routePreload';
import { toast } from 'sonner';
import {
  MapPin,
  Mail,
  Phone,
  ShieldCheck,
  ExternalLink,
  Cpu,
  Code2,
  Box,
  Building2,
  Send
} from 'lucide-react';

const SocialIcons = {
  LinkedIn: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  ),
  YouTube: () => (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  Facebook: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  WhatsApp: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.299.144.35.49 1.196.533 1.284.043.088.072.19.014.305-.058.115-.087.19-.174.289-.087.101-.183.226-.262.304-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.435 5.178L2 22l4.957-1.408C8.423 21.493 10.153 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
    </svg>
  )
};

export const Footer = () => {
  const { setCurrentView } = useApp();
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
        backgroundColor: '#030b1a',
        padding: 'clamp(1.75rem, 4vw, 2.75rem) clamp(0.75rem, 2.5vw, 1.75rem)',
        position: 'relative',
        zIndex: 10
      }}
    >
      <style>{`
        .atpl-dk-card {
          max-width: 1320px;
          margin: 0 auto;
          border-radius: 22px;
          background: radial-gradient(circle at 12% 15%, rgba(0, 113, 186, 0.14), transparent 42%),
                      linear-gradient(145deg, #061634 0%, #040e24 100%);
          border: 1px solid rgba(56, 189, 248, 0.22);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06);
          padding: clamp(1.75rem, 4vw, 2.75rem) clamp(1.25rem, 3.5vw, 2.75rem) 1.5rem;
          color: #e2e8f0;
        }
        .atpl-dk-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.85fr 1.4fr 1.05fr;
          gap: 0;
        }
        .atpl-dk-col {
          padding: 0 1.75rem;
          border-right: 1px solid rgba(148, 163, 184, 0.16);
        }
        .atpl-dk-col:first-child {
          padding-left: 0;
        }
        .atpl-dk-col:last-child {
          padding-right: 0;
          border-right: none;
        }
        .atpl-dk-heading {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 1.05rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 0.55rem;
        }
        .atpl-dk-underline {
          width: 44px;
          height: 2px;
          background: linear-gradient(90deg, #0ea5e9, #0071ba);
          border-radius: 999px;
          margin-bottom: 1.25rem;
        }
        .atpl-dk-pill {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.72rem 1rem;
          border-radius: 999px;
          background: rgba(15, 38, 82, 0.72);
          border: 1px solid rgba(56, 189, 248, 0.18);
          color: #f1f5f9;
          font-size: 0.9rem;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.18s ease;
        }
        .atpl-dk-pill:hover {
          border-color: #38bdf8;
          background: rgba(14, 116, 144, 0.3);
          color: #ffffff;
          transform: translateX(3px);
        }
        .atpl-dk-link {
          color: #e2e8f0;
          text-decoration: none;
          font-size: 0.87rem;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          transition: color 0.16s ease;
        }
        .atpl-dk-link:hover {
          color: #38bdf8;
        }
        .atpl-dk-social {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(15, 38, 82, 0.85);
          border: 1px solid rgba(148, 163, 184, 0.22);
          color: #e2e8f0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: border-color 0.16s ease, color 0.16s ease, background-color 0.16s ease;
        }
        .atpl-dk-social:hover {
          border-color: #38bdf8;
          color: #ffffff;
          background: #0071ba;
        }
        .atpl-dk-news {
          margin-top: 2rem;
          padding: 1rem 0;
          border-top: 1px solid rgba(148, 163, 184, 0.16);
          border-bottom: 1px solid rgba(148, 163, 184, 0.16);
          display: flex;
          align-items: center;
          gap: 1.25rem;
          flex-wrap: wrap;
        }
        .atpl-dk-news-form {
          flex: 1;
          min-width: 260px;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .atpl-dk-news-input {
          flex: 1;
          min-width: 0;
          height: 44px;
          padding: 0 1rem;
          border-radius: 10px;
          background: rgba(4, 14, 36, 0.75);
          border: 1px solid rgba(148, 163, 184, 0.28);
          color: #ffffff;
          font-size: 0.88rem;
          outline: none;
        }
        .atpl-dk-news-input::placeholder {
          color: #94a3b8;
        }
        .atpl-dk-news-input:focus {
          border-color: #38bdf8;
        }
        .atpl-dk-news-btn {
          height: 44px;
          padding: 0 1.4rem;
          border-radius: 999px;
          border: none;
          background: linear-gradient(135deg, #0ea5e9 0%, #0071ba 100%);
          color: #ffffff;
          font-size: 0.88rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          cursor: pointer;
          white-space: nowrap;
        }
        .atpl-dk-news-btn:hover {
          filter: brightness(1.08);
        }
        @media (max-width: 1080px) {
          .atpl-dk-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
          .atpl-dk-col {
            padding: 0;
            border-right: none;
          }
        }
        @media (max-width: 640px) {
          .atpl-dk-grid {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
          .atpl-dk-news-form {
            width: 100%;
            min-width: 0;
          }
          .atpl-dk-bottom {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 0.75rem !important;
          }
        }
      `}</style>

      <div className="atpl-dk-card">
        <div className="atpl-dk-grid">
          {/* Column 1: Brand & Social */}
          <div className="atpl-dk-col">
            <div style={{ marginBottom: '1.1rem' }}>
              <AtplLogo size={40} showText={true} lightText={true} />
            </div>

            <h3 style={{
              margin: '0 0 0.65rem 0',
              fontSize: '1.18rem',
              lineHeight: 1.35,
              fontWeight: 800,
              color: '#ffffff'
            }}>
              Your Trusted Partner in{' '}
              <span style={{ color: '#38bdf8' }}>Smart Manufacturing</span>
            </h3>

            <p style={{
              margin: '0 0 1.15rem 0',
              fontSize: '0.86rem',
              lineHeight: 1.6,
              color: '#94a3b8'
            }}>
              Industrial automation, AIDC hardware, RFID portals, and enterprise shopfloor software engineered for mission-critical manufacturing.
            </p>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.32rem 0.78rem',
              borderRadius: '999px',
              background: 'rgba(15, 38, 82, 0.75)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              fontSize: '0.74rem',
              fontWeight: 700,
              color: '#e2e8f0',
              marginBottom: '1.15rem'
            }}>
              <ShieldCheck size={14} color="#38bdf8" />
              <span>ISO 9001:2015 Certified Enterprise</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              {[
                { name: 'LinkedIn', icon: SocialIcons.LinkedIn, href: 'https://www.linkedin.com/company/66312167/' },
                { name: 'YouTube', icon: SocialIcons.YouTube, href: 'https://www.youtube.com/@archerytechnocrats3794' },
                { name: 'Facebook', icon: SocialIcons.Facebook, href: 'https://www.facebook.com/ATPL-GROUP-103740024727332' },
                { name: 'WhatsApp', icon: SocialIcons.WhatsApp, href: 'https://wa.me/916380859963?text=Hello%20ATPL%20Team%2C%20I%20would%20like%20to%20connect%20with%20your%20engineering%20team.' }
              ].map((soc) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.name}
                    className="atpl-dk-social"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Our Products */}
          <div className="atpl-dk-col">
            <div className="atpl-dk-heading">
              <Box size={18} color="#38bdf8" />
              <span>Our Products</span>
            </div>
            <div className="atpl-dk-underline" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {[
                { label: 'Hardware', view: 'hardware', Icon: Cpu },
                { label: 'Software', view: 'software', Icon: Code2 }
              ].map(({ label, view, Icon }) => (
                <a
                  key={view}
                  href={`/${view}`}
                  className="atpl-dk-pill"
                  onMouseEnter={() => preloadRoute(view)}
                  onFocus={() => preloadRoute(view)}
                  onClick={(e) => { e.preventDefault(); handleNav(view); }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
                    <Icon size={17} color="#38bdf8" />
                    <span>{label}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Company & Hubs */}
          <div className="atpl-dk-col">
            <div className="atpl-dk-heading">
              <Building2 size={18} color="#38bdf8" />
              <span>Company &amp; Hubs</span>
            </div>
            <div className="atpl-dk-underline" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
              <a
                href="/about"
                className="atpl-dk-link"
                onClick={(e) => { e.preventDefault(); handleNav('about'); }}
                style={{ fontWeight: 700, color: '#ffffff' }}
              >
                <MapPin size={15} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>About Archery Technocrats</span>
              </a>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div style={{ fontSize: '0.87rem', fontWeight: 700, color: '#ffffff', marginBottom: '2px' }}>
                    Chennai Office (Kovilambakkam)
                  </div>
                  <div style={{ fontSize: '0.79rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    Flat AF-3, A-Block, Sripathy Towers, Pallavaram-Thoraipakkam Radial Rd, Kovilambakkam, Chennai, Tamil Nadu 600117, India
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div style={{ fontSize: '0.87rem', fontWeight: 700, color: '#ffffff', marginBottom: '2px' }}>
                    Hosur Branch
                  </div>
                  <div style={{ fontSize: '0.79rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    Plot No-51, 2/749-6 MM Nagar, Mookandapalli, Hosur, Tamil Nadu 635126, India
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div style={{ fontSize: '0.87rem', fontWeight: 700, color: '#ffffff', marginBottom: '2px' }}>
                    Madurai Branch
                  </div>
                  <div style={{ fontSize: '0.79rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    TCE-TBI, Thiagarajar College of Engineering, Thiruparankundram, Madurai, Tamil Nadu 625015, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Direct Helplines & Portals */}
          <div className="atpl-dk-col">
            <div className="atpl-dk-heading">
              <Phone size={18} color="#38bdf8" />
              <span>Direct Helplines</span>
            </div>
            <div className="atpl-dk-underline" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a href="tel:04435537618" className="atpl-dk-link">
                <Phone size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>044 3553 7618 (Chennai Desk)</span>
              </a>
              <a href="tel:1800120774777" className="atpl-dk-link">
                <Phone size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>1800-120-774777 (Toll Free)</span>
              </a>
              <a href="mailto:info@atplgroup.com" className="atpl-dk-link">
                <Mail size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>info@atplgroup.com</span>
              </a>

              <div style={{ borderTop: '1px solid rgba(148, 163, 184, 0.16)', marginTop: '0.45rem', paddingTop: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {[
                  { label: 'PerfectEdge MDM Portal', href: 'https://perfectedgemdm.atplgroup.org/', color: '#38bdf8' },
                  { label: 'Perfect Labeler Cloud', href: 'https://perfectlabeler.atplgroup.org/', color: '#fb923c' },
                  { label: 'Perfect Flow 360 Portal', href: 'https://perfectflow360.atplgroup.org', color: '#34d399' }
                ].map((portal) => (
                  <a
                    key={portal.label}
                    href={portal.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="atpl-dk-link"
                    style={{ fontSize: '0.85rem', fontWeight: 600, color: portal.color }}
                  >
                    <span>{portal.label}</span>
                    <ExternalLink size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Bar */}
        <div className="atpl-dk-news">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#ffffff', fontWeight: 700, fontSize: '0.94rem' }}>
            <Mail size={18} color="#38bdf8" />
            <span>Subscribe to our Newsletter</span>
          </div>
          <form className="atpl-dk-news-form" onSubmit={handleNewsletterSubmit}>
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              className="atpl-dk-news-input"
            />
            <button type="submit" className="atpl-dk-news-btn">
              <Send size={14} />
              <span>Send</span>
            </button>
          </form>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div
          className="atpl-dk-bottom"
          style={{
            paddingTop: '1.1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem 1.5rem',
            fontSize: '0.79rem',
            color: '#94a3b8'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem 0.9rem' }}>
            {[
              { label: 'Contact Us', view: 'contact' },
              { label: 'Security & 21 CFR Part 11', view: 'privacy' },
              { label: 'ISO 9001:2015 Compliance', view: 'about' },
              { label: 'Terms of Service', view: 'terms' },
              { label: 'Privacy Policy', view: 'privacy' }
            ].map((item, idx, arr) => (
              <React.Fragment key={item.label}>
                <a
                  href={`/${item.view}`}
                  className="atpl-dk-link"
                  onClick={(e) => { e.preventDefault(); handleNav(item.view); }}
                  style={{ fontSize: '0.79rem', color: '#cbd5e1' }}
                >
                  {item.label}
                </a>
                {idx < arr.length - 1 && <span style={{ color: 'rgba(148, 163, 184, 0.35)' }}>|</span>}
              </React.Fragment>
            ))}
          </div>

          <div style={{ color: '#94a3b8' }}>
            © {new Date().getFullYear()} Archery Technocrats Private Limited. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
