import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { fetchInsightsPosts } from '../../services/insightsService';
import { INITIAL_INSIGHTS_POSTS } from '../../data/seedInsightsPosts';
import { ArrowRight } from 'lucide-react';

const formatIndianDate = (iso) => {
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

export const HomeBlogSection = () => {
  const { setCurrentView, navigateToBlog } = useApp();
  const [posts, setPosts] = useState(() =>
    INITIAL_INSIGHTS_POSTS.filter((p) => p.status === 'published').slice(0, 3)
  );

  useEffect(() => {
    let mounted = true;
    fetchInsightsPosts({ status: 'published', limit: 3, page: 1 })
      .then((res) => {
        if (mounted && Array.isArray(res?.posts) && res.posts.length > 0) {
          setPosts(res.posts.slice(0, 3));
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  if (!posts.length) return null;

  return (
    <section
      id="atpl-blog"
      aria-labelledby="home-blog-heading"
      style={{
        backgroundColor: '#f4f8fd',
        borderBottom: '1px solid #dbe5f1',
        padding: 'clamp(2.75rem, 5vw, 4.25rem) clamp(1rem, 3vw, 2rem)',
        color: '#0f1b2d'
      }}
    >
      <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
        <h2
          id="home-blog-heading"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            margin: '0 0 0.4rem',
            color: '#0f1b2d'
          }}
        >
          Our Blog
        </h2>
        <p
          style={{
            color: '#5b6b80',
            margin: '0 0 1.75rem',
            fontSize: '1rem',
            maxWidth: '62ch'
          }}
        >
          Company updates, new products, and tips on barcode, RFID, and automation.
        </p>

        <div
          style={{
            display: 'grid',
            gap: '1.5rem',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))'
          }}
        >
          {posts.map((post) => (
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
                transition: 'border-color 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#0071ba';
                e.currentTarget.style.boxShadow = '0 12px 28px rgba(15, 27, 45, 0.08)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#dbe5f1';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'none';
              }}
            >
              {post.coverImage ? (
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
              ) : (
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 9',
                    background: 'linear-gradient(135deg, #dbe9fa, #eef4fb)'
                  }}
                />
              )}

              <div
                style={{
                  padding: '1.05rem 1.15rem 1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                  flex: 1
                }}
              >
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

                <h3
                  style={{
                    margin: '0.15rem 0 0',
                    fontSize: '1.08rem',
                    fontWeight: 800,
                    lineHeight: 1.35,
                    color: '#0f1b2d'
                  }}
                >
                  {post.title}
                </h3>

                <p
                  style={{
                    margin: 0,
                    color: '#5b6b80',
                    fontSize: '0.92rem',
                    lineHeight: 1.55,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {post.excerpt}
                </p>

                <span
                  style={{
                    marginTop: 'auto',
                    paddingTop: '0.4rem',
                    color: '#5b6b80',
                    fontSize: '0.82rem',
                    fontWeight: 600
                  }}
                >
                  {formatIndianDate(post.publishedAt)}
                </span>
              </div>
            </a>
          ))}
        </div>

        <div style={{ marginTop: '1.75rem' }}>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              setCurrentView('blog');
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              backgroundColor: '#0071ba',
              color: '#ffffff',
              borderRadius: '10px',
              padding: '0.75rem 1.35rem',
              fontSize: '0.92rem',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 6px 18px rgba(0, 113, 186, 0.22)'
            }}
          >
            <span>View all posts</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
