import { findPost, getCategory } from './jobs.js';

const postModules = import.meta.glob('./posts/*/*.js');

// The Railway sidebar uses the shorter post titles from the category index.
const railwayFiles = {
    'station-master': 'rrb-station-master',
    'assistant-loco-pilot-alp': 'rrb-alp-assistant-loco-pilot',
    'junior-clerk-cum-typist': 'rrb-ntpc-junior-clerk-cum-typist',
};

/**
 * Load a post by category and slug using dynamic import
 * @param {string} categorySlug - The category slug (e.g., 'railway', 'police')
 * @param {string} postSlug - The post slug (e.g., 'rrb-ntpc-junior-clerk')
 * @returns {Promise<Object|null>} - Post data or null if not found
 */
export async function loadPost(categorySlug, postSlug) {
    const entry = findPost(getCategory(categorySlug), postSlug);
    if (entry?.handbook) return entry;

    // Fall back to individual files for posts outside the guide collection.
    const file = categorySlug === 'railway' ? railwayFiles[postSlug] || postSlug : postSlug;
    const load = postModules[`./posts/${categorySlug}/${file}.js`];
    if (!load) return null;

    try {
        const post = await load();
        return post.default || post;
    } catch (error) {
        console.warn(`Failed to load post: ${categorySlug}/${postSlug}`, error);
        return null;
    }
}

/**
 * Load all posts for a category
 * @param {string} categorySlug - The category slug
 * @param {Array} postSlugs - Array of post slugs to load
 * @returns {Promise<Array>} - Array of loaded posts
 */
export async function loadPosts(categorySlug, postSlugs) {
    const posts = await Promise.all(
        postSlugs.map(async (slug) => {
            const post = await loadPost(categorySlug, slug);
            return post;
        })
    );
    return posts.filter(Boolean);
}

/**
 * Get navigation metadata for a post (lightweight, no content)
 * @param {string} categorySlug - The category slug
 * @param {string} postSlug - The post slug
 * @returns {Object|null} - Navigation metadata
 */
export async function getPostNavigation(categorySlug, postSlug) {
    const data = await loadPost(categorySlug, postSlug);
    if (!data) return null;

    return {
        slug: data.slug || postSlug,
        title: data.title,
        lastVerifiedAt: data.lastVerifiedAt,
        metadata: data.metadata,
        // Don't include blocks - that's the heavy content
    };
}
