import React, { useEffect, useState } from 'react';
import { Pencil, Cpu, Code2, FileText, Inbox, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { fetchAdminHardware } from '../../services/hardwareService';
import { Card, PageHeader, T } from './ui/AdminUI';

const Tile = ({ icon: Icon, title, text, onClick, color, soon }) => (
  <button
    onClick={onClick}
    style={{
      textAlign: 'left', background: T.panel, border: `1px solid ${T.line}`, borderRadius: 14, padding: '1.25rem', cursor: 'pointer',
      color: T.text, fontFamily: 'inherit', display: 'flex', flexDirection: 'column', gap: '0.6rem', transition: 'border-color .15s, transform .15s'
    }}
    onMouseEnter={(e) => { e.currentTarget.style.borderColor = color; e.currentTarget.style.transform = 'translateY(-2px)'; }}
    onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.line; e.currentTarget.style.transform = 'none'; }}
  >
    <span style={{ width: 44, height: 44, borderRadius: 12, display: 'grid', placeItems: 'center', background: `${color}22`, color }}><Icon size={22} /></span>
    <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>{title}{soon && <em style={{ marginLeft: 8, fontSize: '0.7rem', color: T.amber, fontStyle: 'normal' }}>SOON</em>}</span>
    <span style={{ color: T.muted, fontSize: '0.88rem', lineHeight: 1.45 }}>{text}</span>
  </button>
);

export const AdminDashboard = ({ goTo, editWebsite }) => {
  const { authSession } = useApp();
  const [hwCount, setHwCount] = useState(null);
  const [enq, setEnq] = useState(null);

  useEffect(() => {
    let live = true;
    fetchAdminHardware(authSession?.token).then((r) => {
      if (live) setHwCount(Array.isArray(r?.products) ? r.products.length : Array.isArray(r) ? r.length : 0);
    }).catch(() => live && setHwCount(null));
    fetch('/api/admin/enquiries/summary', { headers: { Authorization: `Bearer ${authSession?.token}` } })
      .then((r) => (r.ok ? r.json() : null)).then((d) => { if (live && d?.success) setEnq(d); }).catch(() => {});
    return () => { live = false; };
  }, [authSession?.token]);

  return (
    <>
      <PageHeader title="Welcome back" subtitle="What would you like to do today?" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
        <Tile icon={Pencil} color="#38bdf8" title="Edit my website" text="Open the site and click any text or image to change it." onClick={editWebsite} />
        <Tile icon={Code2} color="#a78bfa" title="Add a software product" text="Add or change Perfect Store, Trace and other software." onClick={() => goTo('software')} />
        <Tile icon={Cpu} color="#34d399" title="Add a hardware product" text="Scanners, printers, RFID portals and more." onClick={() => goTo('hardware')} />
        <Tile icon={FileText} color="#fbbf24" title="Write an article" text="Publish news and insights." onClick={() => goTo('articles')} />
        <Tile icon={Inbox} color="#fb7185" title="View enquiries" text="See messages from the contact form." onClick={() => goTo('enquiries')} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
        <Card>
          <div style={{ color: T.muted, fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>New leads to follow up</div>
          <div style={{ color: T.text, fontSize: '2.2rem', fontWeight: 800, marginTop: '0.4rem' }}>{enq ? enq.leads.new : '–'}</div>
          {enq && <div style={{ color: T.muted, fontSize: '0.82rem' }}>{enq.inquiries} messages · {enq.newsletter} newsletter sign-ups</div>}
        </Card>
        <Card>
          <div style={{ color: T.muted, fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Hardware products you added</div>
          <div style={{ color: T.text, fontSize: '2.2rem', fontWeight: 800, marginTop: '0.4rem' }}>{hwCount ?? '–'}</div>
        </Card>
        <Card>
          <div style={{ color: T.muted, fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your live website</div>
          <a href="/" target="_blank" rel="noreferrer" style={{ color: T.cyan, display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: '0.7rem', fontWeight: 700, textDecoration: 'none' }}>
            Open in a new tab <ExternalLink size={15} />
          </a>
        </Card>
      </div>
    </>
  );
};
