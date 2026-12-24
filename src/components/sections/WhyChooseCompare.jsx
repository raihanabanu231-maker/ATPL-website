import React, { useState, useEffect, useRef } from 'react';
import { Check, X, ShieldCheck, Zap, Headphones, TrendingUp } from 'lucide-react';
import labelerArt from '../../assets/compare-labeler.jpg';
import mdmArt from '../../assets/compare-mdm.jpg';
import wmsArt from '../../assets/compare-wms.jpg';
import problemArt from '../../assets/compare-problem.jpg';
import './WhyChooseCompare.css';

const COMPARISON_TABS = {
  labeler: {
    id: 'labeler',
    tabLabel: 'Perfect Labeler',
    pillLabel: 'Perfect Labeler',
    subtitle: 'A cloud-native label design and high-speed printing across multi-branch plants.',
    art: labelerArt,
    artAlt: 'ATPL Perfect Labeler cloud barcode printing workstation',
    atplPoints: [
      'AI Prompt Label Creation',
      'Excel & PDF Direct Import',
      'Cloud Multi-Branch Sync',
      'Zero Extra Printer Fees',
      'No Technical Training Needed',
      'Built-in Barcode & RFID',
      'Instant Browser Deployment',
      'Direct ATPL Support Desk'
    ],
    otherPoints: [
      'Manual Template Coding',
      'Complex Database Scripts',
      'Local Desktop Installs',
      'Per-Printer Seat Licensing',
      'Steep Designer Learning Curve',
      'Paid Encoding Plugins',
      'Heavy Workstation Setup',
      'Slow Ticket Escalations'
    ]
  },
  mdm: {
    id: 'mdm',
    tabLabel: 'Perfect Edge MDM',
    pillLabel: 'Perfect Edge MDM',
    subtitle: 'Centralized rugged device, scanner, and RFID fleet governance across every shop floor.',
    art: mdmArt,
    artAlt: 'ATPL Perfect Edge MDM enterprise device management hub',
    atplPoints: [
      'Multi-Tenant Cloud Console',
      'Device Health & Battery Monitoring',
      'Device Location Tracking',
      'QR-Based Device Enrollment',
      'Centralized Group Device Commands',
      'Built for Enterprise POS & Rugged Handhelds',
      'Dedicated ATPL Engineering Support'
    ],
    otherPoints: [
      'Complex Device Administration',
      'Limited Device-Specific Customization',
      'Manual Device Monitoring',
      'Individual Device Configuration',
      'Time-Consuming Fleet Updates',
      'Generic Device Management Tools',
      'Standardized Support Workflows'
    ]
  },
  wms: {
    id: 'wms',
    tabLabel: 'Perfect Stocks WMS',
    pillLabel: 'Perfect Stocks WMS',
    subtitle: 'Real-time warehouse traceability, FIFO dispatch control, and direct ERP synchronization.',
    art: wmsArt,
    artAlt: 'ATPL Perfect Stocks WMS smart warehouse automation',
    atplPoints: [
      'Real-Time Bin & Rack Visibility',
      'Native SAP & Oracle ERP Sync',
      'Automated FIFO / FEFO Picking',
      'RAIN RFID Gate Auto-Verification',
      'Zero-Error Dispatch Validation',
      'Handheld & Voice Guided Putaway',
      'Go Live in Weeks, Not Months',
      'Direct ATPL Support Desk'
    ],
    otherPoints: [
      'Delayed Spreadsheet Audits',
      'Fragile Batch CSV Uploads',
      'Manual Stock Ageing Guesswork',
      'Slow Manual Gate Counting',
      'Costly Wrong-Part Shipments',
      'Paper Pick-List Bottlenecks',
      '6–12 Month Legacy Rollouts',
      'Slow Ticket Escalations'
    ]
  }
};

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Compliance & Support',
    sub: 'SLAs'
  },
  {
    icon: Zap,
    title: 'Faster Deployment',
    sub: 'Go Live in Minutes'
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    sub: 'Always Here For You'
  },
  {
    icon: TrendingUp,
    title: 'Scalable Solutions',
    sub: 'Grow Without Limits'
  }
];

const VIEW_MODES = [
  { id: 'other', label: 'Other solutions' },
  { id: 'compare', label: 'Compare' },
  { id: 'atpl', label: 'ATPL' }
];

