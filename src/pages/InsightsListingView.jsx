import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { fetchInsightsPosts } from '../services/insightsService';
import { INSIGHTS_CATEGORIES, INITIAL_INSIGHTS_POSTS } from '../data/seedInsightsPosts';
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  Tag,
  Layers,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Cpu,
  BookOpen,
  Eye,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const InsightsListingView = () => {
  const { navigateToInsight, openDemoModal, setCurrentView } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const initialPublished = INITIAL_INSIGHTS_POSTS.filter((p) => p.status === 'published');
  const [posts, setPosts] = useState(initialPublished);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPostsCount, setTotalPostsCount] = useState(initialPublished.length);

  // Fetch posts from API / fallback service
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetchInsightsPosts({
      category: selectedCategory,
      search: searchQuery,
      status: 'published',
      page: 1,
      limit: 12
    }).then(res => {
      if (isMounted) {
        setPosts(res.posts || []);
        setTotalPages(res.pagination?.totalPages || 1);
        setTotalPostsCount(res.pagination?.total || 0);
        setLoading(false);
      }
    }).catch(() => {
      if (isMounted) setLoading(false);
    });

    return () => { isMounted = false; };
  }, [selectedCategory, searchQuery]);

  // Featured post is the first article if no active filter, or the top matched article
  const featuredPost = useMemo(() => {
    if (posts.length > 0) return posts[0];
    return null;
  }, [posts]);

  // Remaining articles for grid
  const gridPosts = useMemo(() => {
    if (posts.length > 1) return posts.slice(1);
    return [];
  }, [posts]);

  const formatDate = (isoString) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return 'Recently Published';
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#ffffff',
      color: '#0f172a',
      paddingBottom: '6rem'
    }}>
      {/* 1. HERO SECTION */}
      <section style={{
        position: 'relative',
        padding: '5rem 1.5rem 3.5rem',
        borderBottom: '1px solid #e2e8f0',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)'
      }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative', zIndex: 1, textAlign: 'center' }}>

          {/* Engineering Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#eff6ff',
            border: '1.5px solid #bfdbfe',
            borderRadius: '999px',
            padding: '0.4rem 1.1rem',
            marginBottom: '1.5rem',
            fontSize: '0.78rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            color: '#0071ba',
            textTransform: 'uppercase'
          }}>
            <Sparkles size={14} color="#0071ba" />
            <span>Field Deployment Notes &amp; Teardowns</span>
          </div>

          {/* Hero Title */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-0.025em',
            margin: '0 0 1.25rem',
            color: '#0f172a',
            fontFamily: 'var(--font-display, sans-serif)'
          }}>
            Technical <span style={{ color: '#0071ba' }}>Insights</span>
          </h1>

          {/* Required Subtitle */}
          <p style={{
            fontSize: 'clamp(1rem, 1.8vw, 1.25rem)',
            color: '#475569',
            maxWidth: '820px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.6
          }}>
            Field deployment notes, implementation blueprints, and technical teardowns from ATPL's plant installations across India.
          </p>

          {/* Search Bar */}
          <div style={{
            maxWidth: '680px',
            margin: '0 auto 2.5rem',
            position: 'relative'
          }}>
            <div style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              background: '#ffffff',
              border: '1.5px solid #cbd5e1',
              borderRadius: '14px',
              padding: '0.35rem 0.6rem 0.35rem 1.25rem',
              boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)'
            }}>
              <Search size={20} color="#0071ba" style={{ flexShrink: 0, marginRight: '0.85rem' }} />
              <input
                type="text"
                placeholder="Search by title, technology, client (Ola, Sundram, Proconnect) or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  color: '#0f172a',
                  fontSize: '0.96rem',
                  outline: 'none',
                  fontFamily: 'inherit'
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{
                    background: '#eff6ff',
                    border: '1px solid #bfdbfe',
                    color: '#0071ba',
                    borderRadius: '8px',
                    padding: '0.3rem 0.6rem',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    marginRight: '0.5rem'
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Chips */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.65rem',
            maxWidth: '1000px',
            margin: '0 auto'
          }}>
            {INSIGHTS_CATEGORIES.map(category => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    background: active
                      ? '#0071ba'
                      : '#ffffff',
                    border: active
                      ? '1.5px solid #005a96'
                      : '1.5px solid #e2e8f0',
                    color: active ? '#ffffff' : '#0f172a',
                    padding: '0.55rem 1.15rem',
                    borderRadius: '999px',
                    fontSize: '0.85rem',
                    fontWeight: active ? 800 : 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: active ? '0 4px 14px rgba(0, 113, 186, 0.25)' : '0 1px 3px rgba(0, 0, 0, 0.03)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem'
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      e.currentTarget.style.borderColor = '#0071ba';
                      e.currentTarget.style.color = '#0071ba';
                      e.currentTarget.style.background = '#eff6ff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.color = '#0f172a';
                      e.currentTarget.style.background = '#ffffff';
                    }
                  }}
                >
                  {active && <CheckCircle2 size={13} color="#ffffff" />}
                  <span>{category}</span>
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* 2. MAIN CONTENT AREA */}
      <main style={{ maxWidth: '1240px', margin: '3.5rem auto 0', padding: '0 1.5rem' }}>

        {/* Loading Skeletons */}
        {loading && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '2rem' }}>
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                height: '420px',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ height: '200px', background: '#e2e8f0', borderRadius: '12px' }} />
                <div style={{ height: '24px', width: '40%', background: '#e2e8f0', borderRadius: '6px' }} />
                <div style={{ height: '28px', width: '85%', background: '#e2e8f0', borderRadius: '6px' }} />
                <div style={{ height: '40px', width: '100%', background: '#e2e8f0', borderRadius: '6px' }} />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && posts.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '5rem 2rem',
            background: '#f8fafc',
            borderRadius: '20px',
            border: '1px solid #e2e8f0'
          }}>
            <BookOpen size={48} color="#0071ba" style={{ margin: '0 auto 1.25rem', opacity: 0.85 }} />
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 0.75rem', color: '#0f172a' }}>
              No Technical Insights Found
            </h3>
            <p style={{ color: '#475569', maxWidth: '480px', margin: '0 auto 1.5rem', fontSize: '0.95rem' }}>
              We couldn't find any articles matching your search for "{searchQuery}". Try selecting "All" categories or adjusting your keywords.
            </p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              style={{
                background: '#0071ba',
                color: '#ffffff',
                border: 'none',
                padding: '0.75rem 1.75rem',
                borderRadius: '8px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* FEATURED POST (Hero Card) */}
        {!loading && featuredPost && !searchQuery && selectedCategory === 'All' && (
          <div style={{ marginBottom: '3.5rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.78rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#0071ba',
              marginBottom: '1rem',
              fontFamily: 'var(--font-mono, monospace)'
            }}>
              <TrendingUp size={16} color="#0071ba" />
              <span>FEATURED FIELD TEARDOWN</span>
            </div>

            <div
              onClick={() => navigateToInsight(featuredPost.slug)}
              style={{
                background: '#ffffff',
                border: '1.5px solid #e2e8f0',
                borderRadius: '24px',
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                boxShadow: '0 4px 20px rgba(0, 50, 100, 0.05)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#0071ba';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 16px 36px rgba(0, 113, 186, 0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 50, 100, 0.05)';
              }}
            >
              {/* Cover Image */}
              <div style={{ position: 'relative', minHeight: '320px', overflow: 'hidden' }}>
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '1.25rem',
                  left: '1.25rem',
                  background: '#ffffff',
                  border: '1px solid #bfdbfe',
                  color: '#0071ba',
                  padding: '0.35rem 0.85rem',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
                }}>
                  {featuredPost.category}
                </div>
              </div>

              {/* Card Body */}
              <div style={{
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: '#ffffff'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#64748b', fontSize: '0.82rem', marginBottom: '1rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Calendar size={14} color="#0071ba" />
                      {formatDate(featuredPost.publishedAt)}
                    </span>
                    <span>•</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Clock size={14} color="#E85874" />
                      {featuredPost.readingTime || '7 min read'}
                    </span>
                  </div>

                  <h2 style={{
                    fontSize: 'clamp(1.5rem, 2.4vw, 2.1rem)',
                    fontWeight: 800,
                    lineHeight: 1.25,
                    color: '#0f172a',
                    margin: '0 0 1rem',
                    fontFamily: 'var(--font-display, sans-serif)'
                  }}>
                    {featuredPost.title}
                  </h2>

                  <p style={{
                    fontSize: '0.98rem',
                    lineHeight: 1.6,
                    color: '#475569',
                    margin: '0 0 1.5rem'
                  }}>
                    {featuredPost.excerpt}
                  </p>

                  {/* Tags */}
                  {featuredPost.tags && featuredPost.tags.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '2rem' }}>
                      {featuredPost.tags.slice(0, 4).map((tag, tIdx) => (
                        <span key={tIdx} style={{
                          background: '#eff6ff',
                          border: '1px solid #bfdbfe',
                          borderRadius: '6px',
                          padding: '0.25rem 0.55rem',
                          fontSize: '0.74rem',
                          color: '#0071ba',
                          fontWeight: 600
                        }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Author & CTA */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid #e2e8f0'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <img
                      src={featuredPost.author?.avatar || '/assets/images/amarnath_paramasivam.webp'}
                      alt={featuredPost.author?.name || 'Author'}
                      onError={(e) => { e.currentTarget.src = '/atpl_logo.webp'; }}
                      style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #bfdbfe' }}
                    />
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>{featuredPost.author?.name}</div>
                      <div style={{ fontSize: '0.76rem', color: '#64748b' }}>{featuredPost.author?.role}</div>
                    </div>
                  </div>

                  <a
                    href={`/insights/${featuredPost.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      navigateToInsight(featuredPost.slug);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: '#0071ba',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      textDecoration: 'none'
                    }}
                  >
                    <span>Read Teardown</span>
                    <ArrowRight size={16} />
                  </a>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* 3. CARD GRID OF INSIGHTS */}
        {!loading && (
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.75rem'
            }}>
              <h3 style={{
                fontSize: '1.35rem',
                fontWeight: 800,
                color: '#0f172a',
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <Cpu size={20} color="#0071ba" />
                <span>
                  {searchQuery ? `Search Results (${totalPostsCount})` : selectedCategory === 'All' ? 'Latest Plant Deployments' : `${selectedCategory} (${posts.length})`}
                </span>
              </h3>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
              gap: '2rem'
            }}>
              {(searchQuery || selectedCategory !== 'All' ? posts : gridPosts).map((post) => (
                <div
                  key={post.id || post.slug}
                  onClick={() => navigateToInsight(post.slug)}
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '18px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    position: 'relative',
                    boxShadow: '0 4px 18px rgba(0, 50, 100, 0.04)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#0071ba';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 16px 36px rgba(0, 113, 186, 0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 18px rgba(0, 50, 100, 0.04)';
                  }}
                >
                  {/* Cover Image */}
                  <div style={{ position: 'relative', height: '210px', overflow: 'hidden' }}>
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      background: '#ffffff',
                      border: '1px solid #bfdbfe',
                      color: '#0071ba',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '999px',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)'
                    }}>
                      {post.category}
                    </div>
                  </div>

                  {/* Body */}
                  <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#ffffff' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#64748b', fontSize: '0.78rem', marginBottom: '0.75rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Calendar size={13} color="#0071ba" />
                          {formatDate(post.publishedAt)}
                        </span>
                        <span>•</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Clock size={13} color="#E85874" />
                          {post.readingTime || '6 min read'}
                        </span>
                      </div>

                      <h4 style={{
                        fontSize: '1.18rem',
                        fontWeight: 800,
                        lineHeight: 1.35,
                        color: '#0f172a',
                        margin: '0 0 0.85rem'
                      }}>
                        {post.title}
                      </h4>

                      <p style={{
                        fontSize: '0.88rem',
                        lineHeight: 1.6,
                        color: '#475569',
                        margin: '0 0 1.25rem',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Footer Author & Arrow */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '1rem',
                      borderTop: '1px solid #e2e8f0'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <img
                          src={post.author?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80'}
                          alt={post.author?.name || 'Author'}
                          style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
                        />
                        <div>
                          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0f172a' }}>{post.author?.name}</div>
                          <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{post.author?.role}</div>
                        </div>
                      </div>

                      <a
                        href={`/insights/${post.slug}`}
                        aria-label={`Read ${post.title}`}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          navigateToInsight(post.slug);
                        }}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          background: '#eff6ff',
                          border: '1px solid #bfdbfe',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#0071ba',
                          textDecoration: 'none'
                        }}
                      >
                        <ArrowRight size={14} />
                      </a>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. BOTTOM PLANT WALKTHROUGH CTA BANNER */}
        <div style={{
          marginTop: '5rem',
          background: 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)',
          border: '1.5px solid #bfdbfe',
          borderRadius: '24px',
          padding: '3rem 2rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 12px 32px rgba(0, 113, 186, 0.08)'
        }}>
          <h3 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 800, color: '#0f172a', margin: '0 0 1rem' }}>
            Looking to Deploy Similar Automation at Your Plant?
          </h3>
          <p style={{ color: '#475569', maxWidth: '640px', margin: '0 auto 2rem', fontSize: '1rem', lineHeight: 1.6 }}>
            Our senior automation and RFID systems architects offer zero-cost feasibility studies and on-site line audits across India.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => openDemoModal()}
              style={{
                background: '#0071ba',
                color: '#ffffff',
                border: 'none',
                padding: '0.85rem 2rem',
                borderRadius: '10px',
                fontWeight: 800,
                fontSize: '0.95rem',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(0, 113, 186, 0.25)'
              }}
            >
              Request Plant Walkthrough
            </button>
            <button
              onClick={() => {
                setCurrentView('demos');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                background: '#ffffff',
                color: '#0f172a',
                border: '1.5px solid #cbd5e1',
                padding: '0.85rem 1.85rem',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer'
              }}
            >
              Explore 3D Digital Twin
            </button>
          </div>
        </div>

      </main>
    </div>
  );
};
