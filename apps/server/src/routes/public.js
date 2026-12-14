import { Router } from 'express';
import * as postService from '../services/postService.js';

const router = Router();

const TENANT_ID = 1; // Default tenant (RojgarPath)

// ============================================================================
// SITE & THEME
// ============================================================================

router.get('/site', async (_req, res, next) => {
  try {
    const settings = await postService.getSiteSettings(TENANT_ID);
    const theme = await postService.getThemeSettings(TENANT_ID);

    res.json({
      ok: true,
      data: {
        site: settings || {
          site_name: 'RojgarPath',
          site_tagline: 'Government Job Updates',
        },
        theme: theme || {},
      },
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// CATEGORIES
// ============================================================================

router.get('/categories', async (_req, res, next) => {
  try {
    const categories = await postService.getCategoriesByTenant(TENANT_ID);

    res.json({
      ok: true,
      data: {
        categories,
      },
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// CATEGORY DETAIL + GROUPS + POSTS (METADATA ONLY)
// ============================================================================

router.get('/categories/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;

    // Get category
    const category = await postService.getCategoryBySlug(TENANT_ID, slug);
    if (!category) {
      return res.status(404).json({
        ok: false,
        message: 'Category not found',
      });
    }

    // Get groups
    const groups = await postService.getGroupsByCategory(TENANT_ID, category.id);

    // Get posts (metadata only)
    const posts = await postService.getPostsByCategory(TENANT_ID, category.id);

    res.json({
      ok: true,
      data: {
        category,
        groups,
        posts,
      },
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// POST DETAIL (FULL CONTENT)
// ============================================================================

router.get('/posts/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;

    // Get post metadata
    const post = await postService.getPostBySlug(TENANT_ID, slug);
    if (!post) {
      return res.status(404).json({
        ok: false,
        message: 'Post not found',
      });
    }

    // Get post content (domain-specific fields)
    const content = await postService.getPostContent(TENANT_ID, post.id);

    // Get FAQs
    const faqs = await postService.getPostFAQs(TENANT_ID, post.id);

    // Get resources
    const resources = await postService.getPostResources(TENANT_ID, post.id);

    // Get media
    const media = await postService.getPostMedia(TENANT_ID, post.id);

    // Get SEO metadata
    const seo = await postService.getPostSEO(TENANT_ID, post.id);

    // Get recruitments
    const recruitments = await postService.getRecruitmentsByPost(TENANT_ID, post.id);

    res.json({
      ok: true,
      data: {
        post: {
          id: post.id,
          title: post.title,
          slug: post.slug,
          short_summary: post.short_summary,
          status: post.status,
          is_featured: post.is_featured,
        },
        content: content || {},
        faqs,
        resources,
        media,
        seo: seo || {},
        recruitments,
      },
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// RECRUITMENTS
// ============================================================================

router.get('/recruitments/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;

    // Get recruitment
    const recruitment = await postService.getRecruitmentBySlug(TENANT_ID, slug);
    if (!recruitment) {
      return res.status(404).json({
        ok: false,
        message: 'Recruitment not found',
      });
    }

    // Get organization details
    let organization = null;
    if (recruitment.organization_id) {
      organization = await postService.getRecruitmentOrganization(TENANT_ID, recruitment.organization_id);
    }

    // Get state details
    let state = null;
    if (recruitment.state_id) {
      state = await postService.getRecruitmentState(TENANT_ID, recruitment.state_id);
    }

    res.json({
      ok: true,
      data: {
        id: recruitment.id,
        recruitment_name: recruitment.recruitment_name,
        recruitment_number: recruitment.recruitment_number,
        vacancy_count: recruitment.vacancy_count,
        start_date: recruitment.start_date,
        last_date: recruitment.last_date,
        application_fee: recruitment.application_fee,
        exam_date: recruitment.exam_date,
        admit_card_date: recruitment.admit_card_date,
        result_date: recruitment.result_date,
        notification_pdf_url: recruitment.notification_pdf_url,
        apply_url: recruitment.apply_url,
        official_website: recruitment.official_website,
        organization,
        state,
      },
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// PAGES
// ============================================================================

router.get('/pages/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;

    const page = await postService.getPageBySlug(TENANT_ID, slug);
    if (!page) {
      return res.status(404).json({
        ok: false,
        message: 'Page not found',
      });
    }

    res.json({
      ok: true,
      data: page,
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// MENUS
// ============================================================================

router.get('/menus/:location', async (req, res, next) => {
  try {
    const { location } = req.params;
    const items = await postService.getMenuItems(TENANT_ID, location);

    res.json({
      ok: true,
      data: {
        location,
        items,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
