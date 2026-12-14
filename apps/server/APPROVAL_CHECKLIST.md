# Schema Refinement Summary & Approval Request

## Status
✅ Schema refined and normalized  
⏸️ Awaiting approval before implementation  

---

## What Changed from Original Proposal

### 1. Posts table split into 6 tables

| Original | New Structure |
|----------|---------------|
| 1 `posts` table (30+ columns) | `posts` (metadata only) |
| All content in posts | + `post_content` (1:1 long-form) |
| | + `post_faqs` (1:N) |
| | + `post_resources` (1:N) |
| | + `post_media` (1:N junction) |
| | + `post_seo` (1:1) |

### 2. API payload reduction

**GET /api/categories/:slug (lightweight)**
- Before: Would return all post fields
- After: Returns id, title, slug, short_summary only
- Size reduction: ~80% for category pages

**GET /api/posts/:slug (full detail)**
- Returns complete post with all related data in one response
- Size: Full payload, but only fetched on detail page

### 3. Recruitment relationships clarified

- `recruitments` table remains independent
- `post_recruitments` junction table now tracks many-to-many relationships
- Supports: Station Master → RRB NTPC 2025, 2026, 2027 (different cycles)
- Flexible for future recruitment-specific overrides

### 4. Multi-tenant enforcement

- All new tables include `tenant_id` as first field
- Every query filters by tenant_id at database level
- No frontend-only filtering
- White-label ready

---

## Key Design Decisions

### ✅ Posts table (metadata only)

**Columns:**
- id, tenant_id, category_id, group_id
- title, slug, short_summary
- status, publish_status, is_featured, sort_order
- created_by, updated_by, published_at, created_at, updated_at

**Why minimal:**
- Fast queries for category/list endpoints
- No need to fetch full post when listing
- Indexes on tenant_id, category_id, slug ensure fast lookups

---

### ✅ Post content separation

**post_content table (1:1 with posts):**
- Stores: overview, eligibility, qualification, age, salary, job profile, etc.
- Fetched only when GET /api/posts/:slug is called
- Query: `SELECT * FROM post_content WHERE post_id = ?`

**post_faqs table (1:N):**
- Each FAQ is a separate row
- Sort order preserved
- Query: `SELECT * FROM post_faqs WHERE post_id = ? ORDER BY sort_order`

**post_resources table (1:N):**
- Supports 3 types: preparation, recommended, previous_year
- Includes title, description, url, file_url
- Query: `SELECT * FROM post_resources WHERE post_id = ? ORDER BY resource_type, sort_order`

**post_media table (1:N junction):**
- Links posts to media library
- Usage types: featured, body, thumbnail
- Allows images/PDFs to be managed centrally and reused
- Query joins with media table to get file details

**post_seo table (1:1 with posts):**
- SEO title, meta description, canonical URL
- OG tags for social sharing
- Robots directive
- Query: `SELECT * FROM post_seo WHERE post_id = ?`

---

### ✅ Recruitment architecture

**recruitments table:**
- Independent entity (not tied to posts initially)
- Fields: name, number, organization, state, dates, vacancy count, URLs
- Can exist without any posts attached

**post_recruitments junction table:**
- Links a post to recruitment cycles
- Example: Station Master post linked to 3 RRB NTPC recruitment cycles
- Sort order allows ordering of recruits within a post
- Future extension: can add recruitment-specific overrides if needed

**Queries:**
```sql
-- Get all recruitments for a post
SELECT r.* FROM recruitments r
JOIN post_recruitments pr ON r.id = pr.recruitment_id
WHERE pr.tenant_id = ? AND pr.post_id = ?
ORDER BY pr.sort_order;

-- Get all posts for a recruitment
SELECT p.* FROM posts p
JOIN post_recruitments pr ON p.id = pr.post_id
WHERE pr.tenant_id = ? AND pr.recruitment_id = ?;
```

---

## API Contracts (Unchanged Behavior)

### GET /api/categories/:slug
**Returns:** Lightweight metadata only

```json
{
  "category": { id, name, slug, tagline, icon },
  "groups": [{ id, name, slug }],
  "posts": [{ id, title, slug, short_summary }]
}
```

**Database query:** 1 category + 1 category → groups + 1 posts with metadata only

---

### GET /api/posts/:slug
**Returns:** Complete post detail

```json
{
  "post": { id, title, slug, short_summary, status },
  "content": { overview, eligibility, salary, job_profile, ... },
  "faqs": [{ question, answer }],
  "resources": [{ resource_type, title, url, file_url }],
  "media": [{ file_name, storage_path, usage_type }],
  "seo": { seo_title, meta_description, og_image_url },
  "recruitments": [{ recruitment_name, vacancy_count, last_date, apply_url }]
}
```

