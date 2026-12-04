import React from 'react';
import { BookOpen } from 'lucide-react';

export const JARGON_GLOSSARY = {
  AIDC: {
    term: 'AIDC',
    full: 'Automatic Identification & Data Capture',
    plain: 'Barcode scanners, RFID portals, and vision cameras that log parts into software automatically without manual typing.'
  },
  DPM: {
    term: 'DPM',
    full: 'Direct Part Marking',
    plain: 'Permanent 2D codes laser-etched or dot-peened directly onto metal, EV cells, or circuit boards instead of paper stickers.'
  },
  MDM: {
    term: 'MDM',
    full: 'Mobile Device Management',
    plain: 'Central control software to lock shopfloor handhelds to approved work apps, push remote updates, and monitor battery health.'
  },
  CMMS: {
    term: 'CMMS',
    full: 'Computerized Maintenance Management System',
    plain: 'Digital maintenance logbook scheduling preventive equipment checks, breakdown work orders, and spare-parts inventory.'
  },
  OEE: {
    term: 'OEE',
    full: 'Overall Equipment Effectiveness',
    plain: 'The core plant productivity score combining machine uptime (Availability), line speed (Performance), and first-pass yield (Quality).'
  },
  'RAIN RFID': {
    term: 'RAIN RFID',
    full: 'UHF Passive Wireless Identification',
    plain: 'Long-range wireless tags and dock portals that count hundreds of moving cartons or pallets simultaneously without line-of-sight.'
  },
  MES: {
    term: 'MES',
    full: 'Manufacturing Execution System',
    plain: 'Shopfloor control software tracking live work orders, assembly station checks (pokayoke), and part genealogy between ERP and machines.'
  },
  SCADA: {
    term: 'SCADA',
    full: 'Supervisory Control & Data Acquisition',
    plain: 'Live control-room monitoring of PLCs, conveyor sensors, cycle speeds, and machine alarms on the factory floor.'
  }
};

/**
 * Displays concise plain-English explanations on first encounter for technical
 * industrial automation terms used on a given route.
 */
export const JargonExplainer = ({
  terms = [],
  title = 'Quick Plain-English Guide to Factory Terms Used Here',
  dark = false
}) => {
  const items = terms.map((t) => JARGON_GLOSSARY[t]).filter(Boolean);
  if (items.length === 0) return null;

  return (
    <aside
      aria-label="Plain-English terminology guide"
      style={{
        maxWidth: '1160px',
        margin: '1.5rem auto',
        padding: '1rem 1.25rem',
        borderRadius: '14px',
        backgroundColor: dark ? 'rgba(15, 23, 42, 0.72)' : '#f8fafc',
        border: dark ? '1px solid rgba(56, 189, 248, 0.28)' : '1px solid #cbd5e1',
        color: dark ? '#e2e8f0' : '#1e293b',
        textAlign: 'left'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.76rem',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: dark ? '#38bdf8' : '#005a96',
          marginBottom: '0.65rem'
        }}
      >
        <BookOpen size={14} />
        <span>{title}</span>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '0.6rem 1.25rem'
        }}
      >
        {items.map((item) => (
          <div key={item.term} style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
            <strong style={{ color: dark ? '#ffffff' : '#0f172a' }}>
              {item.term} ({item.full}):
            </strong>{' '}
            <span style={{ color: dark ? '#cbd5e1' : '#475569' }}>{item.plain}</span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default JargonExplainer;

