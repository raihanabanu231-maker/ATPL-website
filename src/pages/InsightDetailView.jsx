import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { fetchInsightBySlug, fetchInsightsPosts } from '../services/insightsService';
import { INITIAL_INSIGHTS_POSTS } from '../data/seedInsightsPosts';
import { applyArticleSEO } from '../utils/seoManager';
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  Share2, 
  Check, 
  Linkedin, 
  Twitter, 
  BookOpen, 
  Eye, 
  Tag, 
  ArrowRight,
  PhoneCall,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

export const InsightDetailView = () => {
  const { currentInsightSlug, setCurrentView, navigateToInsight, openDemoModal } = useApp();
  // Extract slug from context or window URL
  const slug = currentInsightSlug || (typeof window !== 'undefined' ? window.location.pathname.replace(/^\/insights\/?/, '') : '');
  const seedPost = slug ? INITIAL_INSIGHTS_POSTS.find((p) => p.slug === slug) || null : null;
  const seedRelated = seedPost
    ? INITIAL_INSIGHTS_POSTS.filter((p) => p.slug !== slug && p.category === seedPost.category).slice(0, 3)
    : [];

  const [post, setPost] = useState(seedPost);
  const [relatedPosts, setRelatedPosts] = useState(seedRelated);
  const [loading, setLoading] = useState(!seedPost);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    if (!slug) {
      setLoading(false);
      return;
    }

    fetchInsightBySlug(slug)
      .then(fetchedPost => {
        if (!isMounted) return;
        setPost(fetchedPost);
        setLoading(false);

        if (fetchedPost) {
          applyArticleSEO(fetchedPost);
          
          // Fetch related articles
          fetchInsightsPosts({ category: fetchedPost.category || 'All', limit: 4 })
            .then(res => {
              if (isMounted && res && res.posts) {
                setRelatedPosts(res.posts.filter(p => p.slug !== slug).slice(0, 3));
              }
            })
            .catch(() => {});
        }
      })
      .catch(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, [slug]);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const formatDate = (isoString) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    } catch {
      return 'Recently Published';
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '80vh', backgroundColor: '#ffffff', color: '#0f172a', padding: '6rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '40px', height: '40px', border: '3px solid #e2e8f0', borderTopColor: '#0071ba', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1.5rem' }} />
          <p style={{ color: '#64748b', fontSize: '0.95rem', fontWeight: 600 }}>Loading engineering insight...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div style={{ minHeight: '80vh', backgroundColor: '#ffffff', color: '#0f172a', padding: '6rem 1.5rem' }}>
        <div className="container" style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', backgroundColor: '#eff6ff', color: '#0071ba', marginBottom: '1.5rem' }}>
            <BookOpen size={32} />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>Insight Not Found</h1>
          <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2rem' }}>
            The requested technical article could not be located. It may have been renamed or archived.
          </p>
          <button
            onClick={() => setCurrentView('insights')}
            style={{
              backgroundColor: '#0071ba',
              color: '#ffffff',
              border: 'none',
              padding: '0.85rem 1.75rem',
              borderRadius: '8px',
              fontSize: '0.95rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: '0 4px 14px rgba(0, 113, 186, 0.25)'
            }}
          >
            <ArrowLeft size={16} />
            <span>Return to Insights Index</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <article style={{ minHeight: '100vh', backgroundColor: 'transparent', color: '#0f172a', paddingBottom: '6rem' }}>
      {/* 1. TOP BREADCRUMB & BACK NAVIGATION */}
      <div style={{ borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc', padding: '1rem 1.5rem' }}>
        <div className="container" style={{ maxWidth: '960px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <button
            onClick={() => setCurrentView('insights')}
            style={{
              background: 'none',
              border: 'none',
              color: '#0071ba',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.88rem',
              fontWeight: 700,
              padding: 0
            }}
          >
            <ArrowLeft size={16} />
            <span>All Insights</span>
          </button>

          <div style={{ fontSize: '0.82rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ cursor: 'pointer', color: '#0071ba' }} onClick={() => setCurrentView('home')}>Home</span>
            <span>&gt;</span>
            <span style={{ cursor: 'pointer', color: '#0071ba' }} onClick={() => setCurrentView('insights')}>Insights</span>
            <span>&gt;</span>
            <span style={{ color: '#0f172a', fontWeight: 600, maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {post.category || 'Engineering'}
            </span>
          </div>
        </div>
      </div>

      {/* 2. ARTICLE HEADER */}
      <header className="container" style={{ maxWidth: '960px', margin: '0 auto', padding: '3.5rem 1.5rem 2rem' }}>
        {/* Category Pill */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '999px', padding: '0.35rem 0.95rem', fontSize: '0.8rem', fontWeight: 800, color: '#0071ba', marginBottom: '1.25rem' }}>
          <Sparkles size={13} color="#0071ba" />
          <span>{post.category || 'Industrial Architecture'}</span>
        </div>

        {/* H1 Article Title */}
        <h1 style={{
          fontSize: 'clamp(2.1rem, 4vw, 3.2rem)',
          fontWeight: 900,
          lineHeight: 1.2,
          letterSpacing: '-0.025em',
          color: '#0f172a',
          marginBottom: '1.5rem',
          fontFamily: 'var(--font-display, Inter, sans-serif)'
        }}>
          {post.title}
        </h1>

        {/* Excerpt */}
        {post.excerpt && (
          <p style={{ fontSize: 'clamp(1.05rem, 1.4vw, 1.22rem)', color: '#475569', lineHeight: 1.65, marginBottom: '2rem' }}>
            {post.excerpt}
          </p>
        )}

        {/* Author & Meta Row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0', padding: '1.25rem 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            {post.author?.avatar ? (
              <img 
                src={post.author.avatar} 
                alt={post.author.name || 'Author'} 
                style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #0071ba' }} 
              />
            ) : (
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#eff6ff', color: '#0071ba', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {post.author?.name ? post.author.name.charAt(0) : 'A'}
              </div>
            )}
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a' }}>{post.author?.name || 'ATPL Engineering Team'}</div>
              <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{post.author?.role || 'Systems Solutions Architect'}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', fontSize: '0.85rem', color: '#64748b', flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Calendar size={14} color="#0071ba" />
              {formatDate(post.publishedAt)}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={14} color="#0071ba" />
              {post.readingTime || '6 min read'}
            </span>
            {post.views && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Eye size={14} color="#0071ba" />
                {post.views.toLocaleString()} views
              </span>
            )}
          </div>
        </div>
      </header>

      {/* 3. HERO COVER IMAGE */}
      {post.coverImage && (
        <div className="container" style={{ maxWidth: '960px', margin: '0 auto 3rem', padding: '0 1.5rem' }}>
          <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px -5px rgba(0, 50, 100, 0.08)' }}>
            <img 
              src={post.coverImage} 
              alt={post.title} 
              style={{ width: '100%', height: 'auto', maxHeight: '520px', objectFit: 'cover', display: 'block' }} 
            />
          </div>
        </div>
      )}

      {/* 4. MAIN ARTICLE CONTENT */}
      <main className="container" style={{ maxWidth: '820px', margin: '0 auto', padding: '0 1.5rem' }}>
        <style>{`
          .article-body h2 {
            font-size: 1.65rem;
            font-weight: 800;
            color: #0f172a;
            margin: 2.5rem 0 1rem;
            line-height: 1.3;
          }
          .article-body h3 {
            font-size: 1.35rem;
            font-weight: 800;
            color: #0f172a;
            margin: 2rem 0 0.85rem;
          }
          .article-body p {
            font-size: 1.05rem;
            line-height: 1.8;
            color: #334155;
            margin-bottom: 1.5rem;
          }
          .article-body blockquote {
            border-left: 4px solid #0071ba;
            background-color: #f8fafc;
            padding: 1.25rem 1.75rem;
            margin: 2rem 0;
            border-radius: 0 12px 12px 0;
            font-style: italic;
            font-size: 1.08rem;
            line-height: 1.7;
            color: #1e293b;
          }
          .article-body ul, .article-body ol {
            margin: 1.25rem 0 1.75rem 1.5rem;
            color: #334155;
            font-size: 1.02rem;
            line-height: 1.75;
          }
          .article-body li {
            margin-bottom: 0.5rem;
          }
          .article-body table {
            width: 100%;
            border-collapse: collapse;
            margin: 2rem 0;
            font-size: 0.92rem;
          }
          .article-body th {
            background-color: #f1f5f9;
            color: #0f172a;
            font-weight: 800;
            text-align: left;
            padding: 0.75rem 1rem;
            border: 1px solid #cbd5e1;
          }
          .article-body td {
            padding: 0.75rem 1rem;
            border: 1px solid #e2e8f0;
            color: #334155;
          }
        `}</style>

        <div 
          className="article-body" 
          dangerouslySetInnerHTML={{ __html: post.content }} 
        />

        {/* Tags */}
        {Array.isArray(post.tags) && post.tags.length > 0 && (
          <div style={{ marginTop: '3.5rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <Tag size={16} color="#0071ba" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>Topics:</span>
            {post.tags.map((t, idx) => (
              <span 
                key={idx} 
                style={{ 
                  fontSize: '0.8rem', 
                  backgroundColor: '#f1f5f9', 
                  color: '#475569', 
                  padding: '0.25rem 0.75rem', 
                  borderRadius: '999px',
                  border: '1px solid #e2e8f0'
                }}
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Share Section */}
        <div style={{ marginTop: '2.5rem', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '14px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.94rem', color: '#0f172a' }}>Found this engineering teardown valuable?</div>
            <div style={{ fontSize: '0.82rem', color: '#64748b' }}>Share it with plant engineers, operations heads, or systems architects.</div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={handleCopyLink}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #cbd5e1',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: copied ? '#10b981' : '#0f172a',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
              }}
            >
              {copied ? <Check size={14} color="#10b981" /> : <Share2 size={14} />}
              <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
            </button>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: '#0077b5',
                color: '#ffffff',
                padding: '0.5rem 0.85rem',
                borderRadius: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none'
              }}
              title="Share on LinkedIn"
            >
              <Linkedin size={15} />
            </a>
          </div>
        </div>

        {/* Engineering Consultation Callout Banner */}
        <div style={{
          marginTop: '3.5rem',
          padding: '2.5rem 2rem',
          backgroundColor: '#0071ba',
          borderRadius: '18px',
          color: '#ffffff',
          boxShadow: '0 12px 30px rgba(0, 113, 186, 0.25)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800, color: '#bfdbfe', marginBottom: '0.45rem' }}>
              DIRECT FACTORY DEPLOYMENT
            </div>
            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem' }}>
              Deploying this architecture in your plant?
            </h3>
            <p style={{ fontSize: '0.94rem', color: '#e0f2fe', margin: 0, lineHeight: 1.55 }}>
              Our senior automation architects will conduct a feasibility study and supply turnkey hardware & software integration specs.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'flex-start' }}>
            <button
              onClick={() => openDemoModal({ mode: 'engineer', solution: `Consultation on ${post.title}`, notes: `Reader inquiry from article: ${post.title}` })}
              style={{
                backgroundColor: '#ffffff',
                color: '#0071ba',
                border: 'none',
                padding: '0.85rem 1.65rem',
                borderRadius: '8px',
                fontSize: '0.92rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
              }}
            >
              <PhoneCall size={16} />
              <span>Talk to an Architect</span>
            </button>
          </div>
        </div>
      </main>

      {/* 5. RELATED INSIGHTS CAROUSEL */}
      {relatedPosts.length > 0 && (
        <section style={{ marginTop: '5rem', paddingTop: '4rem', borderTop: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
          <div className="container" style={{ maxWidth: '1180px', margin: '0 auto', padding: '0 1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
              <div>
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0071ba', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  MORE IMPLEMENTATION BLUEPRINTS
                </span>
                <h3 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0f172a', margin: '0.35rem 0 0' }}>
                  Related Shopfloor Case Studies
                </h3>
              </div>
              <button
                onClick={() => setCurrentView('insights')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#0071ba',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.9rem'
                }}
              >
                <span>View all articles</span>
                <ArrowRight size={15} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
              {relatedPosts.map(rel => (
                <div
                  key={rel.id}
                  onClick={() => navigateToInsight(rel.slug)}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 113, 186, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(0, 0, 0, 0.04)';
                  }}
                >
                  {rel.coverImage && (
                    <img 
                      src={rel.coverImage} 
                      alt={rel.title} 
                      style={{ width: '100%', height: '170px', objectFit: 'cover' }} 
                    />
                  )}
                  <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#0071ba', textTransform: 'uppercase' }}>
                        {rel.category}
                      </span>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: '0.35rem 0 0.5rem', lineHeight: 1.35 }}>
                        {rel.title}
                      </h4>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', color: '#64748b', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9' }}>
                      <span>{rel.readingTime || '5 min'}</span>
                      <span style={{ color: '#0071ba', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        Read Article <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
};

export default InsightDetailView;
