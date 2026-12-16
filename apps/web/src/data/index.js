// Lightweight navigation index for lazy-loaded post architecture
// Contains ONLY category metadata and post references - no heavy content

import { ensureCategoriesLoaded, getCategory, slugify } from './jobs';

/**
 * Get lightweight category index
 * Each category contains slug, name, tagline, and groups with post references only
 * @returns {Promise<Array>} - Categories with navigation data
 */
export async function getNavigationIndex() {
    await ensureCategoriesLoaded();
    // Return only metadata - the actual post content will be loaded on-demand
    return window.__ROJGARPATH_CATEGORIES__ || [];
}

/**
 * Initialize the navigation cache
 * This is called once at app startup
 */
let navigationCache = null;

export async function initNavigation() {
    if (navigationCache) return navigationCache;

    await ensureCategoriesLoaded();

    // Get categories from jobs.js and create lightweight navigation structure
    const { getCategories } = await import('./jobs');
    const categories = getCategories();

    navigationCache = categories.map(cat => ({
        slug: cat.slug,
        name: cat.name,
        tagline: cat.tagline,
        groups: cat.groups.map(g => ({
            name: g.name,
            posts: g.posts.map(p => ({
                slug: slugify(p.title),
                title: p.title,
            }))
        }))
    }));

    // Cache in window for quick access
    window.__ROJGARPATH_CATEGORIES__ = navigationCache;

    return navigationCache;
}

// Export category name by slug for navCategories
export const navCategories = [
    'Railway',
    'Police',
    'UPSC',
    'SSC',
    'Banking',
    'Defence',
    'Teaching',
    'Postal',
    'PSU',
    'DRDO',
    'ISRO',
    'Judiciary',
    'State Government',
    'Technical Jobs',
    'Medical Jobs',
    'Clerk Jobs',
    'Other Government Jobs',
];

export { slugify };

// Re-export from jobs.js for backward compatibility and internal use
export {
    categories,
    getCategories,
    getCategory,
    getPosts,
    findPost,
    ensureCategoriesLoaded
} from './jobs';