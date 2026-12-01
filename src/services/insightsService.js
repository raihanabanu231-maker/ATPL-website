import { INITIAL_INSIGHTS_POSTS } from '../data/seedInsightsPosts';

const LOCAL_STORAGE_KEY = 'atpl_insights_posts_cache';

const getStoredPosts = () => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return INITIAL_INSIGHTS_POSTS;
};

const saveStoredPosts = (posts) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(posts));
  } catch (e) {}
};

/**
 * Fetch all insights posts with search, category filtering, and status
 */
export const fetchInsightsPosts = async ({ category = 'All', search = '', status = 'published', page = 1, limit = 12 } = {}) => {
  try {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    if (search && search.trim()) params.append('search', search.trim());
    if (status) params.append('status', status);
    params.append('page', page);
    params.append('limit', limit);

    const res = await fetch(`/api/insights?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.success && Array.isArray(data.posts)) {
        return {
          posts: data.posts,
          pagination: data.pagination || { page, limit, total: data.posts.length, totalPages: 1 }
        };
      }
    }
  } catch (apiErr) {
    // API not reachable, fall back to cached / seed posts
  }

  let posts = getStoredPosts();
  if (status !== 'all') {
    posts = posts.filter(p => p.status === status);
  }
  if (category && category !== 'All') {
    posts = posts.filter(p => p.category?.toLowerCase() === category.toLowerCase());
  }
  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    posts = posts.filter(p =>
      p.title?.toLowerCase().includes(q) ||
      p.excerpt?.toLowerCase().includes(q) ||
      p.author?.name?.toLowerCase().includes(q) ||
      p.tags?.some(t => t?.toLowerCase().includes(q))
    );
  }

  const total = posts.length;
  const offset = (page - 1) * limit;
  const paginated = posts.slice(offset, offset + limit);

  return {
    posts: paginated,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
  };
};

/**
 * Fetch a single insight post by its URL slug
 */
export const fetchInsightBySlug = async (slug) => {
  try {
    const res = await fetch(`/api/insights/${encodeURIComponent(slug)}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.success && data.post) {
        return data.post;
      }
    }
  } catch (e) {}

  const posts = getStoredPosts();
  return posts.find(p => p.slug === slug) || null;
};

/**
 * Create a new insights article (Admin Protected)
 */
export const createInsightPost = async (postData, adminToken = '') => {
  try {
    const res = await fetch('/api/insights', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {})
      },
      body: JSON.stringify(postData)
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.success) {
        return data.post;
      }
    }
  } catch (e) {}

  const id = postData.id || `post-${Date.now()}`;
  const slug = postData.slug || postData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const newPost = {
    ...postData,
    id,
    slug,
    views: 0,
    publishedAt: postData.publishedAt || new Date().toISOString()
  };

  const stored = getStoredPosts();
  stored.unshift(newPost);
  saveStoredPosts(stored);

  return newPost;
};

/**
 * Update an existing insight post (Admin Protected)
 */
export const updateInsightPost = async (id, updateData, adminToken = '') => {
  try {
    const res = await fetch(`/api/insights/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {})
      },
      body: JSON.stringify(updateData)
    });
    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch (e) {}

  const stored = getStoredPosts();
  const idx = stored.findIndex(p => p.id === id || p.slug === id);
  if (idx !== -1) {
    stored[idx] = { ...stored[idx], ...updateData };
    saveStoredPosts(stored);
    return { success: true, post: stored[idx] };
  }
  return { success: true };
};

/**
 * Delete an insight post (Admin Protected)
 */
export const deleteInsightPost = async (id, adminToken = '') => {
  try {
    const res = await fetch(`/api/insights/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: adminToken ? { Authorization: `Bearer ${adminToken}` } : {}
    });
    if (res.ok) {
      return true;
    }
  } catch (e) {}

  const stored = getStoredPosts().filter(p => p.id !== id && p.slug !== id);
  saveStoredPosts(stored);
  return true;
};
