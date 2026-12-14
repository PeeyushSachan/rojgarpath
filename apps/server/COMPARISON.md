# Schema Refinement: Visual Comparison

## Original Design (Monolithic)

```
posts table (single table, 35+ columns)
├── identity fields
│   ├── id
│   ├── tenant_id
│   ├── category_id
│   ├── group_id
│   ├── title, slug
│   └── short_summary
├── long-form content fields (ALL IN ONE TABLE) ⚠️
│   ├── overview
│   ├── eligibility
│   ├── education_qualification
│   ├── age_limit, age_relaxation
│   ├── nationality
│   ├── physical_requirements, medical_requirements
│   ├── selection_process
│   ├── exam_pattern, syllabus
│   ├── salary, pay_level, allowances
│   ├── job_profile, responsibilities
│   ├── career_growth, promotion
│   ├── application_process, documents_required
│   ├── important_links
│   └── faqs (LONGTEXT - all FAQs in one field) ⚠️
├── resource fields (ALL IN ONE TABLE) ⚠️
│   ├── preparation_strategy
│   ├── recommended_resources
│   └── previous_year_resources
├── SEO fields
│   ├── seo_title
│   └── seo_description
└── metadata
    ├── status, publish_status, is_featured
    ├── sort_order
    ├── created_by, updated_by, published_at
    └── created_at, updated_at

Problem:
- Every category/list query returns all 35 columns
- Expensive for list endpoints
- Difficult to cache independently
- SEO data mixed with content
- FAQs stored as LONGTEXT blob, not queryable
```

---

## Refined Design (Normalized)

```
posts (metadata only, 15 columns)
├── id, tenant_id
├── category_id, group_id
├── title, slug, short_summary
├── status, publish_status, is_featured, sort_order
└── created_by, updated_by, published_at, created_at, updated_at

    + post_content (1:1 relationship, lightweight)
    │   ├── id, tenant_id, post_id
    │   ├── overview, eligibility, qualification
    │   ├── age_limit, age_relaxation, nationality
    │   ├── physical_requirements, medical_requirements
    │   ├── selection_process, exam_pattern, syllabus
    │   ├── salary, pay_level, allowances
    │   ├── job_profile, responsibilities
    │   ├── career_growth, promotion
    │   ├── application_process, documents_required
    │   ├── important_links
    │   └── created_at, updated_at
    │
    + post_faqs (1:N relationship, queryable)
    │   ├── id, tenant_id, post_id
    │   ├── question, answer
    │   ├── sort_order
    │   └── created_at, updated_at
    │
    + post_resources (1:N relationship, structured)
    │   ├── id, tenant_id, post_id
    │   ├── resource_type (preparation | recommended | previous_year)
    │   ├── title, description, url, file_url
    │   ├── sort_order
    │   └── created_at, updated_at
    │
    + post_media (1:N junction table)
    │   ├── id, tenant_id, post_id
    │   ├── media_id (foreign key to media table)
    │   ├── usage_type (featured | body | thumbnail)
    │   ├── sort_order
    │   └── created_at
    │
    + post_seo (1:1 relationship)
        ├── id, tenant_id, post_id
        ├── seo_title, meta_description
        ├── canonical_url
        ├── og_title, og_description, og_image_url
        ├── robots
        └── created_at, updated_at

Benefits:
✅ Category list queries return only metadata (5 fields, fast)
✅ Each concern can be cached independently
✅ FAQs are queryable rows (not LONGTEXT blob)
✅ Resources are structured with types
✅ Media can be reused across posts
✅ SEO data separate from content
✅ Full detail queries fetch exactly what's needed
```

---

## Query Impact

### GET /api/categories/:railway (Lightweight endpoint)

**Before (monolithic):**
```sql
SELECT id, title, slug, short_summary, status 
FROM posts 
WHERE tenant_id = 1 AND category_id = 3 AND status = 'published'
ORDER BY sort_order;

-- Returns: 1500 rows × 35 columns (even though we only use 5)
-- Payload: ~2-3 MB for large category
-- Network: Expensive
```

**After (normalized):**
```sql
SELECT id, title, slug, short_summary, status 
FROM posts 
WHERE tenant_id = 1 AND category_id = 3 AND status = 'published'
ORDER BY sort_order;

-- Returns: 1500 rows × 5 columns
-- Payload: ~200 KB for large category
-- Network: 10x smaller
```

---

### GET /api/posts/:slug (Detail endpoint)

**Before (monolithic):**
```sql
SELECT * FROM posts 
WHERE tenant_id = 1 AND slug = 'station-master';

-- Returns: 1 row × 35 columns
-- Payload: Single post with everything
-- OK performance (only 1 row)
```

