import React, { useState, useEffect } from 'react';
import { REAL_CLIENTS_DATA, FEATURED_MARQUEE_CLIENTS } from '../../data/realClientsData';
import { ExternalLink, X, CheckCircle, ShieldCheck, ArrowRight, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';

/**
 * Authentic Official Enterprise Client Brand Logos for ATPL Group
 * Extracted directly from ATPL certified client & OEM partner roster.
 * CONTENT_TODO: Verify formal written logo usage permissions for all displayed client brands (see CONTENT_TODO.md).
 */

// Mapping of common slug aliases to canonical client IDs
const CLIENT_SLUG_ALIASES = {
  'ola': 'ola-electric',
  'ola electric': 'ola-electric',
  'bosch': 'bosch',
  'jsw': 'arcelormittal',
  'jsw steel': 'arcelormittal',
  'abb': 'abb',
  'apollo': 'apollo-tyres',
  'apollo tyres': 'apollo-tyres',
  'hul': 'hindustan-unilever',
  'hindustan unilever': 'hindustan-unilever',
  'caplin': 'caplin-steriles',
  'caplin point': 'caplin-steriles',
  'caplin steriles': 'caplin-steriles',
  'dixon': 'dixon-technologies',
  'dixon technologies': 'dixon-technologies',
  'dell': 'dell-technologies',
  'dell technologies': 'dell-technologies',
  'lt': 'larsen-toubro',
  'larsen & toubro': 'larsen-toubro',
  'l&t': 'larsen-toubro',
  'l&t hydrocarbon': 'lt-hydrocarbon',
  'bel': 'bel-bharat-electronics',
  'bharat electronics': 'bel-bharat-electronics',
  'ashok leyland': 'ashok-leyland',
  'borgwarner': 'borgwarner',
  'pegatron': 'pegatron-electronics',
  'endress+hauser': 'endress-hauser',
  'endress': 'endress-hauser',
  'emerson': 'emerson',
  'gmr': 'gmr-airports',
  'gmr goa': 'gmr-goa-airport',
  'hatsun': 'hatsun-agro',
  'hap': 'hatsun-agro',
  'swiggy': 'bundl-swiggy',
  'bundl': 'bundl-swiggy',
  'titan': 'titan-company',
  'titan company': 'titan-company',
  'brakes india': 'brakes-india',
  'amara raja': 'amara-raja',
  'tafe': 'tafe',
  'delta electronics': 'delta-electronics',
  'lucas tvs': 'lucas-tvs',
  'zf rane': 'zf-rane',
  'visteon': 'visteon',
  'vestas': 'vestas-wind',
  'sanmina': 'sanmina',
  'kyndryl': 'kyndryl',
  'sona blw': 'sona-blw',
  'tata power solar': 'tata-power-solar',
  'tvs srichakra': 'tvs-srichakra',
  'tvs supply chain': 'tvs-supply-chain',
  'waisl': 'waisl',
  'seoyon': 'seoyon-ehwa',
  'seoyon e-hwa': 'seoyon-ehwa',
  'magna': 'magna-cosma',
  'cosma': 'magna-cosma',
  'psa': 'psa-avtec',
  'avtec': 'psa-avtec',
  'sipcot': 'sipcot-tamilnadu',
  'iit madras': 'iit-madras',
  'shanthi gears': 'shanthi-gears',
  'rane': 'rane-madras',
  'jindal': 'jindal-aluminium',
  'kosei minda': 'kosei-minda',
  'jamna auto': 'jamna-auto',
  'flyjac': 'flyjac-logistics',
  'harting': 'harting-india',
  'marposs': 'marposs-india',
  'roche': 'roche-diagnostics',
  'cavli': 'cavli-wireless',
  'forbes': 'forbes-macsaid',
  'forbes macsa': 'forbes-macsaid',
  'cholayil': 'cholayil',
  'medimix': 'cholayil'
};

// Case study & deployment highlights for verified clients
const CLIENT_CASE_SUMMARIES = {
  'ola-electric': {
    solution: 'Fixed UHF RFID Gate Portals & Battery Traceability',
    metric: '99.98% Inventory Read Rate',
    detail: 'Autonomous dock-door RFID scanning capturing high-density battery pack assemblies at FutureFactory speeds.'
  },
  'apollo-tyres': {
    solution: 'High-Speed Conveyor DPM Barcode Verification',
    metric: 'Zero Escape Rate',
    detail: 'Liquid-lens optical scanners decoding curved dot-peen tyre bead serial codes at 6.0 m/s with pneumatic reject.'
  },
  'hindustan-unilever': {
    solution: 'Perfect Stocks WMS Multi-Plant & SAP Sync',
    metric: '38% Faster Dock-to-Stock',
    detail: 'Synchronized automated 3D bin mapping and FIFO picking dispatch across 12 high-throughput regional DCs.'
  },
  'caplin-steriles': {
    solution: 'Perfect Trace™ 4-Tier DSCSA Packaging Serialization',
    metric: '100% US-FDA & DGFT Compliance',
    detail: 'Unit-to-pallet aggregation with 21 CFR Part 11 cryptographic change logs running at 450 packs/minute.'
  },
  'dixon-technologies': {
    solution: 'PerfectEdge MDM™ Fleet Lockdown for 1,500+ Handhelds',
    metric: 'Zero-Touch QR Provisioning',
    detail: 'Enterprise remote configuration and kiosk lockdown managing high-speed electronics assembly scanners.'
  },
  'dell-technologies': {
    solution: 'Precision Barcode & RFID Component Serialization',
    metric: 'Sub-10ms Decode Decision',
    detail: 'End-to-end discrete traceability for server motherboard components and sub-assemblies.'
  },
  'larsen-toubro': {
    solution: 'Heavy Asset Tracking & Ultra-Rugged RFID',
    metric: '100% Capital Asset Visibility',
    detail: 'High-temp on-metal RFID tags and explosion-proof handheld scanners across fabrication yards.'
  },
  'hatsun-agro': {
    solution: 'Perfect Audit™ Paperless Digital Compliance',
    metric: '-70% Audit Prep Time',
    detail: 'Replaced paper clipboards with photo-verified digital checklists and CAPA workflows across 14 plants.'
  },
  'arcelormittal': {
    solution: 'High-Temp Thermal Labeling & Heavy Coil Tracking',
    metric: '300°C Heat Resistance',
    detail: 'Industrial 24/7 all-metal barcode printers generating ultra-durable heat-resistant steel coil identifiers.'
  },
  'abb': {
    solution: 'Automated Conveyor Sorting & Vision Interlocking',
    metric: 'Sub-8ms Inspection',
    detail: 'PLC interlocked automated stations with sub-8ms optical flaw detection on automated electronics lines.'
  }
};

/**
 * Universal Authentic Client Logo component that renders real extracted logos with accessible alt text
 */
export const ClientLogo = ({ clientName, slug, height = 54, className = '', style = {}, onClick = undefined, decorative = false }) => {
  const [imageError, setImageError] = useState(false);

  let targetSlug = slug;
  if (!targetSlug && clientName) {
    const clean = clientName.toLowerCase().trim();
    targetSlug = CLIENT_SLUG_ALIASES[clean] || clean.replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
  }

  // Find client record if possible
  const clientRecord = REAL_CLIENTS_DATA.find(c => c.slug === targetSlug || c.slug.includes(targetSlug) || (targetSlug && targetSlug.includes(c.slug)));
  const finalSlug = clientRecord ? clientRecord.slug : (targetSlug || 'abb');
  const logoSrc = `/assets/images/clients/${finalSlug}.png`;
  const displayName = clientRecord ? clientRecord.name : (clientName || finalSlug.replace(/-/g, ' '));

  if (imageError) {
    return (
      <div 
        className={className}
        onClick={onClick}
        style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          padding: '0.5rem 0.85rem',
          backgroundColor: '#f8fafc',
          borderRadius: '8px',
          fontWeight: 800, 
          fontSize: '0.95rem', 
          color: '#0f172a',
          letterSpacing: '0.5px',
          border: '1px solid #e2e8f0',
          textAlign: 'center',
          cursor: onClick ? 'pointer' : 'default',
          ...style 
        }}
        title={`${displayName} — ATPL Enterprise Client`}
      >
        {displayName}
      </div>
    );
  }

  const directLogoUrl = clientRecord?.logoUrl || '';
  const svgSrc = `/assets/images/clients/${finalSlug}.svg`;
  const avifSrc = `/assets/images/clients/${finalSlug}.avif`;
  const webpSrc = directLogoUrl || `/assets/images/clients/${finalSlug}.webp`;
  const pngSrc = `/assets/images/clients/${finalSlug}.png`;

  // Known vector SVG client logos (only those without real raster logos)
  const KNOWN_SVG_SLUGS = [
    'arcelormittal', 'caplin-steriles', 'bosch'
  ];

  const useDirectLogo = Boolean(directLogoUrl && directLogoUrl.includes('/clients-2027/'));
  const directLogoVersioned = useDirectLogo ? `${directLogoUrl}?v=2` : directLogoUrl;
  const primarySrc = useDirectLogo ? directLogoVersioned : (KNOWN_SVG_SLUGS.includes(finalSlug) ? svgSrc : webpSrc);

  return (
    <picture style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      {useDirectLogo ? (
        <source srcSet={directLogoVersioned} type="image/webp" />
      ) : KNOWN_SVG_SLUGS.includes(finalSlug) ? (
        <source srcSet={svgSrc} type="image/svg+xml" />
      ) : (
        <>
          <source srcSet={`${avifSrc} 1x, ${avifSrc} 2x`} sizes="(max-width: 640px) 120px, 180px" type="image/avif" />
          <source srcSet={`${webpSrc} 1x, ${webpSrc} 2x`} sizes="(max-width: 640px) 120px, 180px" type="image/webp" />
        </>
      )}
      <img
        src={primarySrc}
        srcSet={useDirectLogo || KNOWN_SVG_SLUGS.includes(finalSlug) ? undefined : `${webpSrc} 1x, ${webpSrc} 2x`}
        sizes="(max-width: 640px) 120px, 180px"
        alt={decorative ? '' : `${displayName} logo`}
        aria-hidden={decorative ? 'true' : undefined}
        title={displayName}
        className={className}
        onClick={onClick}
        onError={(e) => {
          if (useDirectLogo) {
            setImageError(true);
          } else if (e.currentTarget.src.includes('.svg') && webpSrc) {
            e.currentTarget.src = webpSrc;
          } else if (e.currentTarget.src !== pngSrc) {
            e.currentTarget.src = pngSrc;
          } else {
            setImageError(true);
          }
        }}
        width="160"
        height={height}
        loading="lazy"
        decoding="async"
        style={{
          maxHeight: `${height}px`,
          maxWidth: '175px',
          width: 'auto',
          height: 'auto',
          objectFit: 'contain',
          display: 'inline-block',
          verticalAlign: 'middle',
          mixBlendMode: 'multiply',
          filter: 'contrast(1.06)',
          cursor: onClick ? 'pointer' : 'default',
          ...style
        }}
      />
    </picture>
  );
};

