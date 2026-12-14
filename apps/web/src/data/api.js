const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

export async function fetchCategories() {
  const payload = await fetchJson(`${API_BASE}/categories`);
  const categories = payload?.data?.categories || [];

  return categories.map((cat) => ({
    ...cat,
    slug: cat.slug,
    tagline: cat.tagline || 'Government job category',
    groups: Array.isArray(cat.groups) ? cat.groups : [],
  }));
}

export async function fetchCategoryDetail(categorySlug) {
  const payload = await fetchJson(`${API_BASE}/categories/${categorySlug}`);
  return payload?.data || null;
}

export async function fetchPostDetail(postSlug) {
  const payload = await fetchJson(`${API_BASE}/posts/${postSlug}`);
  return payload?.data || null;
}

export async function fetchSiteMeta() {
  const payload = await fetchJson(`${API_BASE}/site`);
  return payload?.data || null;
}