export const WhyChooseCompare = () => {
  const [activeTab, setActiveTab] = useState('labeler');
  const [viewMode, setViewMode] = useState('compare');
  const [linkedRow, setLinkedRow] = useState(0);
  const [isListPaused, setIsListPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef(null);
  const currentData = COMPARISON_TABS[activeTab];
  const modeIndex = VIEW_MODES.findIndex((m) => m.id === viewMode);

  useEffect(() => {
    if (isListPaused) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const totalRows = currentData.atplPoints.length;
    const timer = setInterval(() => {
      setLinkedRow((prev) => (prev + 1) % totalRows);
    }, 2200);
    return () => clearInterval(timer);
  }, [isListPaused, activeTab, currentData.atplPoints.length]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleToggleSide = (side) => {
    setViewMode((prev) => (prev === side ? 'compare' : side));
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="wcc-heading"
      className={`wcc-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="wcc-container">
        <div className="wcc-header">
          <h2 id="wcc-heading" className="wcc-title">
            Why choose <span className="wcc-title-accent">ATPL software solutions</span>
          </h2>
          <p className="wcc-subtitle">{currentData.subtitle}</p>
        </div>

        {/* Product Tabs + Segmented Slider */}
        <div className="wcc-toolbar">
          <div className="wcc-tabs" role="tablist" aria-label="ATPL Software Solutions">
            {Object.values(COMPARISON_TABS).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`wcc-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  setLinkedRow(0);
                }}
              >
                {tab.tabLabel}
              </button>
            ))}
          </div>

          <div className="wcc-mode-switch" role="group" aria-label="Comparison view mode">
            <span
              className="wcc-mode-indicator"
              aria-hidden="true"
              style={{ transform: `translateX(${modeIndex * 100}%)` }}
            />
            {VIEW_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                aria-pressed={viewMode === mode.id}
                className={`wcc-mode-btn ${viewMode === mode.id ? 'is-active' : ''}`}
                onClick={() => setViewMode(mode.id)}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Panels */}
        <div className={`wcc-stage mode-${viewMode}`}>
          {viewMode !== 'other' && (
            <div className="wcc-panel wcc-panel-atpl">
              <button
                type="button"
                className="wcc-panel-pill wcc-panel-pill--atpl"
                onClick={() => handleToggleSide('atpl')}
                title={viewMode === 'atpl' ? 'Show side-by-side comparison' : `Focus on ${currentData.pillLabel}`}
              >
                <Check size={14} strokeWidth={3} />
                <span>{currentData.pillLabel}</span>
              </button>

              <div className="wcc-panel-body">
                <div className="wcc-art-wrap">
                  <div className="wcc-art-stage">
                    <img
                      src={currentData.art}
                      alt={currentData.artAlt}
                      className="wcc-art-img"
                    />
                  </div>
                </div>

                <ul
                  className="wcc-points"
                  aria-label={`${currentData.pillLabel} advantages`}
                  onMouseLeave={() => setIsListPaused(false)}
                >
                  {currentData.atplPoints.map((point, idx) => (
                    <li
                      key={point}
                      className={`wcc-point ${linkedRow === idx ? 'is-linked' : ''}`}
                      onMouseEnter={() => {
                        setIsListPaused(true);
                        setLinkedRow(idx);
                      }}
                      onFocus={() => {
                        setIsListPaused(true);
                        setLinkedRow(idx);
                      }}
                      onBlur={() => setIsListPaused(false)}
                      tabIndex={0}
                    >
                      <span className="wcc-point-icon wcc-point-icon--atpl" aria-hidden="true">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {viewMode === 'compare' && (
            <div className="wcc-vs-badge" aria-hidden="true">
              VS
            </div>
          )}

          {viewMode !== 'atpl' && (
            <div className="wcc-panel wcc-panel-other">
              <button
                type="button"
                className="wcc-panel-pill wcc-panel-pill--other"
                onClick={() => handleToggleSide('other')}
                title={viewMode === 'other' ? 'Show side-by-side comparison' : 'Focus on Other Solutions'}
              >
                <X size={14} strokeWidth={3} />
                <span>Other Solutions</span>
              </button>

              <div className="wcc-panel-body">
                <div className="wcc-art-wrap">
                  <div className="wcc-art-stage">
                    <img
                      src={problemArt}
                      alt="Legacy software complexity and error bottlenecks"
                      className="wcc-art-img"
                    />
                  </div>
                </div>

                <ul
                  className="wcc-points"
                  aria-label="Other solutions limitations"
                  onMouseLeave={() => setIsListPaused(false)}
                >
                  {currentData.otherPoints.map((point, idx) => (
                    <li
                      key={point}
                      className={`wcc-point ${linkedRow === idx ? 'is-linked' : ''}`}
                      onMouseEnter={() => {
                        setIsListPaused(true);
                        setLinkedRow(idx);
                      }}
                      onFocus={() => {
                        setIsListPaused(true);
                        setLinkedRow(idx);
                      }}
                      onBlur={() => setIsListPaused(false)}
                      tabIndex={0}
                    >
                      <span className="wcc-point-icon wcc-point-icon--other" aria-hidden="true">
                        <X size={11} strokeWidth={3} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        <p className="wcc-helper-note">
          Hover a point to see what it replaces. Click a label to focus on one side.
        </p>

        {/* Bottom Trust Strip */}
        <div className="wcc-trust-bar">
          {TRUST_ITEMS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div key={item.title} className="wcc-trust-item">
                <span className="wcc-trust-icon" aria-hidden="true">
                  <IconComponent size={18} strokeWidth={2.2} />
                </span>
                <div>
                  <span className="wcc-trust-title">{item.title}</span>
                  <span className="wcc-trust-sub">{item.sub}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
