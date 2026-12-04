import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { preloadRoute } from '../../utils/routePreload';
import { ATPL_STATS } from '../../config/stats';

/**
 * TECHNICAL MEDIA FALLBACK
 * High-precision vector circuit & radar pulse animation.
 * Displayed when an item lacks a raster photo so the preview never looks empty.
 */
const TechnicalMediaFallback = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      background: 'radial-gradient(circle at 50% 50%, #eff6ff 0%, #e2ecf8 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}
  >
    <svg width="84" height="84" viewBox="0 0 100 100" fill="none" style={{ opacity: 0.9 }}>
      {/* Concentric Calibration Circles */}
      <circle cx="50" cy="50" r="42" stroke="#bfdbfe" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="50" cy="50" r="30" stroke="#0071ba" strokeWidth="1.4" opacity="0.75">
        <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="9s" repeatCount="indefinite" />
      </circle>
      <circle cx="50" cy="50" r="16" stroke="#93c5fd" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="4" fill="#0071ba">
        <animate attributeName="opacity" values="0.45;1;0.45" dur="2s" repeatCount="indefinite" />
      </circle>
      {/* Crosshair Graticules */}
      <line x1="8" y1="50" x2="92" y2="50" stroke="#bfdbfe" strokeWidth="1" opacity="0.7" />
      <line x1="50" y1="8" x2="50" y2="92" stroke="#bfdbfe" strokeWidth="1" opacity="0.7" />
    </svg>
    <div
      style={{
        position: 'absolute',
        bottom: '8px',
        right: '12px',
        fontSize: '9.5px',
        fontFamily: 'monospace',
        fontWeight: 700,
        color: '#0071ba',
        letterSpacing: '0.08em',
        opacity: 0.85
      }}
    >
      ATPL ENGINEERING
    </div>
  </div>
);

/**
 * MASTER DATA-DRIVEN CONFIGURATION
 * All authentic navigation menus, groups, items, descriptions, images and CTAs.
 */
