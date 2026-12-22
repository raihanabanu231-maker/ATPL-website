import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, FileText, PlayCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SOFTWARE_CATALOG, getSoftwareBySlug } from '../data/softwareCatalog';
import { SITE_BASE_URL } from '../config/siteConfig';

export const SoftwareDetailView = () => {
  const { currentSoftwareSlug, navigateToSoftware, setCurrentView, openDemoModal } = useApp();
  const software = getSoftwareBySlug(currentSoftwareSlug) || SOFTWARE_CATALOG[0];

  useEffect(() => {
    if (typeof document === 'undefined' || !software) return;
    document.title = software.metaTitle;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', software.metaDescription);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', `${SITE_BASE_URL}/software/${software.slug}`);
  }, [software]);

  const otherSuites = SOFTWARE_CATALOG.filter((item) => item.id !== software.id);

  return (
    <div style={{ backgroundColor: '#ffffff', color: '#0f172a', minHeight: '100vh' }}>
      {/* Hero Band */}
      <section
        style={{
          background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)',
          borderBottom: '1px solid #e2e8f0',
          padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1rem, 3vw, 2.5rem)'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: '1.25rem', fontSize: '0.85rem', color: '#64748b', display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); setCurrentView('home'); }}
              style={{ color: '#475569', textDecoration: 'none', fontWeight: 600 }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/software"
              onClick={(e) => { e.preventDefault(); setCurrentView('software'); }}
              style={{ color: '#475569', textDecoration: 'none', fontWeight: 600 }}
            >
              Software
            </a>
            <span aria-hidden="true">/</span>
            <span style={{ color: '#0071ba', fontWeight: 700 }}>{software.name}</span>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
              gap: '2.5rem',
              alignItems: 'center'
            }}
          >
            <div>
              {software.logo && (
                <div style={{ marginBottom: '0.85rem' }}>
                  <img
                    src={software.logo}
                    alt={`${software.name} logo`}
                    style={{
                      width: '220px',
                      height: '62px',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      borderRadius: '10px',
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      display: 'block'
                    }}
                  />
                </div>
              )}

              <span
                style={{
                  display: 'inline-block',
                  padding: '0.35rem 0.8rem',
                  borderRadius: '999px',
                  backgroundColor: '#e0f2fe',
                  color: '#0369a1',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  marginBottom: '0.9rem'
                }}
              >
                {software.category}
              </span>

              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 900,
                  lineHeight: 1.12,
                  color: '#0f172a',
                  margin: '0 0 0.85rem'
                }}
              >
                {software.name}
              </h1>

              <p
                style={{
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: '#1e293b',
                  margin: '0 0 1rem',
                  lineHeight: 1.45
                }}
              >
                {software.tagline}
              </p>

              <p
                style={{
                  fontSize: '0.98rem',
                  color: '#475569',
                  lineHeight: 1.7,
                  margin: '0 0 1.75rem'
                }}
              >
                {software.paragraphs?.[0]}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
                <a
                  href={`/contact?product=${encodeURIComponent(software.name)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    openDemoModal && openDemoModal({ product: software.name, category: 'Software' });
                  }}
                  style={{
                    backgroundColor: '#0071ba',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '0.8rem 1.45rem',
                    fontSize: '0.92rem',
                    fontWeight: 800,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem'
                  }}
                >
                  Request Demo &amp; Pricing
                  <ArrowRight size={16} />
                </a>

                {software.portalUrl && (
                  <a
                    href={software.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: '#0f172a',
                      color: '#ffffff',
                      borderRadius: '10px',
                      padding: '0.8rem 1.35rem',
                      fontSize: '0.92rem',
                      fontWeight: 800,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem'
                    }}
                  >
                    Open Portal
                    <ExternalLink size={15} />
                  </a>
                )}

                {software.brochureUrl && (
                  <a
                    href={software.brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: '#ffffff',
                      color: '#0f172a',
                      border: '1px solid #cbd5e1',
                      borderRadius: '10px',
                      padding: '0.78rem 1.25rem',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem'
                    }}
                  >
                    <FileText size={15} />
                    Brochure
                  </a>
                )}

                {software.videoUrl && (
                  <a
                    href={software.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: '#ffffff',
                      color: '#dc2626',
                      border: '1px solid #fecaca',
                      borderRadius: '10px',
                      padding: '0.78rem 1.25rem',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem'
                    }}
                  >
                    <PlayCircle size={15} />
                    Watch Video
                  </a>
                )}
              </div>
            </div>

            <div
              style={{
                borderRadius: '18px',
                overflow: 'hidden',
                border: '1px solid #cbd5e1',
                boxShadow: '0 20px 45px rgba(15, 23, 42, 0.1)',
                backgroundColor: '#0f172a'
              }}
            >
              <img
                src={software.image}
                alt={software.imageAlt}
                style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Architecture & Capabilities */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1rem, 3vw, 2.5rem)' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '2.5rem',
            alignItems: 'start'
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.65rem',
                fontWeight: 900,
                color: '#0f172a',
                margin: '0 0 1rem'
              }}
            >
              Platform Overview
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#334155', fontSize: '0.98rem', lineHeight: 1.75 }}>
              {software.paragraphs.map((p, idx) => (
                <p key={idx} style={{ margin: 0 }}>{p}</p>
              ))}
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '1.75rem'
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                fontWeight: 900,
                color: '#0f172a',
                margin: '0 0 1.15rem'
              }}
            >
              Key Capabilities &amp; Specifications
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {software.bulletPoints.map((pt, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.93rem', color: '#1e293b', lineHeight: 1.55 }}>
                  <CheckCircle2 size={18} color="#0071ba" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {software.gallery?.length > 0 && (
          <div style={{ marginTop: '3rem' }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 900,
                color: '#0f172a',
                margin: '0 0 1.25rem'
              }}
            >
              Platform Workflow Screens
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.25rem' }}>
              {software.gallery.map((item) => (
                <figure key={item.src} style={{ margin: 0, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', overflow: 'hidden' }}>
                  <img src={item.src} alt={item.alt} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block', borderBottom: '1px solid #e2e8f0' }} />
                  <figcaption style={{ padding: '0.75rem 1rem', fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>
                    {item.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Other Software Suites */}
      <section
        style={{
          backgroundColor: '#f8fafc',
          borderTop: '1px solid #e2e8f0',
          padding: 'clamp(2.5rem, 5vw, 3.5rem) clamp(1rem, 3vw, 2.5rem)'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
              Explore Other ATPL Software Suites
            </h2>
            <a
              href="/software"
              onClick={(e) => { e.preventDefault(); setCurrentView('software'); }}
              style={{ color: '#0071ba', fontWeight: 800, fontSize: '0.9rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <ArrowLeft size={15} />
              All 9 Software Suites
            </a>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
              gap: '1rem'
            }}
          >
            {otherSuites.map((other) => (
              <a
                key={other.id}
                href={`/software/${other.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSoftware(other.slug);
                }}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '1.1rem 1.2rem',
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem'
                }}
              >
                <span style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: other.color || '#0071ba' }}>
                  {other.category}
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 800, color: '#0f172a' }}>
                  {other.name}
                </span>
                <span style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.45 }}>
                  {other.tagline}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
