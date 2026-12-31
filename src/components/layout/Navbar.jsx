import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { AtplLogo } from '../shared/AtplLogo';
import { preloadRoute } from '../../utils/routePreload';
import {
  Sparkles,
  Menu,
  X,
  Search,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  Settings,
  Zap,
  Package,
  Layers,
  Handshake,
  Star,
  ShieldCheck,
  Building2,
  Home,
  Phone,
  ArrowUpRight,
  Mail
} from 'lucide-react';

// Mobile menu row: tapping the LABEL goes to the page,
// tapping the CHEVRON only opens or closes the dropdown.
const MobileAccordionHeader = ({ icon, label, isOpen, onGo, onToggle }) => (
  <div
    style={{
      width: '100%',
      minHeight: '44px',
      background: '#f8fafc',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      padding: '0 0.5rem 0 1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}
  >
    <button
      type="button"
      onClick={onGo}
      style={{
        flex: 1,
        minHeight: '44px',
        display: 'flex',
        alignItems: 'center',
        gap: '0.55rem',
        background: 'none',
        border: 'none',
        padding: 0,
        fontSize: '0.96rem',
        fontWeight: 700,
        color: '#0e1a2b',
        cursor: 'pointer',
        textAlign: 'left'
      }}
    >
      {icon}
      <span>{label}</span>
    </button>
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Toggle ${label} menu`}
      aria-expanded={isOpen}
      style={{
        width: '44px',
        minHeight: '44px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: 'pointer'
      }}
    >
      <ChevronDown
        size={18}
        color="#5b6a84"
        style={{
          transform: isOpen ? 'rotate(180deg)' : 'none',
          transition: 'transform 0.2s ease'
        }}
      />
    </button>
  </div>
);

const NAV_DROPDOWN_KEYS = ['hardware', 'software'];

const NAV_DROPDOWN_ITEMS = {
  hardware: [
    { label: 'Barcode Scanners', target: 'barcode-scanners' },
    { label: 'Mobile Computers', target: 'mobile-computers' },
    { label: 'Tablets', target: 'tablets' },
    { label: 'Printers', target: 'printers' },
    { label: 'Printing Supplies', target: 'printing-supplies' },
    { label: 'RFID Solutions', target: 'rfid-solutions' },
    { label: 'Fixed Industrial Scanners', target: 'fixed-industrial-scanners' },
    { label: 'Machine Vision Systems', target: 'machine-vision-systems' },
    { label: 'Interactive Kiosks', target: 'interactive-kiosks' },
    { label: 'Point of Sale (POS)', target: 'point-of-sale' },
    { label: 'Accessories', target: 'accessories' }
  ],
  software: [
    { label: 'PerfectEdge MDM', target: 'mdm' },
    { label: 'Perfect Labeler', target: 'labeler' },
    { label: 'Perfect Flow 360', target: 'flow360' },
    { label: 'Perfect Stocks WMS', target: 'warehouse' },
    { label: 'Perfect Trace', target: 'trace' },
    { label: 'Perfect PMS', target: 'pms' },
    { label: 'Perfect Audit', target: 'audit' },
    { label: 'Perfect Verifier', target: 'verifier' },
    { label: 'Computer Vision System', target: 'vision' }
  ]
};

export const Navbar = ({ onOpenSearch }) => {
  const { currentView, setCurrentView, openDemoModal } = useApp();

  // Navigation & dropdown state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Search expander state
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Mobile drawer accordion state
  const [mobileExpandedSection, setMobileExpandedSection] = useState(null);
  const [getInTouchOpen, setGetInTouchOpen] = useState(false);

  // Sliding pill highlight coordinates
  const [pillStyle, setPillStyle] = useState({ opacity: 0, left: 0, width: 0, height: 0, top: 0 });

  // DOM Refs
  const headerRef = useRef(null);
  const navContainerRef = useRef(null);
  const navItemRefs = useRef({});
  const closeTimeoutRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchContainerRef = useRef(null);
  const getInTouchRef = useRef(null);

  // Track scroll position: shrink navbar from 64px to 54px past 20px
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update sliding soft pill highlight over nav items
  useEffect(() => {
    const targetKey = hoveredNav || activeDropdown;
    if (targetKey && navItemRefs.current[targetKey] && navContainerRef.current) {
      const el = navItemRefs.current[targetKey];
      const navContainer = navContainerRef.current;
      const elRect = el.getBoundingClientRect();
      const containerRect = navContainer.getBoundingClientRect();

      setPillStyle({
        opacity: 1,
        left: elRect.left - containerRect.left,
        width: elRect.width,
        height: elRect.height,
        top: elRect.top - containerRect.top
      });
    } else {
      setPillStyle(prev => ({ ...prev, opacity: 0 }));
    }
  }, [hoveredNav, activeDropdown]);

  // Hover intent for dropdowns
  const handleDropdownEnter = (name) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setHoveredNav(name);
    setActiveDropdown(name);
  };

  const handleDropdownLeave = () => {
    setHoveredNav(null);
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  // Clear any legacy translation preferences so site stays in plain English
  useEffect(() => {
    try {
      localStorage.removeItem('atpl_selected_lang_code');
      localStorage.removeItem('atpl_selected_lang_name');
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    } catch (e) { }
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Outside click & keyboard accessibility (Esc closes menus/drawer)
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target) && !searchQuery) {
        setSearchExpanded(false);
      }
      if (getInTouchRef.current && !getInTouchRef.current.contains(e.target)) {
        setGetInTouchOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setActiveDropdown(null);
        setSearchExpanded(false);
        setGetInTouchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [searchQuery]);

  // Focus input when search expands
  useEffect(() => {
    if (searchExpanded && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchExpanded]);

  const handleNavClick = (viewId) => {
    setCurrentView(viewId);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setGetInTouchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (onOpenSearch) {
      onOpenSearch(searchQuery);
    }
  };

  return (
    <>
      {/* Dynamic Keyframes & Responsive Rules for Header */}
      <style>{`
        /* Translucent Apple-grade Frosted Glass Header */
        .atpl-white-header {
          background-color: rgba(255, 255, 255, 0.96) !important;
          backdrop-filter: saturate(180%) blur(20px);
          -webkit-backdrop-filter: saturate(180%) blur(20px);
          color: #0e1a2b !important;
        }
        .atpl-white-header button {
          color: #0e1a2b;
        }

        /* Pulsing green dot for Telemetry Active */
        @keyframes greenPulseDot {
          0%, 100% { transform: scale(1); opacity: 0.85; box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
          50% { transform: scale(1.2); opacity: 1; box-shadow: 0 0 8px 2px rgba(16, 185, 129, 0.5); }
        }
        .green-pulse-dot {
          width: 6.5px;
          height: 6.5px;
          border-radius: 50%;
          background-color: #10b981;
          display: inline-block;
          animation: greenPulseDot 2s ease-in-out infinite;
          flex-shrink: 0;
        }

        /* White shine sweep across red engineer button every 3.6s */
        @keyframes whiteShineSweep {
          0% { transform: translateX(-160%) skewX(-20deg); }
          30%, 100% { transform: translateX(260%) skewX(-20deg); }
        }
        .talk-engineer-shine {
          position: absolute;
          top: 0;
          left: 0;
          width: 45%;
          height: 100%;
          background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.45) 50%, transparent 100%);
          animation: whiteShineSweep 3.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          pointer-events: none;
          z-index: 1;
        }
        .talk-engineer-btn:hover .talk-engineer-arrow {
          transform: translateX(4px);
        }
        .talk-engineer-arrow {
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Responsive Breakpoints */
        @media (max-width: 1120px) {
          .atpl-desktop-nav { display: none !important; }
          .desktop-only-action { display: none !important; }
          .mobile-toggle-btn { display: flex !important; }
        }
        @media (min-width: 1121px) {
          .atpl-desktop-nav { display: flex !important; }
          .desktop-only-action { display: inline-flex !important; }
          .mobile-toggle-btn { display: none !important; }
        }
        @media (max-width: 900px) {
          .top-strip-tagline { display: none !important; }
          .top-strip-telemetry { display: none !important; }
          .nav-search-wrap { display: none !important; }
        }
        @media (max-width: 640px) {
          .top-strip-ticker-wrap { display: none !important; }
        }

        /* Accessibility: respect prefers-reduced-motion */
        @media (prefers-reduced-motion: reduce) {
          .green-pulse-dot,
          .talk-engineer-shine {
            animation: none !important;
          }
          .talk-engineer-arrow {
            transition: none !important;
          }
        }
      `}</style>

      {/* Unified Translucent Apple-Style Sticky Navbar */}
      <header
        ref={headerRef}
        className="atpl-white-header"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          backgroundColor: 'rgba(255, 255, 255, 0.86)',
          boxShadow: isScrolled ? '0 4px 20px rgba(15, 23, 42, 0.08)' : '0 1px 0 rgba(15, 23, 42, 0.06)',
          borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
          transition: 'height 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease',
          height: isScrolled ? '60px' : '72px',
          width: '100%',
          maxWidth: '100vw',
          boxSizing: 'border-box'
        }}
      >
        <div
          style={{
            maxWidth: 'none',
            width: '100%',
            height: '100%',
            margin: '0 auto',
            padding: '0 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxSizing: 'border-box',
            position: 'relative'
          }}
        >
          {/* Left: Brand Logo with dark text for white navbar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', flexShrink: 0 }}>
            <AtplLogo
              size={isScrolled ? 56 : 66}
              showText={true}
              lightText={false}
              onClick={() => handleNavClick('home')}
            />
          </div>

          {/* Center: Dropdown items + sliding soft pill highlight (#f1f5f9) */}
          <nav
            ref={navContainerRef}
            className="atpl-desktop-nav"
            role="menubar"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.2rem',
              position: 'relative'
            }}
          >
            {/* Sliding Soft Pill Highlight (subtle light slate #f1f5f9) */}
            <div
              style={{
                position: 'absolute',
                top: `${pillStyle.top || 0}px`,
                left: `${pillStyle.left || 0}px`,
                width: `${pillStyle.width || 0}px`,
                height: `${pillStyle.height || 0}px`,
                backgroundColor: '#f1f5f9',
                borderRadius: '9999px',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                opacity: pillStyle.opacity,
                pointerEvents: 'none',
                zIndex: 1
              }}
            />

            <div
              ref={(el) => { navItemRefs.current.home = el; }}
              onMouseEnter={() => {
                if (closeTimeoutRef.current) {
                  clearTimeout(closeTimeoutRef.current);
                  closeTimeoutRef.current = null;
                }
                setActiveDropdown(null);
                setHoveredNav('home');
                preloadRoute('home');
              }}
              onMouseLeave={() => setHoveredNav(null)}
              style={{ position: 'relative', zIndex: 2 }}
            >
              <a
                href="/"
                onFocus={() => preloadRoute('home')}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('home');
                }}
                role="menuitem"
                aria-current={currentView === 'home' ? 'page' : undefined}
                style={{
                  background: 'transparent',
                  border: 'none',
                  textDecoration: 'none',
                  color: (hoveredNav === 'home' || currentView === 'home') ? '#0071ba' : '#0e1a2b',
                  padding: '0.45rem 0.75rem',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '9999px',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.15s ease'
                }}
              >
                <span>Home</span>
              </a>
            </div>

            {/* Direct Top-Level Header Link: About Us */}
            <div
              ref={(el) => { navItemRefs.current.about = el; }}
              onMouseEnter={() => {
                if (closeTimeoutRef.current) {
                  clearTimeout(closeTimeoutRef.current);
                  closeTimeoutRef.current = null;
                }
                setActiveDropdown(null);
                setHoveredNav('about');
                preloadRoute('about');
              }}
              onMouseLeave={() => setHoveredNav(null)}
              style={{ position: 'relative', zIndex: 2 }}
            >
              <a
                href="/about"
                onFocus={() => preloadRoute('about')}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('about');
                }}
                role="menuitem"
                aria-current={currentView === 'about' ? 'page' : undefined}
                style={{
                  background: 'transparent',
                  border: 'none',
                  textDecoration: 'none',
                  color: (hoveredNav === 'about' || currentView === 'about') ? '#0071ba' : '#0e1a2b',
                  padding: '0.45rem 0.75rem',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '9999px',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.15s ease'
                }}
              >
                <span>About Us</span>
              </a>
            </div>

            {[
              { id: 'software', label: 'Software' },
              { id: 'hardware', label: 'Hardware' }
            ].map((item) => {
              const isHighlighted = activeDropdown === item.id || hoveredNav === item.id || currentView === item.id;
              return (
                <div
                  key={item.id}
                  ref={(el) => { navItemRefs.current[item.id] = el; }}
                  onMouseEnter={() => { handleDropdownEnter(item.id); preloadRoute(item.id); }}
                  onMouseLeave={handleDropdownLeave}
                  style={{ position: 'relative', zIndex: 2 }}
                >
                  <a
                    href={`/${item.id}`}
                    onFocus={() => preloadRoute(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      if (item.id === 'hardware') {
                        try {
                          sessionStorage.setItem('atpl_nav_target', JSON.stringify({ view: 'hardware', target: 'all' }));
                        } catch {}
                        window.dispatchEvent(new CustomEvent('atpl:select-filter', { detail: { view: 'hardware', target: 'all' } }));
                        handleNavClick('hardware');
                        return;
                      }
                      if (activeDropdown === item.id) {
                        handleNavClick(item.id);
                      } else {
                        handleDropdownEnter(item.id);
                      }
                    }}
                    role="menuitem"
                    aria-haspopup="true"
                    aria-expanded={activeDropdown === item.id}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      textDecoration: 'none',
                      color: isHighlighted ? '#0071ba' : '#0e1a2b',
                      padding: '0.45rem 0.75rem',
                      fontSize: '0.92rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      borderRadius: '9999px',
                      whiteSpace: 'nowrap',
                      transition: 'color 0.15s ease'
                    }}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={14}
                      color={(activeDropdown === item.id || hoveredNav === item.id) ? '#0071ba' : '#5b6a84'}
                      style={{
                        transform: activeDropdown === item.id ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), color 0.15s ease'
                      }}
                    />
                  </a>

                  {activeDropdown === item.id && (
                    <div
                      role="menu"
                      style={{
                        position: 'absolute',
                        top: 'calc(100% + 6px)',
                        left: 0,
                        minWidth: '250px',
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '12px',
                        boxShadow: '0 14px 36px rgba(15, 23, 42, 0.14)',
                        padding: '0.4rem',
                        zIndex: 1200,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px'
                      }}
                    >
                      {(NAV_DROPDOWN_ITEMS[item.id] || []).map((sub) => (
                        <a
                          key={sub.label}
                          href={`/${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            try {
                              sessionStorage.setItem('atpl_nav_target', JSON.stringify({ view: item.id, target: sub.target }));
                            } catch {}
                            window.dispatchEvent(new CustomEvent('atpl:select-filter', { detail: { view: item.id, target: sub.target } }));
                            setActiveDropdown(null);
                            handleNavClick(item.id);
                          }}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            padding: '0.55rem 0.85rem',
                            borderRadius: '8px',
                            textDecoration: 'none',
                            backgroundColor: 'transparent',
                            color: '#0f172a',
                            fontSize: '0.86rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            boxSizing: 'border-box',
                            transition: 'background-color 0.15s ease, color 0.15s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#eff6ff';
                            e.currentTarget.style.color = '#0071ba';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = '#0f172a';
                          }}
                        >
                          <span>{sub.label}</span>
                          <ArrowRight size={13} opacity={0.6} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Direct Top-Level Header Link: Partners */}
            <div
              ref={(el) => { navItemRefs.current.partners = el; }}
              onMouseEnter={() => {
                if (closeTimeoutRef.current) {
                  clearTimeout(closeTimeoutRef.current);
                  closeTimeoutRef.current = null;
                }
                setActiveDropdown(null);
                setHoveredNav('partners');
                preloadRoute('partners');
              }}
              onMouseLeave={() => setHoveredNav(null)}
              style={{ position: 'relative', zIndex: 2 }}
            >
              <a
                href="/partners"
                onFocus={() => preloadRoute('partners')}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveDropdown(null);
                  handleNavClick('partners');
                }}
                role="menuitem"
                style={{
                  background: 'transparent',
                  border: 'none',
                  textDecoration: 'none',
                  color: (currentView === 'partners' || hoveredNav === 'partners') ? '#0071ba' : '#0e1a2b',
                  padding: '0.45rem 0.75rem',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '9999px',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.15s ease'
                }}
              >
                <span>Partners</span>
              </a>
            </div>

            {/* Direct Top-Level Header Link: Blog */}
            <div
              ref={(el) => { navItemRefs.current.blog = el; }}
              onMouseEnter={() => {
                if (closeTimeoutRef.current) {
                  clearTimeout(closeTimeoutRef.current);
                  closeTimeoutRef.current = null;
                }
                setActiveDropdown(null);
                setHoveredNav('blog');
                preloadRoute('blog');
              }}
              onMouseLeave={() => setHoveredNav(null)}
              style={{ position: 'relative', zIndex: 2 }}
            >
              <a
                href="/blog"
                onFocus={() => preloadRoute('blog')}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('blog');
                }}
                role="menuitem"
                aria-current={(currentView === 'blog' || currentView === 'blog-detail') ? 'page' : undefined}
                style={{
                  background: 'transparent',
                  border: 'none',
                  textDecoration: 'none',
                  color: (hoveredNav === 'blog' || currentView === 'blog' || currentView === 'blog-detail') ? '#0071ba' : '#0e1a2b',
                  padding: '0.45rem 0.75rem',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '9999px',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.15s ease'
                }}
              >
                <span>Blog</span>
              </a>
            </div>

            {/* Direct Top-Level Header Link: Contact Us */}
            <div
              ref={(el) => { navItemRefs.current.contact = el; }}
              onMouseEnter={() => {
                if (closeTimeoutRef.current) {
                  clearTimeout(closeTimeoutRef.current);
                  closeTimeoutRef.current = null;
                }
                setActiveDropdown(null);
                setHoveredNav('contact');
                preloadRoute('contact');
              }}
              onMouseLeave={() => setHoveredNav(null)}
              style={{ position: 'relative', zIndex: 2 }}
            >
              <a
                href="/contact"
                onFocus={() => preloadRoute('contact')}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                role="menuitem"
                aria-current={currentView === 'contact' ? 'page' : undefined}
                style={{
                  background: 'transparent',
                  border: 'none',
                  textDecoration: 'none',
                  color: (hoveredNav === 'contact' || currentView === 'contact') ? '#0071ba' : '#0e1a2b',
                  padding: '0.45rem 0.75rem',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '9999px',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.15s ease'
                }}
              >
                <span>Contact Us</span>
              </a>
            </div>
          </nav>

          {/* Right: Get in Touch CTA + Mobile Navigation Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => openDemoModal({ mode: 'enquiry', solution: 'Navbar Get in Touch', notes: 'Initiated from Navbar Get in Touch button' })}
              className="talk-engineer-btn desktop-only-action"
              style={{
                background: 'linear-gradient(135deg, #0071ba 0%, #0284c7 100%)',
                color: '#ffffff',
                border: '1px solid #0071ba',
                borderRadius: '9999px',
                fontWeight: 700,
                fontSize: '0.86rem',
                padding: '0.4rem 0.48rem 0.4rem 1.05rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                boxShadow: '0 4px 14px rgba(0, 113, 186, 0.28)',
                position: 'relative',
                overflow: 'hidden',
                flexShrink: 0,
                transition: 'transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 113, 186, 0.36)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(0, 113, 186, 0.28)';
              }}
            >
              <span className="talk-engineer-shine" aria-hidden="true" />
              <span style={{ position: 'relative', zIndex: 2 }}>Get in Touch</span>
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  color: '#0071ba',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  zIndex: 2
                }}
              >
                <ArrowUpRight size={14} strokeWidth={2.5} className="talk-engineer-arrow" />
              </span>
            </button>

            {/* Mobile Hamburger Button (44x44px minimum tap target) */}
            <button
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              style={{
                background: '#f1f5f9',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                width: '44px',
                height: '44px',
                minWidth: '44px',
                minHeight: '44px',
                padding: 0,
                color: '#0e1a2b',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.15s ease'
              }}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* 4) Mobile Full-Screen Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: '100vw',
              height: '100dvh',
              backgroundColor: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              zIndex: 99999,
              overflow: 'hidden',
              boxSizing: 'border-box'
            }}
          >
            {/* Drawer Top Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1.25rem',
                borderBottom: '1px solid #e2e8f0',
                backgroundColor: '#ffffff',
                flexShrink: 0
              }}
            >
              <AtplLogo
                size={46}
                showText={true}
                lightText={false}
                onClick={() => {
                  handleNavClick('home');
                  setMobileMenuOpen(false);
                }}
              />
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                style={{
                  width: '44px',
                  height: '44px',
                  minWidth: '44px',
                  minHeight: '44px',
                  borderRadius: '50%',
                  background: '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  color: '#0e1a2b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={22} />
              </button>
            </div>

            {/* Scrollable Navigation Body */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                WebkitOverflowScrolling: 'touch',
                padding: '1rem 1.25rem 3.5rem 1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem'
              }}
            >
              {/* 0. Home Direct Link */}
              <button
                onClick={() => handleNavClick('home')}
                style={{
                  width: '100%',
                  minHeight: '44px',
                  background: currentView === 'home' ? '#eff6ff' : '#f8fafc',
                  border: currentView === 'home' ? '1px solid #bfdbfe' : '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '0.7rem 1rem',
                  fontSize: '0.96rem',
                  fontWeight: 700,
                  color: currentView === 'home' ? '#0071ba' : '#0e1a2b',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Home size={17} color="#0071ba" />
                  <span>Home</span>
                </span>
                <ArrowRight size={16} color="#5b6a84" />
              </button>

              {/* 1. About Us Direct Link */}
              <button
                onClick={() => handleNavClick('about')}
                style={{
                  width: '100%',
                  minHeight: '44px',
                  background: currentView === 'about' ? '#eff6ff' : '#f8fafc',
                  border: currentView === 'about' ? '1px solid #bfdbfe' : '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '0.7rem 1rem',
                  fontSize: '0.96rem',
                  fontWeight: 700,
                  color: currentView === 'about' ? '#0071ba' : '#0e1a2b',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Building2 size={17} color="#0071ba" />
                  <span>About Us</span>
                </span>
                <ArrowRight size={16} color="#5b6a84" />
              </button>

              {/* 2. Software Accordion */}
              <div>
                <MobileAccordionHeader
                  icon={<Layers size={17} color="#0071ba" />}
                  label="Software"
                  isOpen={mobileExpandedSection === 'software'}
                  onGo={() => handleNavClick('software')}
                  onToggle={() => setMobileExpandedSection(mobileExpandedSection === 'software' ? null : 'software')}
                />
                {mobileExpandedSection === 'software' && (
                  <div style={{ padding: '0.5rem 0.5rem 0.5rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', borderLeft: '2px solid #0071ba', marginLeft: '0.5rem', marginTop: '0.35rem' }}>
                    <button onClick={() => handleNavClick('software')} style={{ minHeight: '44px', background: 'rgba(0, 113, 186, 0.08)', borderRadius: '6px', border: '1px solid rgba(0, 113, 186, 0.25)', textAlign: 'left', padding: '0.5rem 0.65rem', color: '#0071ba', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Star size={13} fill="#0071ba" color="#0071ba" /> PerfectEdge MDM™</span>
                      <span style={{ backgroundColor: '#0071ba', color: '#fff', fontSize: '0.62rem', padding: '1px 5px', borderRadius: '4px' }}>FLEET</span>
                    </button>
                    <button onClick={() => handleNavClick('software')} style={{ minHeight: '44px', background: 'rgba(245, 158, 11, 0.08)', borderRadius: '6px', border: '1px solid rgba(245, 158, 11, 0.25)', textAlign: 'left', padding: '0.5rem 0.65rem', color: '#b45309', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Star size={13} fill="#d97706" color="#d97706" /> Perfect Labeler™</span>
                      <span style={{ backgroundColor: '#f59e0b', color: '#0f172a', fontSize: '0.62rem', padding: '1px 5px', borderRadius: '4px' }}>AI CLOUD</span>
                    </button>
                    <button onClick={() => handleNavClick('software')} style={{ minHeight: '44px', background: 'none', border: 'none', textAlign: 'left', padding: '0.5rem', color: '#0e1a2b', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>Perfect Flow 360™ (CRM & Ops)</button>
                    <button onClick={() => handleNavClick('software')} style={{ minHeight: '44px', background: 'none', border: 'none', textAlign: 'left', padding: '0.5rem', color: '#0e1a2b', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>Perfect Stocks WMS</button>
                    <button onClick={() => handleNavClick('software')} style={{ minHeight: '44px', background: 'none', border: 'none', textAlign: 'left', padding: '0.5rem', color: '#0071ba', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>Perfect Trace™ (Serialization & Aggregation)</button>
                    <button onClick={() => handleNavClick('software')} style={{ minHeight: '44px', background: 'none', border: 'none', textAlign: 'left', padding: '0.5rem', color: '#0e1a2b', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>Perfect PMS™ (Production OEE)</button>
                    <button onClick={() => handleNavClick('software')} style={{ minHeight: '44px', background: 'none', border: 'none', textAlign: 'left', padding: '0.5rem', color: '#0071ba', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>Perfect Audit™ (ISO & Compliance)</button>
                    <button onClick={() => handleNavClick('software')} style={{ minHeight: '44px', background: 'none', border: 'none', textAlign: 'left', padding: '0.5rem', color: '#0e1a2b', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>Perfect Verifier™ (Quality Control)</button>
                    <button onClick={() => handleNavClick('software')} style={{ minHeight: '44px', background: 'none', border: 'none', textAlign: 'left', padding: '0.5rem', color: '#0071ba', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>Computer Vision System (AI Inspection)</button>
                    <button onClick={() => handleNavClick('software')} style={{ minHeight: '44px', background: '#f1f5f9', borderRadius: '6px', border: '1px solid #e2e8f0', textAlign: 'left', padding: '0.5rem 0.75rem', color: '#0071ba', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span>Explore All Software Suites</span>
                    </button>
                  </div>
                )}
              </div>

              {/* 3. Hardware Accordion */}
              <div>
                <MobileAccordionHeader
                  icon={<Package size={17} color="#0071ba" />}
                  label="Hardware"
                  isOpen={mobileExpandedSection === 'hardware'}
                  onGo={() => handleNavClick('hardware')}
                  onToggle={() => setMobileExpandedSection(mobileExpandedSection === 'hardware' ? null : 'hardware')}
                />
                {mobileExpandedSection === 'hardware' && (
                  <div style={{ padding: '0.5rem 0.5rem 0.5rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', borderLeft: '2px solid #0071ba', marginLeft: '0.5rem', marginTop: '0.35rem' }}>
                    <button onClick={() => handleNavClick('hardware')} style={{ minHeight: '44px', background: 'none', border: 'none', textAlign: 'left', padding: '0.5rem', color: '#0e1a2b', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>Fixed UHF RFID Portals & Antennas</button>
                    <button onClick={() => handleNavClick('hardware')} style={{ minHeight: '44px', background: 'none', border: 'none', textAlign: 'left', padding: '0.5rem', color: '#0071ba', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>Industrial 2D & DPM Barcode Scanners</button>
                    <button onClick={() => handleNavClick('hardware')} style={{ minHeight: '44px', background: 'none', border: 'none', textAlign: 'left', padding: '0.5rem', color: '#0e1a2b', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>Industrial Barcode & RFID Printers</button>
                    <button onClick={() => handleNavClick('hardware')} style={{ minHeight: '44px', background: 'none', border: 'none', textAlign: 'left', padding: '0.5rem', color: '#0071ba', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>Rugged Handheld Computers & PDAs</button>
                    <button onClick={() => handleNavClick('hardware')} style={{ minHeight: '44px', background: '#f1f5f9', borderRadius: '6px', border: '1px solid #e2e8f0', textAlign: 'left', padding: '0.5rem 0.75rem', color: '#0071ba', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span>Explore All Hardware Catalog</span>
                    </button>
                  </div>
                )}
              </div>

              {/* 4. Partners Direct Link */}
              <button
                onClick={() => handleNavClick('partners')}
                style={{
                  width: '100%',
                  minHeight: '44px',
                  background: currentView === 'partners' ? '#eff6ff' : '#f8fafc',
                  border: currentView === 'partners' ? '1px solid #bfdbfe' : '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '0.65rem 0.85rem',
                  color: currentView === 'partners' ? '#0071ba' : '#0e1a2b',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Handshake size={17} color="#0071ba" />
                  <span>Partners</span>
                </span>
                <ArrowRight size={15} color="#0071ba" />
              </button>

              {/* 4B. Blog Direct Link */}
              <button
                onClick={() => handleNavClick('blog')}
                style={{
                  width: '100%',
                  minHeight: '44px',
                  background: (currentView === 'blog' || currentView === 'blog-detail') ? '#eff6ff' : '#f8fafc',
                  border: (currentView === 'blog' || currentView === 'blog-detail') ? '1px solid #bfdbfe' : '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '0.7rem 1rem',
                  fontSize: '0.96rem',
                  fontWeight: 700,
                  color: (currentView === 'blog' || currentView === 'blog-detail') ? '#0071ba' : '#0e1a2b',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Sparkles size={17} color="#0071ba" />
                  <span>Blog</span>
                </span>
                <ArrowRight size={16} color="#5b6a84" />
              </button>

              {/* 5. Contact Us Direct Link */}
              <button
                onClick={() => handleNavClick('contact')}
                style={{
                  width: '100%',
                  minHeight: '44px',
                  background: currentView === 'contact' ? '#eff6ff' : '#f8fafc',
                  border: currentView === 'contact' ? '1px solid #bfdbfe' : '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '0.7rem 1rem',
                  fontSize: '0.96rem',
                  fontWeight: 700,
                  color: currentView === 'contact' ? '#0071ba' : '#0e1a2b',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Phone size={17} color="#0071ba" />
                  <span>Contact Us</span>
                </span>
                <ArrowRight size={16} color="#5b6a84" />
              </button>

              {/* 6. Enquiry Now CTA */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openDemoModal({
                    mode: 'enquiry',
                    solution: 'Mobile Navbar Enquiry',
                    notes: 'Initiated from Mobile Navigation Drawer'
                  });
                }}
                style={{
                  width: '100%',
                  minHeight: '46px',
                  marginTop: '0.5rem',
                  background: '#0071ba',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.75rem 1rem',
                  fontSize: '0.96rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer',
                  boxShadow: '0 6px 18px rgba(0, 113, 186, 0.25)'
                }}
              >
                <Phone size={16} />
                <span>Enquiry Now</span>
              </button>

            </div>
          </div>
        )}
      </header>
    </>
  );
};