export const MEGA_MENU_CONFIG = {
  hardware: {
    id: 'hardware',
    label: 'Hardware',
    groups: [
      {
        title: 'AIDC, RFID & SCANNING',
        items: [
          {
            id: 'rfid-portals',
            name: 'Fixed UHF RFID Portals',
            desc: 'High-throughput dock gate auto scanners',
            link: 'hardware',
            anchor: 'rfid-portals',
            img: '/assets/images/hw_rfid_portal.jpg',
            longDesc: 'Automated dock-door portals reading >1,400 tags/sec with multi-lane beamforming and zero cross-talk filtering.'
          },
          {
            id: 'dpm-scanners',
            name: 'Industrial 2D & DPM Scanners',
            desc: 'Fixed mount & rugged handheld imagers',
            link: 'hardware',
            anchor: 'barcode-scanners',
            img: '/assets/images/hw_handheld_scanner.jpg',
            longDesc: 'Ultra-rugged 2D DPM imagers certified for dot-peen, laser etched and direct part marks on automotive metal.'
          },
          {
            id: 'mobile-computers',
            name: 'Rugged Mobile Computers',
            desc: 'Android warehouse PDAs & vehicle mounts',
            link: 'hardware',
            anchor: 'mobility-tablets',
            img: '/assets/images/hw_rugged_handheld.jpg',
            longDesc: 'Drop-tested Android enterprise handhelds with long-range scan engines up to 21 meters and hot-swap batteries.'
          }
        ]
      },
      {
        title: 'PRINTERS & CODING',
        items: [
          {
            id: 'industrial-printers',
            name: 'Industrial Barcode Printers',
            desc: '600 DPI & RFID print-and-apply engines',
            link: 'hardware',
            anchor: 'barcode-printers',
            img: '/assets/images/hw_desktop_printer.jpg',
            longDesc: 'Heavy-duty 24/7 thermal transfer label printers with inline ODV-2D barcode verifiers and RFID encoder modules.'
          },
          {
            id: 'laser-marking',
            name: 'Laser & DPM Marking',
            desc: 'Permanent laser etching for automotive & metals',
            link: 'hardware',
            anchor: 'direct-marking',
            img: '/assets/images/hw_laser_marking.jpg',
            longDesc: 'Fiber and CO2 industrial lasers for permanent serial number engraving, micro-QR codes, and tamperproof marking.'
          },
          {
            id: 'mobile-printers',
            name: 'Mobile & Wearable Printers',
            desc: 'Frontline belt-clip & forklift printers',
            link: 'hardware',
            anchor: 'mobile-printers',
            img: '/assets/images/hw_mobile_printer.jpg',
            longDesc: 'Rugged mobile receipt and barcode label printers with drop resistance and IP54 dust and moisture sealing.'
          }
        ]
      },
      {
        title: 'AUTOMATION & VISION',
        items: [
          {
            id: 'sorting-gates',
            name: 'Automation & Sorting Gates',
            desc: 'Pneumatic diverters & conveyor systems',
            link: 'hardware',
            anchor: 'plc-automation',
            img: '/assets/images/hw_fixed_conveyor.jpg',
            longDesc: 'High-speed PLC conveyor diverters, motorized rollers, and multi-lane package sorting automation.'
          },
          {
            id: 'vision-sensors',
            name: 'Machine Vision Sensors',
            desc: 'Telecentric lenses & high-speed cameras',
            link: 'hardware',
            anchor: 'computer-vision',
            img: '/assets/images/hw_vision_camera.jpg',
            longDesc: 'Industrial smart cameras with onboard AI for microscopic defect detection, OCR date-code verification, and color sorting.'
          },
          {
            id: 'touch-terminals',
            name: 'Industrial Touch Panel PCs',
            desc: 'IP65 sealed HMI terminals & kiosk systems',
            link: 'hardware',
            anchor: 'industrial-touch',
            img: '/assets/images/hw_logistics_forklift.jpg',
            longDesc: 'Fanless stainless-steel industrial panel PCs and rugged touch HMIs engineered for washdown manufacturing floors.'
          }
        ]
      }
    ],
    cta: {
      text: 'Launch 360° Hardware 3D Showcase',
      sub: 'Compare real turntable videos, laser specs and optics in 3D',
      link: 'hardware',
      anchor: 'hardware-3d-deck'
    }
  },

  software: {
    id: 'software',
    label: 'Software',
    groups: [
      {
        title: 'FLAGSHIP SUITES',
        items: [
          {
            id: 'mdm',
            name: 'PerfectEdge MDM',
            desc: 'Smart device management & kiosk lockdown',
            link: 'software',
            anchor: 'mdm',
            img: '/assets/images/software_mdm.jpg',
            longDesc: 'Centralized mobile device management with over-the-air firmware updates, geo-fencing, and single-app kiosk lockdown.'
          },
          {
            id: 'labeler',
            name: 'Perfect Labeler',
            desc: 'AI prompt cloud label design & multi-branch',
            link: 'software',
            anchor: 'labeler',
            img: '/assets/images/software_labeler.jpg',
            longDesc: 'Enterprise cloud label management with AI prompt design, automated GS1 compliance, and central printer dispatch.'
          },
          {
            id: 'flow360',
            name: 'Perfect Flow 360',
            desc: 'CRM, instant quotes, attendance & live delivery',
            link: 'software',
            anchor: 'flow360',
            img: '/assets/images/software_flow360.jpg',
            longDesc: 'Unified field service, instant quotation generation, GPS route tracking, and automated proof-of-delivery workflow.'
          }
        ]
      },
      {
        title: 'SUPPLY CHAIN & PRODUCTION',
        items: [
          {
            id: 'wms',
            name: 'Perfect Store™ (WMS)',
            desc: 'Warehouse management & 3D bin slotting',
            link: 'software',
            anchor: 'wms',
            img: '/assets/images/software_warehouse.jpg',
            longDesc: 'High-density warehouse management with 3D heatmaps, FIFO/LIFO rules, pick-to-light, and bi-directional SAP/Oracle sync.'
          },
          {
            id: 'trace',
            name: 'Perfect Trace™',
            desc: 'GS1 item-to-pallet aggregation & serialization',
            link: 'software',
            anchor: 'trace',
            img: '/assets/images/software_trace.jpg',
            longDesc: '4-tier parent-child serialization compliant with DGFT and US-FDA DSCSA standards for automotive and pharma traceability.'
          },
          {
            id: 'pms',
            name: 'Perfect PMS™ (Production)',
            desc: 'Shopfloor OEE, WIP & line balancing',
            link: 'software',
            anchor: 'pms',
            img: '/assets/images/software_pms.jpg',
            longDesc: 'Real-time production monitoring with automated line cycle calculation, downtime root cause logging, and WIP ledger.'
          }
        ]
      },
      {
        title: 'AI QUALITY & COMPLIANCE',
        items: [
          {
            id: 'vision',
            name: 'Perfect AI Vision™',
            desc: 'Deep learning Pass/Fail defect QC inspection',
            link: 'software',
            anchor: 'vision',
            img: '/assets/images/atpl_ai_vision_inspection.webp',
            longDesc: 'Edge-accelerated deep learning algorithms for sub-pixel surface flaw classification, missing part checks, and label inspection.'
          },
          {
            id: 'audit',
            name: 'Perfect Audit™',
            desc: 'Digital CAPA & paperless compliance records',
            link: 'software',
            anchor: 'audit',
            img: '/assets/images/software_audit.jpg',
            longDesc: 'Paperless quality auditing with photo capture, automated corrective action triggers, and 21 CFR Part 11 audit trails.'
          },
          {
            id: 'cmms',
            name: 'Perfect Maintenance™ (CMMS)',
            desc: 'Preventive maintenance, spares & work orders',
            link: 'software',
            anchor: 'cmms',
            img: '/assets/images/atpl_tech_campus_bg.jpg',
            longDesc: 'Automated predictive maintenance scheduling, MTBF/MTTR tracking, spare parts inventory, and technician dispatch.'
          }
        ]
      }
    ],
    cta: {
      text: 'Request Live Enterprise Software Demo',
      sub: 'Book a tailored walkthrough with an ATPL systems architect',
      action: 'demo-modal',
      solution: 'Enterprise Software Suite Walkthrough'
    }
  },

  customers: {
    id: 'customers',
    label: 'Customers',
    groups: [
      {
        title: 'AUTOMOTIVE & ENGINEERING',
        items: [
          {
            id: 'automotive-ev',
            name: 'Automotive & EV Leaders',
            desc: 'Ola Electric, Bosch, Ashok Leyland & BorgWarner',
            link: 'customers',
            anchor: 'client-roster',
            img: '/assets/images/story_automotive.jpg',
            longDesc: 'Battery pack serialization, chassis RFID tracking, and end-of-line verification across India’s leading EV and auto plants.'
          },
          {
            id: 'heavy-engg',
            name: 'Heavy Engineering & Metals',
            desc: 'JSW Steel, ArcelorMittal, L&T & Jindal Aluminium',
            link: 'customers',
            anchor: 'client-roster',
            img: '/assets/images/hw_logistics_forklift.jpg',
            longDesc: 'Rugged yard inventory tracking, high-temperature slab barcode tags, and automated crane dispatch integrations.'
          },
          {
            id: 'electronics-oem',
            name: 'Electronics & Hardware OEMs',
            desc: 'Dell, Dixon Technologies, Pegatron & BEL',
            link: 'customers',
            anchor: 'client-roster',
            img: '/assets/images/hw_electronics_qc.jpg',
            longDesc: 'Sub-millimeter PCB component tracking, cleanroom scanning terminals, and automated box-to-pallet packaging lines.'
          }
        ]
      },
      {
        title: 'PHARMA & CONSUMER',
        items: [
          {
            id: 'pharma-health',
            name: 'Pharma & Life Sciences',
            desc: 'Caplin Point, Micro Labs & Apollo Tyres',
            link: 'customers',
            anchor: 'client-roster',
            img: '/assets/images/software_trace.jpg',
            longDesc: 'DGFT and US-FDA DSCSA compliant serialization with parent-child case packing and secure cryptographic 2D barcodes.'
          },
          {
            id: 'fmcg-food',
            name: 'FMCG & Cold Chain',
            desc: 'Hindustan Unilever, Hatsun Agro & Bundl Swiggy',
            link: 'customers',
            anchor: 'client-roster',
            img: '/assets/images/story_logistics.jpg',
            longDesc: 'High-speed warehouse FIFO routing, perishables date-code verification, and temperature-controlled pallet tracking.'
          },
          {
            id: 'aviation-logistics',
            name: 'Aviation & Logistics Hubs',
            desc: 'GMR Airports, Blue Dart & ProConnect',
            link: 'customers',
            anchor: 'client-roster',
            img: '/assets/images/atpl_isometric_factory.webp',
            longDesc: 'Dock-door RFID gates scanning >1,400 tags/sec with automated cross-docking and SAP delivery confirmation.'
          }
        ]
      },
      {
        title: 'VERIFIED EVIDENCE',
        items: [
          {
            id: 'directory-200',
            name: `${ATPL_STATS.plants.display} Client Directory`, // CONTENT_TODO: Confirm 200+ vs 250+
            desc: 'Search deployments across Tier-1 manufacturers',
            link: 'customers',
            anchor: 'client-roster',
            img: '/assets/images/atpl_team_full_group.webp',
            longDesc: `Explore our searchable database of ${ATPL_STATS.plants.display} enterprise customers with verified plant locations and case studies.`
          },
          {
            id: 'case-studies',
            name: 'Engineering Insights & Blueprints',
            desc: 'Read technical teardowns & ROI benchmarks',
            link: 'insights',
            img: '/assets/images/atpl_tech_campus_bg.jpg',
            longDesc: 'In-depth engineering write-ups covering edge vision algorithms, sub-8ms RFID read rates, and WMS integrations.'
          },
          {
            id: 'video-proofs',
            name: 'Factory Video Case Studies',
            desc: 'Watch operational equipment in action',
            link: 'customers',
            anchor: 'client-roster',
            img: '/assets/images/atpl_factory_3d_interior.webp',
            longDesc: 'Watch real shopfloor footage of automated packaging, high-speed sorting tunnels, and live robotic workcells.'
          }
        ]
      }
    ],
    cta: {
      text: 'Download Enterprise Case Studies Portfolio',
      sub: `Verified production results and ROI metrics across ${ATPL_STATS.plants.display} industry leaders`,
      action: 'demo-modal',
      solution: 'Enterprise Customer Case Studies Portfolio'
    }
  },

  partners: {
    id: 'partners',
    label: 'Partners',
    groups: [
      {
        title: 'AIDC & BARCODE OEMS',
        items: [
          {
            id: 'honeywell-partner',
            name: 'Honeywell Scanning',
            desc: 'Gold Tier partner & regional distributor',
            link: 'partners',
            anchor: 'aidc',
            img: '/logos/honeywell.png',
            longDesc: 'Direct factory partnership for Honeywell Granit rugged scanners, Xenon imagers, and vehicle-mount terminals.'
          },
          {
            id: 'zebra-partner',
            name: 'Zebra Technologies',
            desc: 'Certified solution partner for RFID & mobile',
            link: 'partners',
            anchor: 'aidc',
            img: '/logos/zebra.svg',
            longDesc: 'Authorized partner for Zebra fixed RFID readers, antennas, mobile computers, and certified barcode media.'
          },
          {
            id: 'tsc-partner',
            name: 'TSC Printronix Auto ID',
            desc: 'Rising star industrial printing partner',
            link: 'partners',
            anchor: 'aidc',
            img: '/logos/tscprintronix.png',
            longDesc: 'Enterprise alliance for mission-critical thermal barcode printers and inline ODV-2D barcode verification engines.'
          }
        ]
      },
      {
        title: 'VISION & TRACEABILITY',
        items: [
          {
            id: 'datalogic-newland',
            name: 'Datalogic & Newland',
            desc: 'Fixed industrial cameras & 2D scan engines',
            link: 'partners',
            anchor: 'aidc',
            img: '/logos/datalogic.svg',
            longDesc: 'High-speed conveyor scanners, liquid-lens optical imagers, and embedded OEM barcode reading sub-assemblies.'
          },
          {
            id: 'telesis-forbes',
            name: 'Telesis & Forbes Macsa',
            desc: 'Direct part marking & laser coding alliances',
            link: 'partners',
            anchor: 'automation',
            img: '/logos/telesis.png',
            longDesc: 'Heavy-duty fiber laser markers, dot-peen pin indenters, and continuous inkjet packaging coders.'
          },
          {
            id: 'nilfisk-advantech',
            name: 'Nilfisk & Advantech',
            desc: 'Autonomous cleaning & industrial IoT edge',
            link: 'partners',
            anchor: 'automation',
            img: '/logos/nilfisk.png',
            longDesc: 'Autonomous plant vacuum scrubbers and fanless industrial edge computing computers for harsh environments.'
          }
        ]
      },
      {
        title: 'STANDARDS & ENTERPRISE CLOUD',
        items: [
          {
            id: 'gs1-partner',
            name: 'GS1 India Global',
            desc: 'Authorized barcode standards & serialization alliance',
            link: 'partners',
            anchor: 'cert',
            img: '/logos/gs1.svg',
            longDesc: 'Certified standards provider for GS1-128, DataMatrix, EPCIS repository architecture, and GTIN barcode compliance.'
          },
          {
            id: 'soti-partner',
            name: 'SOTI MobiControl',
            desc: 'Enterprise MDM partner & remote support',
            link: 'partners',
            anchor: 'mdm',
            img: '/logos/soti.png',
            longDesc: 'Authorized partner for centralized frontline mobile device management, asset tagging, and remote diagnostics.'
          },
          {
            id: 'erp-cloud',
            name: 'SAP & Oracle ERP Connectors',
            desc: 'Certified RFC/BAPI & REST bi-directional sync',
            link: 'partners',
            anchor: 'mdm',
            img: '/assets/images/software_blueprint.svg',
            longDesc: 'Certified zero-data-loss connectors syncing physical shopfloor scans with SAP S/4HANA and Oracle Cloud in real time.'
          }
        ]
      }
    ],
    cta: {
      text: 'Consult an OEM Integration Engineer',
      sub: 'Verify equipment compatibility, factory warranties and guaranteed SLAs',
      action: 'demo-modal',
      solution: 'OEM Hardware & Standards Integration Consultation'
    }
  },

  'why-atpl': {
    id: 'why-atpl',
    label: 'Why ATPL',
    groups: [
      {
        title: 'CORE ADVANTAGES',
        items: [
          {
            id: 'tech-easy',
            name: 'Advanced Tech Made Easy',
            desc: 'Complexity hidden, performance amplified',
            link: 'why-atpl',
            img: '/assets/images/atpl_isometric_factory.webp',
            longDesc: 'Turnkey automation systems that conceal technical complexity while delivering maximum shopfloor productivity.'
          },
          {
            id: 'perf-uncompromised',
            name: 'Performance Without Compromise',
            desc: 'Sub-8ms decode & zero line bottlenecks',
            link: 'why-atpl',
            img: '/assets/images/hw_handheld_scanner.jpg',
            longDesc: 'High-speed industrial scanning, sorting, and serialization calibrated to run 24/7 at full factory line speeds.'
          },
          {
            id: 'turnkey-ecosystem',
            name: 'Single Engineering Authority',
            desc: 'Turnkey hardware + software with zero finger-pointing',
            link: 'why-atpl',
            img: '/assets/images/atpl_team_full_group.webp',
            longDesc: 'One accountable partner for mechanical gates, AIDC scanners, custom WMS, and bi-directional ERP integration.'
          }
        ]
      },
      {
        title: 'ENTERPRISE CAPABILITIES',
        items: [
          {
            id: 'erp-interop',
            name: 'Native ERP Interoperability',
            desc: 'Certified SAP S/4HANA & Oracle Cloud connectors',
            link: 'why-atpl',
            img: '/assets/images/software_blueprint.svg',
            longDesc: 'Pre-built, certified connectors ensuring seamless two-way inventory and work-order sync with zero data loss.'
          },
          {
            id: 'sla-guarantee',
            name: 'Guaranteed 4-Hour On-Site SLA',
            desc: 'Dedicated rapid-response teams across industrial hubs',
            link: 'why-atpl',
            img: '/assets/images/story_automotive.jpg',
            longDesc: 'Field engineering squads strategically stationed near major manufacturing corridors in Tamil Nadu and India.'
          },
          {
            id: 'compliance-audit',
            name: 'Tested & Regulatory Compliant',
            desc: 'AIS-156, FDA 21 CFR Part 11 & GS1 certified',
            link: 'why-atpl',
            img: '/assets/images/software_trace.jpg',
            longDesc: 'Complete adherence to automotive EV battery safety, pharmaceutical serialization, and global GS1 standards.'
          }
        ]
      },
      {
        title: 'BENCHMARKS & PROOF',
        items: [
          {
            id: 'how-compares',
            name: 'How ATPL Compares',
            desc: 'Side-by-side benchmark vs traditional integrators',
            link: 'why-atpl',
            img: '/assets/images/atpl_factory_3d_interior.webp',
            longDesc: 'Discover why leading OEMs switch to Archery Technocrats for lower TCO, faster rollouts, and proprietary software.'
          },
          {
            id: 'track-record',
            name: `${ATPL_STATS.years.display} Years Proven Track Record`,
            desc: 'ISO 9001:2015 certified engineering heritage',
            link: 'why-atpl',
            img: '/assets/images/atpl_tech_campus_bg.jpg',
            longDesc: 'Decades of deep domain experience delivering fail-safe automation for Fortune 500 manufacturing plants.'
          },
          {
            id: 'roi-metrics',
            name: 'Operational ROI & Metrics',
            // CONTENT_TODO: Unverified claims "18% OEE uplift" and "99.98% inventory accuracy"
            desc: `Average ${ATPL_STATS.uptime.oeeUpliftDisplay} OEE uplift & ${ATPL_STATS.uptime.display} inventory accuracy`,
            link: 'why-atpl',
            img: '/assets/images/hw_logistics_forklift.jpg',
            longDesc: `Tangible productivity gains, reduced scrap rates, and rapid payback periods proven across ${ATPL_STATS.plants.display} enterprise clients.`
          }
        ]
      }
    ],
    cta: {
      text: 'Explore the Executive Difference',
      sub: 'Detailed comparison matrix and full engineering capabilities report',
      action: 'navigate',
      target: 'why-atpl'
    }
  }
};