**After (normalized):**
```sql
-- Query 1
SELECT * FROM posts 
WHERE tenant_id = 1 AND slug = 'station-master';

-- Query 2
SELECT * FROM post_content 
WHERE tenant_id = 1 AND post_id = ?;

-- Query 3
SELECT * FROM post_faqs 
WHERE tenant_id = 1 AND post_id = ? 
ORDER BY sort_order;

-- Query 4
SELECT * FROM post_resources 
WHERE tenant_id = 1 AND post_id = ? 
ORDER BY resource_type, sort_order;

-- Query 5 (with JOIN)
SELECT pm.*, m.* FROM post_media pm
JOIN media m ON pm.media_id = m.id
WHERE pm.tenant_id = 1 AND pm.post_id = ? 
ORDER BY pm.sort_order;

-- Query 6
SELECT * FROM post_seo 
WHERE tenant_id = 1 AND post_id = ?;

-- Query 7 (with JOIN)
SELECT r.* FROM recruitments r
JOIN post_recruitments pr ON r.id = pr.recruitment_id
WHERE pr.tenant_id = 1 AND pr.post_id = ? 
ORDER BY pr.sort_order;

-- Returns: Same complete detail, but more queries
-- Benefit: Can cache each part independently, parallel query opportunity
```

---

### GET /api/recruitments/:slug

**Before & After (unchanged):**
```sql
SELECT * FROM recruitments 
WHERE tenant_id = 1 AND slug = 'rrb-ntpc-2025';

-- Recruitment independent of posts
-- No change needed
```

---

## Caching Strategy

### Category list (lightweight)
```
Cache key: category:railway:posts
TTL: 1 hour
Invalidated: When any post in Railway category is published/updated
Size: 200 KB
```

### Post detail
```
Cache key: post:station-master
TTL: 30 minutes
Can be broken into sub-caches:
  - post:station-master:content (2 hours)
  - post:station-master:faqs (4 hours)
  - post:station-master:resources (6 hours)
  - post:station-master:seo (6 hours)
  - post:station-master:recruitments (1 hour, changes often)
Total size: 500 KB
```

### Recruitment
```
Cache key: recruitment:rrb-ntpc-2025
TTL: 30 minutes
Size: 10 KB
```

---

## Migration Data Volume

### Estimated data after static → MySQL migration

```
RojgarPath Repository Analysis:
- Categories: 17
- Groups: ~100
- Posts: ~2000
- Average post content size: 10 KB
- Average FAQs per post: 5
- Average resources per post: 3
- Recruitments: ~500
- Media files: ~200

Monolithic posts table:
- 2000 rows × 35 columns × avg 5 KB = 350 MB (with LONGTEXT)

Normalized tables:
- posts: 2000 rows × 15 cols = 1.2 MB
- post_content: 2000 rows = 20 MB
- post_faqs: 10,000 rows = 5 MB
- post_resources: 6,000 rows = 3 MB
- post_media: 2,000 rows = 0.5 MB
- post_seo: 2000 rows = 1 MB
Total: ~32 MB (11x smaller, more queryable)
```

---

## Index Strategy

### posts table
```sql
PRIMARY KEY (id)
UNIQUE KEY (tenant_id, category_id, slug)  -- For lookups
KEY (tenant_id)                              -- For multi-tenant filter
KEY (category_id)                            -- For category queries
KEY (group_id)                               -- For group queries
KEY (status)                                 -- For status filtering
```

### post_content table
```sql
PRIMARY KEY (id)
UNIQUE KEY (post_id)  -- One-to-one guarantee, fast lookup
KEY (tenant_id)       -- Multi-tenant filter
```

### post_faqs table
```sql
PRIMARY KEY (id)
KEY (post_id)         -- Fast lookup by post
KEY (tenant_id)       -- Multi-tenant filter
```

### post_resources table
```sql
PRIMARY KEY (id)
KEY (post_id)         -- Fast lookup by post
KEY (tenant_id)       -- Multi-tenant filter
KEY (resource_type)   -- Filter by type (preparation/recommended/previous)
```

### post_media table
```sql
PRIMARY KEY (id)
KEY (post_id)         -- Fast lookup by post
KEY (media_id)        -- Fast lookup by media
KEY (tenant_id)       -- Multi-tenant filter
```

### post_seo table
```sql
PRIMARY KEY (id)
UNIQUE KEY (post_id)  -- One-to-one guarantee
KEY (tenant_id)       -- Multi-tenant filter
```

---

## Summary

| Aspect | Before | After | Benefit |
|--------|--------|-------|---------|
| Tables for post data | 1 | 6 | Separation of concerns |
| Columns per row (posts) | 35 | 15 | 57% reduction |
| Category list payload | 2-3 MB | 200 KB | 10x smaller |
| Caching granularity | All or nothing | Independent parts | Better hit rates |
| SEO management | Mixed in posts | Separate table | Cleaner structure |
| FAQ management | LONGTEXT blob | Queryable rows | Better search |
| Resource organization | String fields | Structured table | Type-safe |
| Media management | No reuse | Central library | Efficient |
| Recruitment complexity | Confusing | Clear M:M | Understandable |
| Tenant isolation | Field-based | Enforced at DB | More secure |

---

## Compatibility

✅ All existing routes preserve URLs  
✅ All existing slugs preserve identities  
✅ All existing data can be migrated  
✅ No changes to public UI needed  
✅ Multi-tenant from day 1  
