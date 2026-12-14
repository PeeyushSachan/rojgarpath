import express from 'express';
import { authenticateAdmin } from '../middleware/auth.js';
import { loginUser } from '../services/authService.js';
import { dbPool } from '../db/pool.js';

const router = express.Router();

// ============================================================================
// AUTH ROUTES
// ============================================================================

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        ok: false,
        message: 'Email and password are required',
      });
    }

    const result = await loginUser(email, password, 1);

    if (!result.success) {
      return res.status(401).json({
        ok: false,
        message: result.message,
      });
    }

    res.json({
      ok: true,
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      ok: false,
      message: 'Login failed',
    });
  }
});

router.post('/logout', authenticateAdmin, (req, res) => {
  res.json({
    ok: true,
    message: 'Logged out successfully',
  });
});

router.get('/me', authenticateAdmin, async (req, res) => {
  try {
    const [users] = await dbPool.query(
      'SELECT id, email, first_name, last_name, role_id, tenant_id FROM users WHERE id = ? LIMIT 1',
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({
        ok: false,
        message: 'User not found',
      });
    }

    res.json({
      ok: true,
      user: users[0],
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      ok: false,
      message: 'Failed to fetch user',
    });
  }
});

// ============================================================================
// DASHBOARD STATS
// ============================================================================

router.get('/dashboard', authenticateAdmin, async (req, res) => {
  try {
    const tenantId = req.user.tenant_id;

    const [categories] = await dbPool.query(
      'SELECT COUNT(*) as count FROM categories WHERE tenant_id = ?',
      [tenantId]
    );

    const [groups] = await dbPool.query(
      'SELECT COUNT(*) as count FROM `groups` WHERE tenant_id = ?',
      [tenantId]
    );

    const [posts] = await dbPool.query(
      'SELECT COUNT(*) as count FROM posts WHERE tenant_id = ?',
      [tenantId]
    );

    const [postsPublished] = await dbPool.query(
      'SELECT COUNT(*) as count FROM posts WHERE tenant_id = ? AND publish_status = ?',
      [tenantId, 'published']
    );

    const [postsDraft] = await dbPool.query(
      'SELECT COUNT(*) as count FROM posts WHERE tenant_id = ? AND publish_status = ?',
      [tenantId, 'draft']
    );

    const [pages] = await dbPool.query(
      'SELECT COUNT(*) as count FROM pages WHERE tenant_id = ?',
      [tenantId]
    );

    const [media] = await dbPool.query(
      'SELECT COUNT(*) as count FROM media WHERE tenant_id = ?',
      [tenantId]
    );

    const [recruitments] = await dbPool.query(
      'SELECT COUNT(*) as count FROM recruitments WHERE tenant_id = ?',
      [tenantId]
    );

    res.json({
      ok: true,
      stats: {
        categories: categories[0].count,
        groups: groups[0].count,
        posts: posts[0].count,
        postsPublished: postsPublished[0].count,
        postsDraft: postsDraft[0].count,
        pages: pages[0].count,
        media: media[0].count,
        recruitments: recruitments[0].count,
      },
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      ok: false,
      message: 'Failed to fetch dashboard stats',
    });
  }
});

// ============================================================================
// CATEGORIES CRUD
// ============================================================================

router.get('/categories', authenticateAdmin, async (req, res) => {
  try {
    const tenantId = req.user.tenant_id;
    const [categories] = await dbPool.query(
      'SELECT * FROM categories WHERE tenant_id = ? ORDER BY sort_order',
      [tenantId]
    );
    res.json({
      ok: true,
      data: categories,
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ ok: false, message: 'Failed to fetch categories' });
  }
});

router.post('/categories', authenticateAdmin, async (req, res) => {
  try {
    const { name, slug, tagline, description, icon, sort_order } = req.body;
    const tenantId = req.user.tenant_id;

    if (!name || !slug) {
      return res.status(400).json({ ok: false, message: 'Name and slug are required' });
    }

    const [result] = await dbPool.query(
      'INSERT INTO categories (tenant_id, name, slug, tagline, description, icon, sort_order, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [tenantId, name, slug, tagline || null, description || null, icon || null, sort_order || 0, 'published']
    );

    res.json({
      ok: true,
      id: result.insertId,
      message: 'Category created',
    });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ ok: false, message: 'Failed to create category' });
  }
});

