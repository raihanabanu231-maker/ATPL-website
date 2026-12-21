import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { fetchInsightsPosts } from '../../services/insightsService';
import { INITIAL_INSIGHTS_POSTS } from '../../data/seedInsightsPosts';
import { ChevronRight, ArrowRight } from 'lucide-react';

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

export const HomeBlogSection = () => {
  const { setCurrentView, navigateToBlog } = useApp();
  const [posts, setPosts] = useState(() =>
    INITIAL_INSIGHTS_POSTS.filter((p) => p.status === 'published').slice(0, 4)
  );

  useEffect(() => {
    let mounted = true;
    fetchInsightsPosts({ status: 'published', limit: 4, page: 1 })
      .then((res) => {
        if (mounted && Array.isArray(res?.posts) && res.posts.length > 0) {
          setPosts(res.posts.slice(0, 4));
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  if (!posts.length) return null;

  const featured = posts[0];
  const sidePosts = posts.slice(1, 4).length > 0 ? posts.slice(1, 4) : [featured];

  return (
    <section
      id="atpl-blog"
      aria-labelledby="home-blog-heading"
      style={{
        position: 'relative',
        backgroundColor: '#07172c',
        backgroundImage:
          'linear-gradient(rgba(56, 189, 248, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.06) 1px, transparent 1px), radial-gradient(ellipse at 75% 20%, rgba(0, 113, 186, 0.34) 0%, rgba(7, 23, 44, 0.96) 68%)',
        backgroundSize: '34px 34px, 34px 34px, 100% 100%',
        color: '#ffffff',
        padding: 'clamp(2.75rem, 5vw, 4.25rem) clamp(1rem, 3vw, 2.25rem)',
        borderBottom: '1px solid rgba(56, 189, 248, 0.18)',
        overflow: 'hidden'
      }}
    >
      <div style={{ maxWidth: '1160px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: 'clamp(1.5rem, 3vw, 2.25rem)'
          }}
        >
          <h2
            id="home-blog-heading"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.1rem, 4.2vw, 3.15rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              margin: 0,
              color: '#ffffff'
            }}
          >
            Blog
          </h2>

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
              color: '#38bdf8',
              fontSize: '0.92rem',
              fontWeight: 700,
              textDecoration: 'none'
            }}
          >
            <span>View all posts</span>
            <ArrowRight size={15} />
          </a>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(1.5rem, 3.5vw, 3rem)',
            alignItems: 'start'
          }}
        >
          {/* Left Column: Large Featured Article Visual */}
          <a
            href={`/blog/${featured.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigateToBlog(featured.slug);
            }}
            style={{
              display: 'block',
              textDecoration: 'none',
              color: 'inherit',
              borderRadius: '14px',
              overflow: 'hidden',
              border: '1px solid rgba(148, 163, 184, 0.22)',
              backgroundColor: '#0b223d',
              boxShadow: '0 22px 50px rgba(2, 8, 20, 0.45)',
              transition: 'transform 0.18s ease, border-color 0.18s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.55)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.22)';
            }}
          >
            {featured.coverImage ? (
              <img
                src={featured.coverImage}
                alt={featured.title}
                loading="lazy"
                style={{
                  width: '100%',
                  aspectRatio: '16 / 10',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  aspectRatio: '16 / 10',
                  background: 'linear-gradient(135deg, #0b2545, #133b6b)'
                }}
              />
            )}
            <div style={{ padding: '1.15rem 1.35rem 1.3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.45rem' }}>
                <span
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    color: '#38bdf8',
                    backgroundColor: 'rgba(56, 189, 248, 0.12)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px'
                  }}
                >
                  {featured.category}
                </span>
                <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                  {formatBlogDate(featured.publishedAt)}
                </span>
              </div>
              <h3
                style={{
                  margin: '0 0 0.45rem',
                  fontSize: 'clamp(1.12rem, 1.8vw, 1.35rem)',
                  fontWeight: 800,
                  lineHeight: 1.3,
                  color: '#ffffff'
                }}
              >
                {featured.title}
              </h3>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: '#ffffff'
                }}
              >
                <span>Read More</span>
                <ChevronRight size={16} color="#38bdf8" />
              </span>
            </div>
          </a>

          {/* Right Column: Stacked Editorial Headline List */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {sidePosts.map((post, idx) => (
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
                  borderBottom: idx < sidePosts.length - 1 ? '1px solid rgba(148, 163, 184, 0.22)' : 'none',
                  transition: 'opacity 0.15s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '0.88';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '1';
                }}
              >
                <div style={{ fontSize: '0.86rem', color: '#94a3b8', marginBottom: '0.45rem', fontWeight: 500 }}>
                  {formatBlogDate(post.publishedAt)}
                </div>
                <h3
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
                </h3>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.94rem',
                    fontWeight: 700,
                    color: '#ffffff'
                  }}
                >
                  <span>Read More</span>
                  <ChevronRight size={16} color="#38bdf8" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
