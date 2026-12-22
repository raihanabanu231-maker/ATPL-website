import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogPosts';
import { ArrowLeft, ArrowRight, Calendar, Clock, ChevronRight, PhoneCall } from 'lucide-react';

const SITE_URL = 'https://atplgroup.com';

const formatBlogDate = (iso) => {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return '';
  }
};

function setPageSeo({ title, description, path }) {
  if (typeof document === 'undefined') return;
  document.title = title;

  const ensure = (selector, create) =>
    document.head.querySelector(selector) || document.head.appendChild(create());

  ensure('meta[name="description"]', () => {
    const m = document.createElement('meta');
    m.name = 'description';
    return m;
  }).setAttribute('content', description);

  ensure('link[rel="canonical"]', () => {
    const l = document.createElement('link');
    l.rel = 'canonical';
    return l;
  }).setAttribute('href', `${SITE_URL}${path}`);
}

export const BlogView = () => {
  const { currentView, currentInsightSlug, setCurrentView, navigateToBlog, openDemoModal } = useApp();
  const isDetail = currentView === 'blog-detail' && Boolean(currentInsightSlug);

  const [activeCategory, setActiveCategory] = useState('All');
  const [page, setPage] = useState(1);

  const posts = useMemo(() => BLOG_POSTS.filter((p) => p.status === 'published'), []);

  const detailPost = useMemo(() => {
    if (!isDetail) return null;
    return posts.find((p) => p.slug === currentInsightSlug) || null;
  }, [isDetail, currentInsightSlug, posts]);

  useEffect(() => {
    if (isDetail && detailPost) {
      setPageSeo({
        title: detailPost.seoTitle || `${detailPost.title} | Archery Technocrats Blog`,
        description: detailPost.seoDescription || detailPost.excerpt,
        path: `/blog/${detailPost.slug}`
      });
    } else {
      setPageSeo({
        title: 'Industrial Technology Insights & Industry Updates | Archery Technocrats Blog',
        description:
          'Explore the latest insights, innovations and industry developments in industrial automation, AIDC, barcode and RFID technology, warehouse management, machine vision and enterprise software.',
        path: '/blog'
      });
    }
  }, [isDetail, detailPost]);

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return posts;
    return posts.filter((p) => p.category === activeCategory);
  }, [posts, activeCategory]);

  const heroFeatured = posts[0];
  const heroSidePosts = posts.slice(1, 4);

  const pageSize = 9;
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visiblePosts = filteredPosts.slice((safePage - 1) * pageSize, safePage * pageSize);

  if (isDetail) {
    return (
      <main
        id="main-content"
        style={{
          backgroundColor: '#f4f8fd',
          minHeight: '72vh',
          padding: 'clamp(1.75rem, 4vw, 3rem) clamp(1rem, 3vw, 2rem) 4.5rem',
          color: '#0f1b2d'
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Breadcrumb: Home > Blog > [Article title] */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.85rem',
              color: '#5b6b80',
              marginBottom: '1rem'
            }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setCurrentView('home');
              }}
              style={{ color: '#0071ba', fontWeight: 600, textDecoration: 'none' }}
            >
              Home
            </a>
            <ChevronRight size={14} aria-hidden="true" />
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                setCurrentView('blog');
              }}
              style={{ color: '#0071ba', fontWeight: 600, textDecoration: 'none' }}
            >
              Blog
            </a>
            {detailPost && (
              <>
                <ChevronRight size={14} aria-hidden="true" />
                <span style={{ color: '#0f1b2d', fontWeight: 600 }}>{detailPost.title}</span>
              </>
            )}
          </nav>

          {/* Back to Blog link */}
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              setCurrentView('blog');
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#0071ba',
              fontWeight: 700,
              fontSize: '0.92rem',
              textDecoration: 'none',
              marginBottom: '1.35rem'
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to Blog</span>
          </a>

          {!detailPost ? (
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #dbe5f1',
                borderRadius: '14px',
                padding: '2.5rem',
                textAlign: 'center'
              }}
            >
              <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.6rem' }}>Article not found</h1>
              <p style={{ color: '#5b6b80', margin: '0 0 1.25rem' }}>
                This article may have been moved or is unavailable.
              </p>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView('blog');
                }}
                style={{
                  display: 'inline-block',
                  backgroundColor: '#0071ba',
                  color: '#ffffff',
                  borderRadius: '10px',
                  padding: '0.7rem 1.25rem',
                  fontWeight: 700,
                  textDecoration: 'none'
                }}
              >
                Back to Blog
              </a>
            </div>
          ) : (
            <article
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #dbe5f1',
                borderRadius: '16px',
                padding: 'clamp(1.35rem, 3.5vw, 2.5rem)',
                boxShadow: '0 10px 30px rgba(15, 27, 45, 0.05)'
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '0.9rem' }}>
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: '#0071ba',
                    backgroundColor: '#e6f0fc',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '999px'
                  }}
                >
                  {detailPost.category}
                </span>
                {detailPost.publishedAt && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#5b6b80', fontSize: '0.86rem' }}>
                    <Calendar size={14} />
                    <time dateTime={detailPost.publishedAt}>{formatBlogDate(detailPost.publishedAt)}</time>
                  </span>
                )}
                {detailPost.readingTime && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#5b6b80', fontSize: '0.86rem' }}>
                    <Clock size={14} />
                    {detailPost.readingTime}
                  </span>
                )}
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.75rem, 3.4vw, 2.45rem)',
                  fontWeight: 900,
                  lineHeight: 1.16,
                  letterSpacing: '-0.025em',
                  margin: '0 0 0.75rem',
                  color: '#0f1b2d'
                }}
              >
                {detailPost.title}
              </h1>

              {detailPost.author?.name && (
                <div style={{ fontSize: '0.88rem', color: '#475569', marginBottom: '1.15rem' }}>
                  By <strong>{detailPost.author.name}</strong>
                  {detailPost.author.role ? ` · ${detailPost.author.role}` : ''}
                </div>
              )}

              {detailPost.coverImage && (
                <img
                  src={detailPost.coverImage}
                  alt={detailPost.imageAlt || detailPost.title}
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 9',
                    objectFit: 'cover',
                    borderRadius: '12px',
                    marginBottom: '1.5rem',
                    display: 'block'
                  }}
                />
              )}

              <style>{`
                .atpl-blog-article-body { font-size: 1.03rem; line-height: 1.75; color: #1e293b; }
                .atpl-blog-article-body h2 { margin: 1.85rem 0 0.65rem; font-size: 1.38rem; font-weight: 800; color: #0f1b2d; letter-spacing: -0.015em; }
                .atpl-blog-article-body h3 { margin: 1.35rem 0 0.5rem; font-size: 1.14rem; font-weight: 800; color: #0f1b2d; }
                .atpl-blog-article-body p { margin: 0 0 1rem; }
                .atpl-blog-article-body ul, .atpl-blog-article-body ol { margin: 0 0 1.15rem; padding-left: 1.35rem; }
                .atpl-blog-article-body li { margin-bottom: 0.5rem; }
                .atpl-blog-article-body a { color: #0071ba; font-weight: 600; text-decoration: underline; }
                .atpl-blog-article-body table { width: 100%; border-collapse: collapse; margin: 1.25rem 0; font-size: 0.92rem; }
                .atpl-blog-article-body th, .atpl-blog-article-body td { border: 1px solid #dbe5f1; padding: 0.65rem 0.8rem; text-align: left; vertical-align: top; }
                .atpl-blog-article-body th { background: #f4f8fd; font-weight: 700; color: #0f1b2d; }
                .atpl-blog-article-body .atpl-blog-table-wrap { overflow-x: auto; }
              `}</style>
              <div
                className="atpl-blog-article-body"
                dangerouslySetInnerHTML={{ __html: detailPost.content || '' }}
              />

              {/* Contextual Internal Links */}
              {Array.isArray(detailPost.relatedLinks) && detailPost.relatedLinks.length > 0 && (
                <div
                  style={{
                    marginTop: '2rem',
                    padding: '1.15rem 1.25rem',
                    borderRadius: '12px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0'
                  }}
                >
                  <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f1b2d', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.65rem' }}>
                    Related ATPL Solutions
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    {detailPost.relatedLinks.map((lnk) => (
                      <a
                        key={lnk.href}
                        href={lnk.href}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          backgroundColor: '#ffffff',
                          border: '1px solid #cbd5e1',
                          borderRadius: '8px',
                          padding: '0.45rem 0.8rem',
                          fontSize: '0.84rem',
                          fontWeight: 700,
                          color: '#0071ba',
                          textDecoration: 'none'
                        }}
                      >
                        <span>{lnk.label}</span>
                        <ArrowRight size={13} />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Article-specific Enquiry CTA */}
              <div
                style={{
                  marginTop: '1.75rem',
                  padding: '1.5rem',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #07172c 0%, #0d2b52 100%)',
                  color: '#ffffff',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem'
                }}
              >
                <div style={{ maxWidth: '520px' }}>
                  <h2 style={{ margin: '0 0 0.35rem', fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>
                    {detailPost.ctaHeading}
                  </h2>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                    {detailPost.ctaDescription}
                  </p>
                </div>

                <a
                  href={`/contact?product=${encodeURIComponent(detailPost.ctaProduct || detailPost.title)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    openDemoModal({
                      mode: 'enquiry',
                      product: detailPost.ctaProduct || detailPost.title,
                      solution: detailPost.ctaProduct || detailPost.title,
                      notes: `Enquiry from blog article: ${detailPost.title}`
                    });
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    backgroundColor: '#0071ba',
                    color: '#ffffff',
                    borderRadius: '10px',
                    padding: '0.75rem 1.25rem',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <PhoneCall size={15} />
                  <span>Enquiry Now</span>
                </a>
              </div>

              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentView('blog');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: '#0071ba',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    textDecoration: 'none'
                  }}
                >
                  <ArrowLeft size={16} />
                  <span>Back to Blog</span>
                </a>
              </div>
            </article>
          )}
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" style={{ backgroundColor: '#f4f8fd', minHeight: '72vh', color: '#0f1b2d' }}>
      {/* Dark Navy Blueprint Hero & Featured Articles Band */}
      <section
        style={{
          backgroundColor: '#07172c',
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.06) 1px, transparent 1px), radial-gradient(ellipse at 75% 20%, rgba(0, 113, 186, 0.36) 0%, rgba(7, 23, 44, 0.96) 68%)',
          backgroundSize: '34px 34px, 34px 34px, 100% 100%',
          color: '#ffffff',
          padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1rem, 3vw, 2.25rem)',
          borderBottom: '1px solid rgba(56, 189, 248, 0.18)'
        }}
      >
        <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 900,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              margin: '0 0 0.75rem',
              color: '#ffffff',
              maxWidth: '24ch'
            }}
          >
            Industrial Technology Insights &amp; Industry Updates
          </h1>
          <p
            style={{
              color: '#cbd5e1',
              fontSize: 'clamp(0.95rem, 1.3vw, 1.06rem)',
              lineHeight: 1.6,
              maxWidth: '72ch',
              margin: '0 0 clamp(1.75rem, 3vw, 2.5rem)'
            }}
          >
            Explore the latest insights, innovations and industry developments in industrial automation, AIDC, barcode and RFID technology, warehouse management, machine vision and enterprise software. Discover practical information shaping manufacturing, warehousing and supply chain operations.
          </p>

          {heroFeatured && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                gap: 'clamp(1.5rem, 3.5vw, 3rem)',
                alignItems: 'start'
              }}
            >
              {/* Left Featured Photo */}
              <div
                style={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid rgba(148, 163, 184, 0.22)',
                  backgroundColor: '#0b223d',
                  boxShadow: '0 22px 50px rgba(2, 8, 20, 0.45)'
                }}
              >
                <a
                  href={`/blog/${heroFeatured.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToBlog(heroFeatured.slug);
                  }}
                  style={{ display: 'block', textDecoration: 'none' }}
                >
                  <img
                    src={heroFeatured.coverImage}
                    alt={heroFeatured.imageAlt || heroFeatured.title}
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 10',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                  />
                </a>
                <div style={{ padding: '1.15rem 1.35rem 1.3rem' }}>
                  <div style={{ fontSize: '0.84rem', color: '#94a3b8', marginBottom: '0.4rem' }}>
                    {formatBlogDate(heroFeatured.publishedAt)}
                  </div>
                  <h2 style={{ margin: '0 0 0.65rem', fontSize: 'clamp(1.12rem, 1.8vw, 1.35rem)', fontWeight: 800, lineHeight: 1.3, color: '#ffffff' }}>
                    <a
                      href={`/blog/${heroFeatured.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToBlog(heroFeatured.slug);
                      }}
                      style={{ color: 'inherit', textDecoration: 'none' }}
                    >
                      {heroFeatured.title}
                    </a>
                  </h2>
                  <a
                    href={`/blog/${heroFeatured.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToBlog(heroFeatured.slug);
                    }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.92rem', fontWeight: 700, color: '#ffffff', textDecoration: 'none' }}
                  >
                    <span>Read More</span>
                    <ChevronRight size={16} color="#38bdf8" />
                  </a>
                </div>
              </div>

              {/* Right Stacked Featured Headlines */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {heroSidePosts.map((post, idx) => (
                  <div
                    key={post.id || post.slug}
                    style={{
                      paddingTop: idx === 0 ? '0.15rem' : '1.35rem',
                      paddingBottom: '1.35rem',
                      borderBottom: idx < heroSidePosts.length - 1 ? '1px solid rgba(148, 163, 184, 0.22)' : 'none'
                    }}
                  >
                    <div style={{ fontSize: '0.86rem', color: '#94a3b8', marginBottom: '0.45rem' }}>
                      {formatBlogDate(post.publishedAt)}
                    </div>
                    <h2
                      style={{
                        margin: '0 0 0.75rem',
                        fontSize: 'clamp(1.15rem, 1.9vw, 1.42rem)',
                        fontWeight: 800,
                        lineHeight: 1.28,
                        letterSpacing: '-0.015em',
                        color: '#ffffff'
                      }}
                    >
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToBlog(post.slug);
                        }}
                        style={{ color: 'inherit', textDecoration: 'none' }}
                      >
                        {post.title}
                      </a>
                    </h2>
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToBlog(post.slug);
                      }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.94rem', fontWeight: 700, color: '#ffffff', textDecoration: 'none' }}
                    >
                      <span>Read More</span>
                      <ChevronRight size={16} color="#38bdf8" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Category Filter Tabs + Article Preview Cards */}
      <section style={{ maxWidth: '1160px', margin: '0 auto', padding: 'clamp(2.25rem, 4vw, 3.25rem) clamp(1rem, 3vw, 2.25rem) 4.5rem' }}>
        <div role="tablist" aria-label="Blog categories" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.75rem' }}>
          {BLOG_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                aria-pressed={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setPage(1);
                }}
                style={{
                  border: active ? '1px solid #0071ba' : '1px solid #dbe5f1',
                  backgroundColor: active ? '#0071ba' : '#ffffff',
                  color: active ? '#ffffff' : '#0f1b2d',
                  borderRadius: '999px',
                  padding: '0.5rem 1rem',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {visiblePosts.length === 0 ? (
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #dbe5f1',
              borderRadius: '14px',
              padding: '3rem 1.5rem',
              textAlign: 'center',
              color: '#5b6b80'
            }}
          >
            <p style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 600 }}>
              No articles published in {activeCategory} yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              style={{
                backgroundColor: '#0071ba',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '0.6rem 1.2rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              View All Articles
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gap: '1.5rem',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 310px), 1fr))'
            }}
          >
            {visiblePosts.map((post) => (
              <article
                key={post.id || post.slug}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #dbe5f1',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'border-color 0.16s ease, box-shadow 0.16s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#0071ba';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(15, 27, 45, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#dbe5f1';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToBlog(post.slug);
                  }}
                  style={{ display: 'block', textDecoration: 'none' }}
                >
                  <img
                    src={post.coverImage}
                    alt={post.imageAlt || post.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 9',
                      objectFit: 'cover',
                      backgroundColor: '#e6f0fc',
                      display: 'block'
                    }}
                  />
                </a>

                <div style={{ padding: '1.15rem 1.25rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', flex: 1 }}>
                  <span
                    style={{
                      alignSelf: 'flex-start',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: '#0071ba',
                      backgroundColor: '#e6f0fc',
                      padding: '0.2rem 0.65rem',
                      borderRadius: '999px'
                    }}
                  >
                    {post.category}
                  </span>

                  <h3 style={{ margin: '0.1rem 0 0', fontSize: '1.12rem', fontWeight: 800, lineHeight: 1.32, color: '#0f1b2d' }}>
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToBlog(post.slug);
                      }}
                      style={{ color: 'inherit', textDecoration: 'none' }}
                    >
                      {post.title}
                    </a>
                  </h3>

                  <p style={{ margin: 0, color: '#5b6b80', fontSize: '0.92rem', lineHeight: 1.55 }}>
                    {post.excerpt}
                  </p>

                  <div style={{ marginTop: 'auto', paddingTop: '0.55rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem', color: '#5b6b80', fontWeight: 600 }}>
                    <span>{formatBlogDate(post.publishedAt)}</span>
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToBlog(post.slug);
                      }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', color: '#0071ba', fontWeight: 700, textDecoration: 'none' }}
                    >
                      <span>Read More</span>
                      <ChevronRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '2rem' }}>
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              style={{
                backgroundColor: '#ffffff',
                color: '#0071ba',
                border: '1px solid #0071ba',
                borderRadius: '10px',
                padding: '0.6rem 1.15rem',
                fontWeight: 700,
                cursor: safePage <= 1 ? 'default' : 'pointer',
                opacity: safePage <= 1 ? 0.45 : 1
              }}
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              style={{
                backgroundColor: '#0071ba',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '0.6rem 1.15rem',
                fontWeight: 700,
                cursor: safePage >= totalPages ? 'default' : 'pointer',
                opacity: safePage >= totalPages ? 0.45 : 1
              }}
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
};