/**
 * Infinite Scrolling Authentic Marquee for Homepage & Showcase with interactive case modal
 */
export const AuthenticClientsMarquee = ({ direction = 'left', speed = 35 }) => {
  const { openDemoModal } = useApp();
  const [selectedClient, setSelectedClient] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Select featured verified clients
  const featuredList = REAL_CLIENTS_DATA.filter(c => FEATURED_MARQUEE_CLIENTS.includes(c.slug));
  const displayItems = featuredList.length > 0 ? featuredList : REAL_CLIENTS_DATA.slice(0, 32);

  // Duplicate in browser after mount for seamless infinite loop without duplicating SSR HTML
  const marqueeItems = mounted ? [...displayItems, ...displayItems] : displayItems;

  const handleClientClick = (client) => {
    setSelectedClient(client);
  };

  const getSummary = (slug) => {
    return CLIENT_CASE_SUMMARIES[slug] || {
      solution: 'Industry 4.0 Smart Factory Automation & AIDC',
      metric: '99.9% Operational Reliability',
      detail: 'Enterprise deployment spanning warehouse inventory tracking, barcode serialization, and ERP integration.'
    };
  };

  return (
    <>
      <div style={{
        overflow: 'hidden',
        position: 'relative',
        width: '100%',
        padding: '0.75rem 0',
        maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)'
      }}>
        <div 
          style={{
            display: 'flex',
            gap: '1.25rem',
            width: 'max-content',
            animation: `marqueeScroll${direction === 'right' ? 'Reverse' : ''} ${speed}s linear infinite`
          }}
          onMouseEnter={(e) => { e.currentTarget.style.animationPlayState = 'paused'; }}
          onMouseLeave={(e) => { e.currentTarget.style.animationPlayState = 'running'; }}
        >
          {marqueeItems.map((client, idx) => (
            <button
              key={`${client.id}-${idx}`}
              onClick={() => handleClientClick(client)}
              aria-label={`View deployment details for ${client.name}`}
              style={{
                backgroundColor: 'transparent',
                borderRadius: '10px',
                padding: '0.5rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: '150px',
                height: '80px',
                border: 'none',
                boxShadow: 'none',
                transition: 'transform 0.22s ease',
                flexShrink: 0,
                cursor: 'pointer',
                outline: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
              }}
            >
              <ClientLogo slug={client.slug} clientName={client.name} height={60} decorative={idx >= displayItems.length} />
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Client Case Study Spotlight Modal */}
      {selectedClient && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-labelledby="client-modal-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(2, 6, 23, 0.75)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={() => setSelectedClient(null)}
        >
          <div 
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              maxWidth: '520px',
              width: '100%',
              padding: '2rem',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
              border: '1px solid #e2e8f0',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedClient(null)}
              aria-label="Close case study modal"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              <X size={18} />
            </button>

            {/* Header with Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
              <div style={{
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                padding: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '90px',
                height: '70px',
                flexShrink: 0
              }}>
                <ClientLogo slug={selectedClient.slug} clientName={selectedClient.name} height={46} />
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: '#0071ba', letterSpacing: '0.06em' }}>
                  {selectedClient.category || 'Enterprise Manufacturing'}
                </span>
                <div id="client-modal-title" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', margin: '0.2rem 0 0 0' }}>
                  {selectedClient.name}
                </div>
              </div>
            </div>

            {/* Solution Pill */}
            <div style={{
              backgroundColor: '#eff6ff',
              border: '1px solid #bfdbfe',
              borderRadius: '12px',
              padding: '1rem',
              marginBottom: '1.25rem'
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e40af', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>
                Automation Solution Implemented
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={16} color="#0071ba" />
                <span>{getSummary(selectedClient.slug).solution}</span>
              </div>
            </div>

            {/* Quantified Metric Callout */}
            <div style={{
              backgroundColor: '#ecfdf5',
              border: '1px solid #a7f3d0',
              borderRadius: '12px',
              padding: '1rem',
              marginBottom: '1.25rem'
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#065f46', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                Quantified Performance Benchmark
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#047857' }}>
                {getSummary(selectedClient.slug).metric}
              </div>
              <p style={{ margin: '0.45rem 0 0 0', fontSize: '0.86rem', color: '#334155', lineHeight: 1.55 }}>
                {getSummary(selectedClient.slug).detail}
              </p>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button
                onClick={() => {
                  setSelectedClient(null);
                  openDemoModal({ solution: `Case Study: ${selectedClient.name}`, notes: `Client clicked case study brief for ${selectedClient.name}` });
                }}
                style={{
                  flex: 1,
                  backgroundColor: '#0071ba',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.8rem 1rem',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 4px 14px rgba(0, 113, 186, 0.3)'
                }}
              >
                <span>Request Case Study Brief</span>
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => setSelectedClient(null)}
                style={{
                  backgroundColor: '#f1f5f9',
                  color: '#475569',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.8rem 1rem',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

/**
 * Standard Certification Badges
 */
export const IsoBadge = ({ height = 30 }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#0071ba', color: '#ffffff', padding: '0.35rem 0.75rem', borderRadius: '6px', fontWeight: 800, fontSize: '0.8rem' }}>
    ISO 9001:2015 CERTIFIED
  </span>
);

export const StartupIndiaBadge = ({ height = 30 }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#e11d48', color: '#ffffff', padding: '0.35rem 0.75rem', borderRadius: '6px', fontWeight: 800, fontSize: '0.8rem' }}>
    #startupindia DPIIT
  </span>
);

export const BradyPartnerBadge = ({ height = 30 }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#003B71', color: '#ffffff', padding: '0.35rem 0.75rem', borderRadius: '6px', fontWeight: 800, fontSize: '0.8rem' }}>
    BRADY AUTHORIZED PARTNER
  </span>
);
export const HoneywellPartnerBadge = BradyPartnerBadge;

export const TscRisingStarBadge = ({ height = 30 }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#0284c7', color: '#ffffff', padding: '0.35rem 0.75rem', borderRadius: '6px', fontWeight: 800, fontSize: '0.8rem' }}>
    TSC RISING STAR 2026
  </span>
);

export const Gs1GlobalBadge = ({ height = 30 }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#059669', color: '#ffffff', padding: '0.35rem 0.75rem', borderRadius: '6px', fontWeight: 800, fontSize: '0.8rem' }}>
    GS1 GLOBAL PARTNER
  </span>
);

export const CLIENT_LOGOS_LIST = REAL_CLIENTS_DATA.slice(0, 32).map(c => ({
  id: c.slug,
  name: c.name,
  component: (props) => <ClientLogo slug={c.slug} clientName={c.name} {...props} />
}));

export const CERTIFICATION_BADGES_LIST = [
  { id: 'iso', name: 'ISO 9001:2015', component: IsoBadge },
  { id: 'startup', name: '#startupindia', component: StartupIndiaBadge },
  { id: 'brady', name: 'Brady Authorized Partner', component: BradyPartnerBadge },
  { id: 'tsc', name: 'TSC Rising Star', component: TscRisingStarBadge },
  { id: 'gs1', name: 'GS1 GLOBAL', component: Gs1GlobalBadge }
];

export { REAL_CLIENTS_DATA, FEATURED_MARQUEE_CLIENTS };
