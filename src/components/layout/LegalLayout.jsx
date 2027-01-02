import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import '../../styles/legal.css';

const SITE_URL = 'https://atplgroup.com';

function usePageMeta({ title, description, path }) {
  useEffect(() => {
    if (!title) return;
    document.title = title;

    const ensure = (selector, create) =>
      document.head.querySelector(selector) ||
      document.head.appendChild(create());

    if (description) {
      ensure('meta[name="description"]', () => {
        const m = document.createElement('meta');
        m.name = 'description';
        return m;
      }).setAttribute('content', description);
    }

    if (path) {
      ensure('link[rel="canonical"]', () => {
        const l = document.createElement('link');
        l.rel = 'canonical';
        return l;
      }).setAttribute('href', SITE_URL + path);
    }
  }, [title, description, path]);
}

export function LegalContact({ subject = 'Legal enquiry' }) {
  return (
    <address className="legal-contact">
      <strong>Archery Technocrats Private Limited</strong>
      <span>
        Flat AF-3, A-Block, Sripathy Towers, Plot No 1-4, Syndicate Bank Colony,
        Pallavaram-Thoraipakkam Radial Road, Kovilambakkam, Chennai – 600117,
        Tamil Nadu, India
      </span>
      <span>
        Email:{' '}
        <a href={`mailto:info@atplgroup.com?subject=${encodeURIComponent(subject)}`}>
          info@atplgroup.com
        </a>
      </span>
      <span>
        Sales: <a href="tel:+917305635993">+91 73056 35993</a> · Software:{' '}
        <a href="tel:+917904748478">+91 79047 48478</a>
      </span>
    </address>
  );
}

export default function LegalLayout({
  title,
  metaTitle,
  description,
  path,
  intro,
  updated,
  sections = [],
  related
}) {
  usePageMeta({ title: metaTitle, description, path });

  const { setCurrentView } = useApp();
  const [active, setActive] = useState(sections[0]?.id || '');

  useEffect(() => {
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  const navigate = (e, to) => {
    e.preventDefault();
    const view = to.replace(/^\//, '') || 'home';
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="legal">
      <header className="legal-hero">
        <div className="legal-wrap">
          <h1>{title}</h1>
          {intro && <p className="legal-lead">{intro}</p>}
        </div>
      </header>

      <div className="legal-wrap legal-grid">
        <nav className="legal-toc" aria-label="On this page">
          <p className="legal-toc-title">On this page</p>
          <ol>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? 'true' : undefined}
                  onClick={() => setActive(s.id)}
                >
                  {/^\d+\.\s/.test(s.title) ? s.title : `${i + 1}. ${s.title}`}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="legal-body">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`}>
                {/^\d+\.\s/.test(s.title) ? s.title : `${i + 1}. ${s.title}`}
              </h2>
              {s.body}
            </section>
          ))}

          {related && (
            <p className="legal-related">
              Also read:{' '}
              <a href={related.to} onClick={(e) => navigate(e, related.to)}>
                {related.label}
              </a>
            </p>
          )}
        </article>
      </div>
    </div>
  );
}
