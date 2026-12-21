import React, { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { fetchInsightsPosts, fetchInsightBySlug } from '../services/insightsService';
import { INITIAL_INSIGHTS_POSTS } from '../data/seedInsightsPosts';
import { ArrowLeft, Calendar, Clock, ChevronRight, Sparkles, X } from 'lucide-react';

const formatBlogDate = (iso) => {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  } catch {
    return '';
  }
};

export const BlogView = () => {
  const { currentView, currentInsightSlug, setCurrentView, navigateToBlog } = useApp();
  const isDetail = currentView === 'blog-detail' && Boolean(currentInsightSlug);

  const [posts, setPosts] = useState(() =>
    INITIAL_INSIGHTS_POSTS.filter((p) => p.status === 'published')
  );
  const [activeCategory, setActiveCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [detailPost, setDetailPost] = useState(() =>
    isDetail
      ? INITIAL_INSIGHTS_POSTS.find((p) => p.slug === currentInsightSlug) || null
      : null
  );
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [celebratePost, setCelebratePost] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchInsightsPosts({ status: 'published', limit: 50, page: 1 })
      .then((res) => {
        if (mounted && Array.isArray(res?.posts) && res.posts.length > 0) {
          setPosts(res.posts);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isDetail) {
      setDetailPost(null);
      return;
    }
    const localMatch = posts.find((p) => p.slug === currentInsightSlug);
    if (localMatch) setDetailPost(localMatch);
    setLoadingDetail(!localMatch);

    let mounted = true;
    fetchInsightBySlug(currentInsightSlug)
      .then((post) => {
        if (mounted && post) setDetailPost(post);
      })
      .finally(() => {
        if (mounted) setLoadingDetail(false);
      });
    return () => {
      mounted = false;
    };
  }, [isDetail, currentInsightSlug, posts]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isDetail && detailPost) {
      document.title = detailPost.seoTitle || `${detailPost.title} | Archery Technocrats Blog`;
    } else {
      document.title = 'Blog | Archery Technocrats';
    }
  }, [isDetail, detailPost]);

  const categories = useMemo(() => {
    const set = new Set(['All']);
    posts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return posts;
    return posts.filter((p) => p.category === activeCategory);
  }, [posts, activeCategory]);

  const heroFeatured = posts[0];
  const heroSidePosts = posts.slice(1, 4);

  useEffect(() => {
    if (isDetail || !heroFeatured || typeof window === 'undefined') return;
    try {
      const seenSlug = window.localStorage.getItem('atpl_blog_celebrated_slug');
      if (seenSlug !== heroFeatured.slug) {
        setCelebratePost(heroFeatured);
        confetti({
          particleCount: 75,
          spread: 68,
          origin: { y: 0.72 }
        });
      }
    } catch {}
  }, [isDetail, heroFeatured]);

  const dismissCelebration = () => {
    if (celebratePost && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('atpl_blog_celebrated_slug', celebratePost.slug);
      } catch {}
    }
    setCelebratePost(null);
  };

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
          padding: 'clamp(2rem, 4vw, 3.25rem) clamp(1rem, 3vw, 2rem) 4.5rem',
          color: '#0f1b2d'
        }}
      >
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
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
              marginBottom: '1.5rem'
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to all posts</span>
          </a>

          {loadingDetail && !detailPost ? (
            <div style={{ padding: '3rem 0', color: '#5b6b80' }}>Loading article...</div>
          ) : !detailPost ? (
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #dbe5f1',
                borderRadius: '14px',
                padding: '2.5rem',
                textAlign: 'center'
              }}
            >
              <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.6rem' }}>Post not found</h1>
              <p style={{ color: '#5b6b80', margin: '0 0 1.25rem' }}>
                This article may have been moved or removed.
              </p>
              <button
                type="button"
                onClick={() => setCurrentView('blog')}
                style={{
                  backgroundColor: '#0071ba',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.7rem 1.25rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Browse All Posts
              </button>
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
                    {formatBlogDate(detailPost.publishedAt)}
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
                  fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                  fontWeight: 900,
                  lineHeight: 1.15,
                  letterSpacing: '-0.025em',
                  margin: '0 0 1rem',
                  color: '#0f1b2d'
                }}
              >
                {detailPost.title}
              </h1>

              {detailPost.excerpt && (
                <p style={{ fontSize: '1.05rem', color: '#5b6b80', lineHeight: 1.6, margin: '0 0 1.25rem' }}>
                  {detailPost.excerpt}
                </p>
              )}

              {detailPost.coverImage && (
                <img
                  src={detailPost.coverImage}
                  alt={detailPost.title}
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
                .atpl-blog-article-body h2 { margin: 1.75rem 0 0.65rem; font-size: 1.38rem; font-weight: 800; color: #0f1b2d; letter-spacing: -0.015em; }
                .atpl-blog-article-body h3 { margin: 1.35rem 0 0.5rem; font-size: 1.14rem; font-weight: 800; color: #0f1b2d; }
                .atpl-blog-article-body p { margin: 0 0 1rem; }
                .atpl-blog-article-body ul, .atpl-blog-article-body ol { margin: 0 0 1.1rem; padding-left: 1.35rem; }
                .atpl-blog-article-body li { margin-bottom: 0.45rem; }
                .atpl-blog-article-body blockquote { margin: 1.4rem 0; padding: 0.75rem 1rem 0.75rem 1.2rem; border-left: 4px solid #0071ba; background: #f4f8fd; color: #334155; border-radius: 0 8px 8px 0; }
                .atpl-blog-article-body a { color: #0071ba; text-decoration: underline; }
                .atpl-blog-article-body table { width: 100%; border-collapse: collapse; margin: 1.25rem 0; font-size: 0.92rem; }
                .atpl-blog-article-body th, .atpl-blog-article-body td { border: 1px solid #dbe5f1; padding: 0.6rem 0.75rem; text-align: left; }
                .atpl-blog-article-body th { background: #f4f8fd; font-weight: 700; color: #0f1b2d; }
                .atpl-blog-article-body .insight-table-wrapper { overflow-x: auto; }
              `}</style>
              <div
                className="atpl-blog-article-body"
                dangerouslySetInnerHTML={{ __html: detailPost.content || '' }}
              />
            </article>
          )}
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" style={{ backgroundColor: '#f4f8fd', minHeight: '72vh', color: '#0f1b2d' }}>
      {/* Veracode-style Dark Navy Blueprint Hero Band */}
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
              fontSize: 'clamp(2.35rem, 4.5vw, 3.5rem)',
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              margin: '0 0 clamp(1.5rem, 3vw, 2.25rem)',
              color: '#ffffff'
            }}
          >
            Blog
          </h1>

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
              <a
                href={`/blog/${heroFeatured.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToBlog(heroFeatured.slug);
                }}
                style={{
                  display: 'block',
                  textDecoration: 'none',
                  color: 'inherit',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid rgba(148, 163, 184, 0.22)',
                  backgroundColor: '#0b223d',
                  boxShadow: '0 22px 50px rgba(2, 8, 20, 0.45)'
                }}
              >
                {heroFeatured.coverImage && (
                  <img
                    src={heroFeatured.coverImage}
                    alt={heroFeatured.title}
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 10',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                  />
                )}
                <div style={{ padding: '1.15rem 1.35rem 1.3rem' }}>
                  <div style={{ fontSize: '0.84rem', color: '#94a3b8', marginBottom: '0.4rem' }}>
                    {formatBlogDate(heroFeatured.publishedAt)}
                  </div>
                  <h2 style={{ margin: '0 0 0.55rem', fontSize: 'clamp(1.15rem, 1.8vw, 1.38rem)', fontWeight: 800, lineHeight: 1.3, color: '#ffffff' }}>
                    {heroFeatured.title}
                  </h2>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>
                    <span>Read More</span>
                    <ChevronRight size={16} color="#38bdf8" />
                  </span>
                </div>
              </a>

              {/* Right Stacked Headlines */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {heroSidePosts.map((post, idx) => (
                  <a
                    key={post.id || post.slug}
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToBlog(post.slug);
                    }}
                    style={{
                      display: 'block',
                      textDecoration: 'none',
                      color: 'inherit',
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
                        fontSize: 'clamp(1.18rem, 2vw, 1.48rem)',
                        fontWeight: 800,
                        lineHeight: 1.28,
                        letterSpacing: '-0.015em',
                        color: '#ffffff'
                      }}
                    >
                      {post.title}
                    </h2>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.94rem', fontWeight: 700, color: '#ffffff' }}>
                      <span>Read More</span>
                      <ChevronRight size={16} color="#38bdf8" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Filter Tabs + Full Article Grid */}
      <section style={{ maxWidth: '1160px', margin: '0 auto', padding: 'clamp(2.25rem, 4vw, 3.25rem) clamp(1rem, 3vw, 2.25rem) 4.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.75rem' }}>
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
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

        <div
          style={{
            display: 'grid',
            gap: '1.5rem',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 310px), 1fr))'
          }}
        >
          {visiblePosts.map((post) => (
            <a
              key={post.id || post.slug}
              href={`/blog/${post.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateToBlog(post.slug);
              }}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #dbe5f1',
                borderRadius: '14px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                textDecoration: 'none',
                color: 'inherit',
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
              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 9',
                    objectFit: 'cover',
                    backgroundColor: '#e6f0fc',
                    display: 'block'
                  }}
                />
              )}

              <div style={{ padding: '1.1rem 1.2rem 1.3rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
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
                  {post.title}
                </h3>

                <p style={{ margin: 0, color: '#5b6b80', fontSize: '0.92rem', lineHeight: 1.55 }}>
                  {post.excerpt}
                </p>

                <div style={{ marginTop: 'auto', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem', color: '#5b6b80', fontWeight: 600 }}>
                  <span>{formatBlogDate(post.publishedAt)}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', color: '#0071ba', fontWeight: 700 }}>
                    Read More <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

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

      {celebratePost && (
        <div
          role="dialog"
          aria-label="New blog announcement"
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            right: '1.5rem',
            zIndex: 99990,
            width: 'min(92vw, 390px)',
            background: 'linear-gradient(135deg, #07172c 0%, #0d2b52 100%)',
            color: '#ffffff',
            borderRadius: '16px',
            border: '1px solid rgba(56, 189, 248, 0.4)',
            boxShadow: '0 22px 55px rgba(2, 8, 20, 0.45)',
            padding: '1.2rem 1.25rem'
          }}
        >
          <button
            type="button"
            aria-label="Close announcement"
            onClick={dismissCelebration}
            style={{
              position: 'absolute',
              top: '0.75rem',
              right: '0.75rem',
              width: '30px',
              height: '30px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.2)',
              backgroundColor: 'rgba(255,255,255,0.08)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={15} />
          </button>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
            <Sparkles size={14} />
            <span>New on ATPL Blog</span>
          </div>

          <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.05rem', fontWeight: 800, lineHeight: 1.32, paddingRight: '1.75rem', color: '#ffffff' }}>
            {celebratePost.title}
          </h3>

          <p style={{ margin: '0 0 0.9rem', fontSize: '0.85rem', lineHeight: 1.5, color: '#cbd5e1', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {celebratePost.excerpt}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <a
              href={`/blog/${celebratePost.slug}`}
              onClick={(e) => {
                e.preventDefault();
                const slug = celebratePost.slug;
                dismissCelebration();
                navigateToBlog(slug);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                backgroundColor: '#0071ba',
                color: '#ffffff',
                borderRadius: '9px',
                padding: '0.5rem 0.95rem',
                fontSize: '0.84rem',
                fontWeight: 700,
                textDecoration: 'none'
              }}
            >
              <span>Read Now</span>
              <ChevronRight size={15} />
            </a>
            <button
              type="button"
              onClick={dismissCelebration}
              style={{
                background: 'transparent',
                border: '1px solid rgba(148, 163, 184, 0.35)',
                color: '#cbd5e1',
                borderRadius: '9px',
                padding: '0.5rem 0.85rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
