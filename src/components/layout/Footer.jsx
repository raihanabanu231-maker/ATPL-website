import React from 'react';
import { useApp } from '../../context/AppContext';
import { AtplLogo } from '../shared/AtplLogo';
import { preloadRoute } from '../../utils/routePreload';
import {
  MapPin,
  Mail,
  Phone,
  ShieldCheck,
  ArrowUpRight,
  Cpu,
  Code2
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

  const handleNav = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: '#f8fafc',
        color: '#334155',
        borderTop: '1px solid #e2e8f0',
        position: 'relative',
        zIndex: 10
      }}
    >
      <style>{`
        .atpl-pro-footer-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.85fr 1.35fr 1.05fr;
          gap: 2.5rem;
          padding: clamp(2.5rem, 5vw, 3.75rem) 0 clamp(2rem, 4vw, 3rem);
        }
        .atpl-pro-heading {
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.09em;
          color: #64748b;
          margin-bottom: 1.1rem;
        }
        .atpl-pro-link {
          color: #1e293b;
          text-decoration: none;
          font-size: 0.86rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          transition: color 0.16s ease;
        }
        .atpl-pro-link:hover {
          color: #0071ba;
        }
        .atpl-pro-pill {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.58rem 0.85rem;
          border-radius: 10px;
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          color: #0f172a;
          font-size: 0.86rem;
          font-weight: 700;
          cursor: pointer;
          transition: border-color 0.16s ease, background-color 0.16s ease, transform 0.16s ease;
        }
        .atpl-pro-pill:hover {
          border-color: #93c5fd;
          background-color: #eff6ff;
          color: #0071ba;
          transform: translateX(2px);
        }
        .atpl-pro-social {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          color: #475569;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: border-color 0.16s ease, color 0.16s ease, background-color 0.16s ease;
        }
        .atpl-pro-social:hover {
          border-color: #0071ba;
          color: #0071ba;
          background-color: #eff6ff;
        }
        @media (max-width: 1024px) {
          .atpl-pro-footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }
        @media (max-width: 640px) {
          .atpl-pro-footer-grid {
            grid-template-columns: 1fr;
            gap: 1.75rem;
            padding: 2rem 0 1.75rem;
          }
          .atpl-pro-bottom {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 0.75rem !important;
          }
        }
      `}</style>

      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 clamp(1rem, 3vw, 2rem)' }}>
        <div className="atpl-pro-footer-grid">

          {/* Column 1: Corporate Brand & Social */}
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <AtplLogo size={42} showText={true} />
            </div>

            <p style={{
              margin: '0 0 1.1rem 0',
              fontSize: '0.86rem',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '300px'
            }}>
              Industrial automation, AIDC hardware, RFID portals, and enterprise shopfloor software engineered for mission-critical manufacturing.
            </p>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.32rem 0.75rem',
              borderRadius: '999px',
              backgroundColor: '#ffffff',
              border: '1px solid #cbd5e1',
              fontSize: '0.74rem',
              fontWeight: 700,
              color: '#0f172a',
              marginBottom: '1.25rem'
            }}>
              <ShieldCheck size={14} color="#0071ba" />
              <span>ISO 9001:2015 Certified Enterprise</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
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
                    className="atpl-pro-social"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <div className="atpl-pro-heading">Solutions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { label: 'Hardware', view: 'hardware', Icon: Cpu },
                { label: 'Software', view: 'software', Icon: Code2 }
              ].map(({ label, view, Icon }) => (
                <button
                  key={view}
                  type="button"
                  className="atpl-pro-pill"
                  onMouseEnter={() => preloadRoute(view)}
                  onFocus={() => preloadRoute(view)}
                  onClick={() => handleNav(view)}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                    <Icon size={16} color="#0071ba" />
                    <span>{label}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Regional Hubs */}
          <div>
            <div className="atpl-pro-heading">Regional Hubs</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={15} color="#0071ba" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a', marginBottom: '2px' }}>
                    Chennai Headquarters (Kovilambakkam)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.5 }}>
                    Flat AF-3, A-Block, Sripathy Towers, Pallavaram-Thoraipakkam Radial Rd, Kovilambakkam, Chennai, Tamil Nadu 600117, India
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={15} color="#0071ba" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a', marginBottom: '2px' }}>
                    Hosur Branch
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.5 }}>
                    Plot No-51, 2/749-6 MM Nagar, Mookandapalli, Hosur, Tamil Nadu 635126, India
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={15} color="#0071ba" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a', marginBottom: '2px' }}>
                    Madurai Branch
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.5 }}>
                    TCE-TBI, Thiagarajar College of Engineering, Thiruparankundram, Madurai, Tamil Nadu 625015, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Direct Helplines & Portals */}
          <div>
            <div className="atpl-pro-heading">Support &amp; Portals</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <a href="tel:04435537618" className="atpl-pro-link">
                <Phone size={14} color="#0071ba" style={{ flexShrink: 0 }} />
                <span>044 3553 7618 (Chennai Desk)</span>
              </a>
              <a href="tel:1800120774777" className="atpl-pro-link">
                <Phone size={14} color="#0071ba" style={{ flexShrink: 0 }} />
                <span>1800-120-774777 (Toll Free)</span>
              </a>
              <a href="mailto:info@atplgroup.com" className="atpl-pro-link">
                <Mail size={14} color="#0071ba" style={{ flexShrink: 0 }} />
                <span>info@atplgroup.com</span>
              </a>

              <div style={{ borderTop: '1px solid #e2e8f0', marginTop: '0.45rem', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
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
                    className="atpl-pro-link"
                    style={{ fontSize: '0.82rem', color: '#0071ba' }}
                  >
                    <span>{portal.label}</span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div
          className="atpl-pro-bottom"
          style={{
            borderTop: '1px solid #e2e8f0',
            padding: '1.15rem 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem 1.5rem',
            fontSize: '0.78rem',
            color: '#64748b'
          }}
        >
          <div>
            © {new Date().getFullYear()} Archery Technocrats Private Limited. All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem 1rem' }}>
            {[
              { label: 'Security & 21 CFR Part 11', view: 'privacy' },
              { label: 'Terms of Service', view: 'terms' },
              { label: 'Privacy Policy', view: 'privacy' }
            ].map((item, idx, arr) => (
              <React.Fragment key={item.label}>
                <a
                  href={`/${item.view}`}
                  className="atpl-pro-link"
                  onClick={(e) => { e.preventDefault(); handleNav(item.view); }}
                  style={{ fontSize: '0.78rem', fontWeight: 500, color: '#475569' }}
                >
                  {item.label}
                </a>
                {idx < arr.length - 1 && <span style={{ color: '#cbd5e1' }}>·</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
