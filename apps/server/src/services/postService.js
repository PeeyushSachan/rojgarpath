import { dbPool } from '../db/pool.js';

// ============================================================================
// CATEGORY QUERIES (Metadata only)
// ============================================================================

export async function getCategoriesByTenant(tenantId) {
  const [categories] = await dbPool.query(
    `SELECT id, name, slug, tagline, description, icon, sort_order, is_featured 
     FROM categories 
     WHERE tenant_id = ? AND status = 'published' 
     ORDER BY sort_order, name`,
    [tenantId]
  );
  return categories;
}

export async function getCategoryBySlug(tenantId, slug) {
  const [categories] = await dbPool.query(
    `SELECT id, name, slug, tagline, description, icon, sort_order, is_featured 
     FROM categories 
     WHERE tenant_id = ? AND slug = ? AND status = 'published' 
     LIMIT 1`,
    [tenantId, slug]
  );
  return categories[0] || null;
}

// ============================================================================
// GROUP QUERIES (Metadata only)
// ============================================================================

export async function getGroupsByCategory(tenantId, categoryId) {
  const [groups] = await dbPool.query(
    `SELECT id, name, slug, description, sort_order 
     FROM \`groups\` 
     WHERE tenant_id = ? AND category_id = ? AND status = 'published' 
     ORDER BY sort_order, name`,
    [tenantId, categoryId]
  );
  return groups;
}

// ============================================================================
// POST QUERIES (Metadata only for lists, full for detail)
// ============================================================================

export async function getPostsByCategory(tenantId, categoryId, limit = 100, offset = 0) {
  const [posts] = await dbPool.query(
    `SELECT id, title, slug, short_summary, status 
     FROM posts 
     WHERE tenant_id = ? AND category_id = ? AND status = 'published' 
     ORDER BY sort_order, title 
     LIMIT ? OFFSET ?`,
    [tenantId, categoryId, limit, offset]
  );
  return posts;
}

export async function getPostBySlug(tenantId, slug) {
  const [posts] = await dbPool.query(
    `SELECT * FROM posts 
     WHERE tenant_id = ? AND slug = ? AND status = 'published' 
     LIMIT 1`,
    [tenantId, slug]
  );
  return posts[0] || null;
}

export async function getPostContent(tenantId, postId) {
  const [content] = await dbPool.query(
    `SELECT * FROM post_content 
     WHERE tenant_id = ? AND post_id = ? 
     LIMIT 1`,
    [tenantId, postId]
  );
  return content[0] || null;
}

export async function getPostFAQs(tenantId, postId) {
  const [faqs] = await dbPool.query(
    `SELECT id, question, answer, sort_order 
     FROM post_faqs 
     WHERE tenant_id = ? AND post_id = ? 
     ORDER BY sort_order`,
    [tenantId, postId]
  );
  return faqs;
}

export async function getPostResources(tenantId, postId) {
  const [resources] = await dbPool.query(
    `SELECT id, resource_type, title, description, url, file_url, sort_order 
     FROM post_resources 
     WHERE tenant_id = ? AND post_id = ? 
     ORDER BY resource_type, sort_order`,
    [tenantId, postId]
  );
  return resources;
}

export async function getPostMedia(tenantId, postId) {
  const [media] = await dbPool.query(
    `SELECT pm.id, pm.usage_type, m.file_name, m.mime_type, m.storage_path, m.alt_text, m.caption 
     FROM post_media pm
     JOIN media m ON pm.media_id = m.id
     WHERE pm.tenant_id = ? AND pm.post_id = ? 
     ORDER BY pm.sort_order`,
    [tenantId, postId]
  );
  return media;
}

export async function getPostSEO(tenantId, postId) {
  const [seo] = await dbPool.query(
    `SELECT seo_title, meta_description, canonical_url, og_title, og_description, og_image_url, robots 
     FROM post_seo 
     WHERE tenant_id = ? AND post_id = ? 
     LIMIT 1`,
    [tenantId, postId]
  );
  return seo[0] || null;
}