/**
 * COMPACT APPLE-STYLE FLOATING NAVIGATION MENU
 * Clean centered frosted-glass popover card with 3 scannable link columns.
 */
export const MegaMenu = ({
  menuKey,
  isOpen,
  onClose,
  onNavigate,
  onOpenDemo,
  onMouseEnter,
  onMouseLeave
}) => {
  const menuData = MEGA_MENU_CONFIG[menuKey];

  if (!isOpen || !menuData) return null;

  const handleRowClick = (item) => {
    if (item.action === 'demo-modal') {
      if (onOpenDemo) onOpenDemo({ solution: item.solution || item.name });
    } else if (onNavigate) {
      onNavigate(item.link, item.anchor);
    }
    if (onClose) onClose();
  };

  const handleViewAll = () => {
    if (onNavigate) {
      onNavigate(menuData.id);
    }
    if (onClose) onClose();
  };

  return (
    <div
      className="mega-menu-backdrop-wrap"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        padding: '8px 16px 0 16px',
        pointerEvents: 'none',
        zIndex: 999
      }}
    >
      <div
        className="mega-menu-panel"
        style={{
          pointerEvents: 'auto',
          width: '100%',
          maxWidth: '780px',
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'saturate(180%) blur(24px)',
          WebkitBackdropFilter: 'saturate(180%) blur(24px)',
          border: '1px solid rgba(203, 213, 225, 0.85)',
          borderRadius: '18px',
          boxShadow: '0 22px 48px -12px rgba(15, 23, 42, 0.16), 0 4px 14px -4px rgba(0, 113, 186, 0.08)',
          padding: '18px 22px 20px 22px',
          animation: 'megaPanelReveal 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          boxSizing: 'border-box'
        }}
      >
        <style>{`
          @keyframes megaPanelReveal {
            from {
              opacity: 0;
              transform: translateY(-6px) scale(0.985);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          .mega-grid-compact {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
          }

          .mega-row-btn {
            width: 100%;
            text-align: left;
            background-color: transparent;
            border: 1px solid transparent;
            padding: 8px 10px;
            cursor: pointer;
            transition: background-color 0.15s ease, border-color 0.15s ease;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            box-sizing: border-box;
            border-radius: 10px;
          }

          .mega-row-btn:hover,
          .mega-row-btn:focus-visible {
            background-color: #f1f5f9;
            border-color: #e2e8f0;
            outline: none;
          }

          .mega-row-btn:hover .mega-row-name,
          .mega-row-btn:focus-visible .mega-row-name {
            color: #0071ba;
          }

          .mega-row-name {
            font-size: 13px;
            font-weight: 700;
            color: #0f172a;
            line-height: 1.3;
            margin: 0;
            transition: color 0.14s ease;
          }

          .mega-row-desc {
            font-size: 11px;
            color: #64748b;
            margin-top: 2px;
            line-height: 1.35;
          }

          @media (max-width: 760px) {
            .mega-grid-compact {
              grid-template-columns: 1fr;
              gap: 10px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .mega-menu-panel,
            .mega-row-btn {
              animation: none !important;
              transition: none !important;
            }
          }
        `}</style>

        {/* Compact Top Header Row inside Popover */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '12px',
            marginBottom: '14px',
            borderBottom: '1px solid #e2e8f0'
          }}
        >
          <span
            style={{
              fontSize: '13px',
              fontWeight: 800,
              color: '#0f172a',
              letterSpacing: '-0.01em'
            }}
          >
            {menuData.label}
          </span>

          <button
            type="button"
            onMouseEnter={() => preloadRoute(menuData.id)}
            onFocus={() => preloadRoute(menuData.id)}
            onClick={handleViewAll}
            style={{
              background: 'none',
              border: 'none',
              padding: '2px 4px',
              color: '#0071ba',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <span>Explore all {menuData.label}</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Clean 3-Column Link Grid */}
        <div className="mega-grid-compact">
          {menuData.groups.map((group, gIdx) => (
            <div key={gIdx} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <div style={{ marginBottom: '4px', paddingLeft: '10px', userSelect: 'none' }}>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#64748b'
                  }}
                >
                  {group.title}
                </span>
              </div>

              {group.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="mega-row-btn"
                  onMouseEnter={() => preloadRoute(item.link)}
                  onFocus={() => preloadRoute(item.link)}
                  onClick={() => handleRowClick(item)}
                  aria-label={`${item.name} - ${item.desc}`}
                >
                  <div className="mega-row-name">{item.name}</div>
                  <div className="mega-row-desc">{item.desc}</div>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;
