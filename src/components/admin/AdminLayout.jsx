import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useContent } from '../editor/ContentContext';
import {
  LayoutDashboard, Pencil, Code2, Cpu, FileText, Search, Inbox, Image as ImageIcon, Settings, LogOut, Menu, X, ExternalLink, Construction
} from 'lucide-react';
import { AdminSEOManager } from './AdminSEOManager';
import { AdminInsightsManager } from './AdminInsightsManager';
import { AdminHardwareManager } from './AdminHardwareManager';
import { AdminSoftwareManager } from './AdminSoftwareManager';
import { AdminMediaLibrary } from './AdminMediaLibrary';
import { AdminEnquiries } from './AdminEnquiries';
import { AdminSettings } from './AdminSettings';
import { AdminDashboard } from './AdminDashboard';
import { PageHeader, EmptyState, Card, T } from './ui/AdminUI';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'edit', label: 'Edit Website', icon: Pencil, action: true },
  { group: 'Products' },
  { id: 'software', label: 'Software', icon: Code2 },
  { id: 'hardware', label: 'Hardware', icon: Cpu },
  { group: 'Content' },
  { id: 'articles', label: 'Blog & Updates', icon: FileText },
  { id: 'seo', label: 'SEO & Keywords', icon: Search },
  { id: 'media', label: 'Media', icon: ImageIcon },
  { group: 'Business' },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
  { id: 'settings', label: 'Settings', icon: Settings }
];

const SOON_TEXT = {
  software: 'Add, edit, hide and delete software products with images, just like hardware.',
  media: 'One place for every image and video you have uploaded.',
  enquiries: 'See contact-form messages, leads and newsletter sign-ups, and download them as Excel.',
  settings: 'Change phone, email, address, logo, brand colours and your admin password.'
};

export const AdminLayout = () => {
  const { setCurrentView, authSession, logoutAdmin } = useApp();
  const { setEditMode } = useContent();
  const [section, setSection] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);

  const editWebsite = () => { setCurrentView('home'); setTimeout(() => setEditMode(true), 0); };
  const goTo = (id) => { setSection(id); setMenuOpen(false); };
  const current = NAV.find((n) => n.id === section);

  const renderSection = () => {
    switch (section) {
      case 'dashboard': return <AdminDashboard goTo={goTo} editWebsite={editWebsite} />;
      case 'software': return <AdminSoftwareManager />;
      case 'hardware': return <AdminHardwareManager />;
      case 'media': return <AdminMediaLibrary />;
      case 'enquiries': return <AdminEnquiries />;
      case 'settings': return <AdminSettings />;
      case 'articles': return <AdminInsightsManager />;
      case 'seo': return <AdminSEOManager />;
      default:
        return (
          <>
            <PageHeader title={current?.label} />
            <Card><EmptyState icon={Construction} title="Coming in the next step" text={SOON_TEXT[section]} /></Card>
          </>
        );
    }
  };

  return (
    <div className="adm-shell" style={{ minHeight: '100vh', background: T.bg, color: T.text, display: 'flex' }}>
      <style>{`
        .adm-side { width: 250px; flex-shrink: 0; background: ${T.panel2}; border-right: 1px solid ${T.line}; display: flex; flex-direction: column; position: sticky; top: 0; height: 100vh; }
        .adm-top { display: none; }
        .adm-navbtn { display: flex; align-items: center; gap: 0.7rem; width: 100%; border: 0; background: transparent; color: ${T.muted}; padding: 0.7rem 0.9rem; border-radius: 10px; font: inherit; font-weight: 600; font-size: 0.95rem; cursor: pointer; text-align: left; min-height: 44px; }
        .adm-navbtn:hover { background: rgba(148,163,184,0.1); color: ${T.text}; }
        .adm-navbtn.on { background: ${T.blue}; color: #fff; }
        @media (max-width: 900px) {
          .adm-side { position: fixed; z-index: 2000; left: 0; top: 0; transform: translateX(-100%); transition: transform .2s; }
          .adm-side.open { transform: none; }
          .adm-top { display: flex; }
          .adm-main { padding: 1rem !important; }
        }
      `}</style>

      <aside className={`adm-side ${menuOpen ? 'open' : ''}`}>
        <div style={{ padding: '1.25rem 1.1rem 0.75rem' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem' }}>ATPL Admin</div>
          <div style={{ color: T.muted, fontSize: '0.78rem', marginTop: 2 }}>{authSession?.email || 'Administrator'}</div>
        </div>
        <nav style={{ flex: 1, overflowY: 'auto', padding: '0.5rem 0.7rem' }} aria-label="Admin menu">
          {NAV.map((n, i) => n.group ? (
            <div key={i} style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '1rem 0.9rem 0.35rem' }}>{n.group}</div>
          ) : (
            <button key={n.id} className={`adm-navbtn ${section === n.id ? 'on' : ''}`} onClick={() => (n.action ? editWebsite() : goTo(n.id))}>
              <n.icon size={18} /><span style={{ flex: 1 }}>{n.label}</span>
              {n.soon && <span style={{ fontSize: '0.62rem', fontWeight: 800, color: T.amber }}>SOON</span>}
            </button>
          ))}
        </nav>
        <div style={{ padding: '0.7rem', borderTop: `1px solid ${T.line}` }}>
          <button className="adm-navbtn" onClick={() => setCurrentView('home')}><ExternalLink size={18} />View website</button>
          <button className="adm-navbtn" onClick={logoutAdmin}><LogOut size={18} />Log out</button>
        </div>
      </aside>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="adm-top" style={{ alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderBottom: `1px solid ${T.line}`, background: T.panel2, position: 'sticky', top: 0, zIndex: 1500 }}>
          <button onClick={() => setMenuOpen((v) => !v)} aria-label="Menu" style={{ background: 'none', border: 0, color: T.text, cursor: 'pointer' }}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
          <strong>ATPL Admin</strong>
        </div>
        <main className="adm-main" style={{ padding: '2rem 2.25rem', maxWidth: 1400, margin: '0 auto', boxSizing: 'border-box' }}>
          {renderSection()}
        </main>
      </div>
    </div>
  );
};