**Database queries:**
1. SELECT from posts WHERE slug = ?
2. SELECT from post_content WHERE post_id = ?
3. SELECT from post_faqs WHERE post_id = ?
4. SELECT from post_resources WHERE post_id = ?
5. SELECT from post_media + media WHERE post_id = ?
6. SELECT from post_seo WHERE post_id = ?
7. SELECT from post_recruitments + recruitments WHERE post_id = ?

---

### GET /api/recruitments/:slug
**Returns:** Recruitment-specific data only

```json
{
  "recruitment_name": "RRB NTPC 2025",
  "recruitment_number": "123/2025",
  "organization": { name, website },
  "vacancy_count": 1500,
  "last_date": "2025-03-31",
  "application_fee": "₹500",
  "exam_date": "2025-06-15",
  "notification_pdf_url": "...",
  "apply_url": "..."
}
```

---

## Performance Characteristics

| Operation | Query Count | Cache-friendly |
|-----------|------------|-----------------|
| List categories | 1 | Yes (stable) |
| Get category with posts | 3 | Yes (posts change less) |
| Get full post detail | 7 | Yes (separate tables, independent TTLs) |
| Get recruitment | 1 | Yes (independent) |
| Update post title only | 1 (posts table) | Can invalidate post detail cache only |
| Update post content only | 1 (post_content table) | Can invalidate content cache, keep metadata |

---

## Multi-tenant Isolation (Server-enforced)

Every database query includes tenant_id filter:

```javascript
// Example: Get posts for a category
async function getPostsByCategory(tenantId, categoryId, slug) {
  const [posts] = await db.query(
    'SELECT * FROM posts WHERE tenant_id = ? AND category_id = ? AND slug = ?',
    [tenantId, categoryId, slug]
  );
  return posts;
}
```

**No frontend-only filtering.** Tenant_id must be enforced at database level.

---

## Preserved Behavior

✅ Public website URLs remain unchanged  
✅ All existing routes work: /jobs/:category/:post  
✅ Current site logic (CategoryPage, HomePage) can connect to API without changes  
✅ Search, navigation, header/footer unchanged  
✅ Sidebar filtering unchanged  
✅ All existing slugs preserved during migration  

---

## Migration from Static Data (Future)

When ready to migrate from jobs.js/governmentData.js:

1. For each category in governmentData.js:
   - Insert into categories table
   
2. For each group within category:
   - Insert into groups table
   
3. For each post:
   - Insert into posts table (id, title, slug, short_summary, status='published')
   - Insert into post_content table with all long-form fields
   - Insert into post_faqs table for each FAQ
   - Insert into post_resources table for each resource
   - Insert into post_seo table with SEO metadata
   
4. For each recruitment:
   - Insert into recruitments table
   - Insert into organizations table if new
   - Insert into states table if new
   - Insert into post_recruitments junction table
   
5. Validation:
   - All slugs match original
   - All URLs still work
   - No duplicate posts
   - All recruitments linked correctly

---

## What's NOT Changing

- Public website design
- Public website routes
- Public website components
- Static data files (jobs.js, governmentData.js) remain temporarily
- No admin panel implemented yet
- No user authentication implemented yet
- No CMS UI built yet

---

## Files Ready for Review

1. [SCHEMA_REFINEMENT.md](SCHEMA_REFINEMENT.md) - Detailed schema design with ERD and API contracts
2. [src/db/schema.sql](src/db/schema.sql) - SQL DDL with all normalized tables
3. [src/config.js](src/config.js) - Database configuration
4. [src/db/pool.js](src/db/pool.js) - Connection pooling

---

## Approval Checklist

### Before proceeding with implementation, please confirm:

- [ ] Schema normalization (posts split into 6 tables) is acceptable
- [ ] Lightweight metadata-first API design is confirmed
- [ ] Recruitment → post relationship is clear
- [ ] Multi-tenant enforcement at DB level is understood
- [ ] Migration strategy makes sense
- [ ] No changes to public UI/routes are needed
- [ ] Ready to proceed with schema creation and seeding

---

## Next Steps After Approval

1. **Database setup**
   - Execute schema.sql on MySQL
   - Create seed data for default tenant (RojgarPath)
   - Add default categories/organizations/states

2. **Authentication & roles**
   - Implement JWT token generation
   - Implement role-based access control
   - Create default admin user

3. **Public API implementation**
   - Build GET /api/categories/:slug endpoint
   - Build GET /api/posts/:slug endpoint
   - Build GET /api/recruitments/:slug endpoint
   - Add response validation and error handling

4. **Admin API implementation**
   - POST/PUT/DELETE for categories, groups, posts
   - Media upload and management
   - Recruitment management

5. **Frontend integration**
   - Update CategoryPage to fetch from API
   - Update HomePage to fetch from API
   - Keep all existing UI unchanged

---

## Questions or concerns?

Please review the schema design and confirm the changes meet your requirements.

Once approved, I will proceed with:
1. Schema creation
2. Seed data
3. API implementation
4. Public frontend integration

All without modifying the existing public website.