// ============================================================================
// RECRUITMENT QUERIES
// ============================================================================

export async function getRecruitmentBySlug(tenantId, slug) {
  const [recruitments] = await dbPool.query(
    `SELECT r.* FROM recruitments r
     WHERE r.tenant_id = ? AND r.recruitment_name = ? AND r.status = 'published' 
     LIMIT 1`,
    [tenantId, slug]
  );
  return recruitments[0] || null;
}

export async function getRecruitmentsByPost(tenantId, postId) {
  const [recruitments] = await dbPool.query(
    `SELECT r.id, r.recruitment_name, r.recruitment_number, r.vacancy_count, 
            r.start_date, r.last_date, r.application_fee, r.exam_date, 
            r.admit_card_date, r.result_date, r.notification_pdf_url, r.apply_url, 
            r.official_website, pr.sort_order
     FROM recruitments r
     JOIN post_recruitments pr ON r.id = pr.recruitment_id
     WHERE pr.tenant_id = ? AND pr.post_id = ? AND r.status = 'published'
     ORDER BY pr.sort_order`,
    [tenantId, postId]
  );
  return recruitments;
}

export async function getRecruitmentOrganization(tenantId, organizationId) {
  const [organizations] = await dbPool.query(
    `SELECT name, organization_type, website, official_recruitment_url
     FROM organizations
     WHERE tenant_id = ? AND id = ? 
     LIMIT 1`,
    [tenantId, organizationId]
  );
  return organizations[0] || null;
}

export async function getRecruitmentState(tenantId, stateId) {
  const [states] = await dbPool.query(
    `SELECT name, code
     FROM states
     WHERE tenant_id = ? AND id = ? 
     LIMIT 1`,
    [tenantId, stateId]
  );
  return states[0] || null;
}

// ============================================================================
// SITE SETTINGS & PAGES
// ============================================================================

export async function getSiteSettings(tenantId) {
  const [settings] = await dbPool.query(
    `SELECT site_name, site_tagline, site_description, logo_url, mobile_logo_url, 
            favicon_url, website_url, contact_email, contact_phone, copyright_text, default_language
     FROM site_settings 
     WHERE tenant_id = ? AND status = 'published' 
     LIMIT 1`,
    [tenantId]
  );
  return settings[0] || null;
}

export async function getThemeSettings(tenantId) {
  const [theme] = await dbPool.query(
    `SELECT primary_color, secondary_color, accent_color, header_bg, header_text,
            black_category_bg, black_category_text, active_category_color,
            sidebar_bg, sidebar_text, sidebar_active_color,
            button_bg, button_text, link_color, footer_bg, footer_text,
            page_bg, card_bg, border_color
     FROM theme_settings 
     WHERE tenant_id = ? AND is_active = 1 
     LIMIT 1`,
    [tenantId]
  );
  return theme[0] || null;
}

export async function getPageBySlug(tenantId, slug) {
  const [pages] = await dbPool.query(
    `SELECT id, title, slug, content_html, seo_title, seo_description
     FROM pages 
     WHERE tenant_id = ? AND slug = ? AND status = 'published' 
     LIMIT 1`,
    [tenantId, slug]
  );
  return pages[0] || null;
}

export async function getMenuItems(tenantId, location) {
  const [items] = await dbPool.query(
    `SELECT m.id, m.name, mi.id as item_id, mi.label, mi.slug, mi.type, mi.url, 
            mi.page_id, mi.category_id, mi.is_external, mi.sort_order
     FROM menus m
     LEFT JOIN menu_items mi ON m.id = mi.menu_id AND mi.tenant_id = ?
     WHERE m.tenant_id = ? AND m.location = ? AND m.status = 'published'
     ORDER BY m.sort_order, mi.sort_order`,
    [tenantId, tenantId, location]
  );
  return items;
}