router.put('/categories/:id', authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, tagline, description, icon, sort_order, status } = req.body;
    const tenantId = req.user.tenant_id;

    await dbPool.query(
      'UPDATE categories SET name = ?, slug = ?, tagline = ?, description = ?, icon = ?, sort_order = ?, status = ? WHERE id = ? AND tenant_id = ?',
      [name, slug, tagline || null, description || null, icon || null, sort_order, status, id, tenantId]
    );

    res.json({ ok: true, message: 'Category updated' });
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({ ok: false, message: 'Failed to update category' });
  }
});

router.delete('/categories/:id', authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const tenantId = req.user.tenant_id;

    await dbPool.query('DELETE FROM categories WHERE id = ? AND tenant_id = ?', [id, tenantId]);

    res.json({ ok: true, message: 'Category deleted' });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({ ok: false, message: 'Failed to delete category' });
  }
});

// ============================================================================
// POSTS CRUD
// ============================================================================

router.get('/posts', authenticateAdmin, async (req, res) => {
  try {
    const tenantId = req.user.tenant_id;
    const [posts] = await dbPool.query(
      'SELECT * FROM posts WHERE tenant_id = ? ORDER BY created_at DESC LIMIT 100',
      [tenantId]
    );
    res.json({ ok: true, data: posts });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ ok: false, message: 'Failed to fetch posts' });
  }
});

router.post('/posts', authenticateAdmin, async (req, res) => {
  try {
    const { title, slug, category_id, group_id, short_summary, publish_status } = req.body;
    const tenantId = req.user.tenant_id;

    if (!title || !slug || !category_id) {
      return res.status(400).json({ ok: false, message: 'Title, slug, and category_id are required' });
    }

    const [result] = await dbPool.query(
      'INSERT INTO posts (tenant_id, category_id, group_id, title, slug, short_summary, status, publish_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [tenantId, category_id, group_id || null, title, slug, short_summary || null, 'published', publish_status || 'draft']
    );

    res.json({
      ok: true,
      id: result.insertId,
      message: 'Post created',
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ ok: false, message: 'Failed to create post' });
  }
});

router.put('/posts/:id', authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, slug, category_id, group_id, short_summary, publish_status } = req.body;
    const tenantId = req.user.tenant_id;

    await dbPool.query(
      'UPDATE posts SET title = ?, slug = ?, category_id = ?, group_id = ?, short_summary = ?, publish_status = ? WHERE id = ? AND tenant_id = ?',
      [title, slug, category_id, group_id || null, short_summary || null, publish_status, id, tenantId]
    );

    res.json({ ok: true, message: 'Post updated' });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ ok: false, message: 'Failed to update post' });
  }
});

router.delete('/posts/:id', authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const tenantId = req.user.tenant_id;

    await dbPool.query('DELETE FROM posts WHERE id = ? AND tenant_id = ?', [id, tenantId]);

    res.json({ ok: true, message: 'Post deleted' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ ok: false, message: 'Failed to delete post' });
  }
});

// ============================================================================
// SITE SETTINGS
// ============================================================================

router.get('/site-settings', authenticateAdmin, async (req, res) => {
  try {
    const tenantId = req.user.tenant_id;
    const [settings] = await dbPool.query(
      'SELECT * FROM site_settings WHERE tenant_id = ? LIMIT 1',
      [tenantId]
    );
    res.json({ ok: true, data: settings.length > 0 ? settings[0] : {} });
  } catch (error) {
    console.error('Get site settings error:', error);
    res.status(500).json({ ok: false, message: 'Failed to fetch site settings' });
  }
});

router.put('/site-settings', authenticateAdmin, async (req, res) => {
  try {
    const { site_name, site_tagline, site_description } = req.body;
    const tenantId = req.user.tenant_id;

    const [existing] = await dbPool.query(
      'SELECT id FROM site_settings WHERE tenant_id = ?',
      [tenantId]
    );

    if (existing.length > 0) {
      await dbPool.query(
        'UPDATE site_settings SET site_name = ?, site_tagline = ?, site_description = ? WHERE tenant_id = ?',
        [site_name, site_tagline, site_description, tenantId]
      );
    } else {
      await dbPool.query(
        'INSERT INTO site_settings (tenant_id, site_name, site_tagline, site_description, status) VALUES (?, ?, ?, ?, ?)',
        [tenantId, site_name, site_tagline, site_description, 'published']
      );
    }

    res.json({ ok: true, message: 'Site settings updated' });
  } catch (error) {
    console.error('Update site settings error:', error);
    res.status(500).json({ ok: false, message: 'Failed to update site settings' });
  }
});

export default router;
