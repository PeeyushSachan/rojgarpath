# RojgarPath CMS Schema Refinement

## Overview

The schema has been normalized to separate post metadata from content, enabling:
- Lightweight category/post list responses for fast browsing
- On-demand full post detail fetch
- Flexible recruitment cycles per post
- Proper multi-tenant isolation

---

## Key Changes

### 1. Posts table normalized

**Before:**
- Single `posts` table with 30+ columns including all long-form content

**After:**
- `posts` = metadata only (identity, relationships, status, ordering)
- `post_content` = long-form body content (1:1 relationship)
- `post_faqs` = FAQs collection (1:N)
- `post_resources` = preparation/previous-year resources (1:N)
- `post_media` = image/PDF/document relationships (1:N)
- `post_seo` = SEO metadata (1:1)

### 2. Recruitment relationships clarified

- Recruitment remains independent entity
- `post_recruitments` junction table connects posts to recruitment cycles
- Supports multiple recruitment cycles per post
- Example: Station Master → RRB NTPC 2025, 2026, 2027 (different recruitments)

### 3. API contract preserved

- **GET /api/categories/:slug** → category + groups + posts metadata only (no content)
- **GET /api/posts/:slug** → full detail (post + content + FAQs + resources + media + SEO)
- **GET /api/recruitments/:slug** → recruitment-specific data only

### 4. Multi-tenant isolation

- All tables include `tenant_id`
- Server-side queries filter by tenant_id
- No frontend-only filtering

---

## Updated ERD

```mermaid
erDiagram
  TENANTS ||--o{ CATEGORIES : owns
  TENANTS ||--o{ GROUPS : owns
  TENANTS ||--o{ POSTS : owns
  TENANTS ||--o{ POST_CONTENT : owns
  TENANTS ||--o{ POST_FAQS : owns
  TENANTS ||--o{ POST_RESOURCES : owns
  TENANTS ||--o{ POST_MEDIA : owns
  TENANTS ||--o{ POST_SEO : owns
  TENANTS ||--o{ POST_RECRUITMENTS : owns
  TENANTS ||--o{ RECRUITMENTS : owns
  TENANTS ||--o{ ORGANIZATIONS : owns
  TENANTS ||--o{ STATES : owns
  TENANTS ||--o{ MEDIA : owns
  TENANTS ||--o{ PAGES : owns
  TENANTS ||--o{ MENUS : owns
  TENANTS ||--o{ MENU_ITEMS : owns
  TENANTS ||--o{ USERS : owns
  TENANTS ||--o{ ROLES : owns
  TENANTS ||--o{ SITE_SETTINGS : owns
  TENANTS ||--o{ THEME_SETTINGS : owns
  TENANTS ||--o{ SEO_META : owns
  TENANTS ||--o{ AUDIT_LOGS : owns
  TENANTS ||--o{ SITE_LABELS : owns

  CATEGORIES ||--o{ GROUPS : has
  GROUPS ||--o{ POSTS : has
  POSTS ||--|| POST_CONTENT : contains
  POSTS ||--o{ POST_FAQS : has
  POSTS ||--o{ POST_RESOURCES : has
  POSTS ||--o{ POST_MEDIA : has
  POSTS ||--|| POST_SEO : has
  POSTS ||--o{ POST_RECRUITMENTS : has
  POST_RECRUITMENTS ||--|| RECRUITMENTS : links
  RECRUITMENTS ||--o{ ORGANIZATIONS : listed_by
  RECRUITMENTS ||--o{ STATES : located_in
  MEDIA ||--o{ POST_MEDIA : used_in
  PAGES ||--o{ MENU_ITEMS : referenced_by
  CATEGORIES ||--o{ MENU_ITEMS : referenced_by
  USERS ||--o{ ROLES : has
  ROLES ||--o{ POSTS : created_by
  ROLES ||--o{ POSTS : updated_by
```

---

## Core Tables (Unchanged)

### tenants
- id, name, slug, status, domain, created_at, updated_at

### site_settings
- id, tenant_id, site_name, tagline, description, logo_url, etc.

### theme_settings
- id, tenant_id, primary_color, secondary_color, ... all color variables

### roles
- id, tenant_id, name, slug, permissions_json

### users
- id, tenant_id, name, email, password_hash, role_id, status, last_login_at

### categories
- id, tenant_id, name, slug, tagline, description, icon, status, sort_order, is_featured

### groups
- id, tenant_id, category_id, name, slug, description, status, sort_order

---

## Normalized Content Tables (NEW)

### posts
**Purpose:** Post metadata and relationships only

```sql
CREATE TABLE posts (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tenant_id BIGINT UNSIGNED NOT NULL,
  category_id BIGINT UNSIGNED NOT NULL,
  group_id BIGINT UNSIGNED NULL,
  title VARCHAR(220) NOT NULL,
  slug VARCHAR(220) NOT NULL,
  short_summary VARCHAR(500) NULL,
  status ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'draft',
  publish_status ENUM('draft', 'scheduled', 'published') NOT NULL DEFAULT 'draft',
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  created_by BIGINT UNSIGNED NULL,
  updated_by BIGINT UNSIGNED NULL,
  published_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_posts_tenant_category_slug (tenant_id, category_id, slug),
  KEY idx_posts_category_id (category_id),
  KEY idx_posts_group_id (group_id),
  KEY idx_posts_tenant_id (tenant_id),
  CONSTRAINT fk_posts_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
  CONSTRAINT fk_posts_group FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE SET NULL,
  CONSTRAINT fk_posts_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_posts_created_by FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_posts_updated_by FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Query for GET /api/categories/:slug**
```sql
SELECT id, title, slug, short_summary, status FROM posts 
WHERE tenant_id = ? AND category_id = ? AND status = 'published'
ORDER BY sort_order, title;
```

---

### post_content
**Purpose:** Long-form body content (1:1 with posts)

Fetched only when GET /api/posts/:slug is called

```sql
CREATE TABLE post_content (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tenant_id BIGINT UNSIGNED NOT NULL,
  post_id BIGINT UNSIGNED NOT NULL,
  overview LONGTEXT NULL,
  eligibility LONGTEXT NULL,
  education_qualification LONGTEXT NULL,
  age_limit LONGTEXT NULL,
  age_relaxation LONGTEXT NULL,
  nationality LONGTEXT NULL,
  physical_requirements LONGTEXT NULL,
  medical_requirements LONGTEXT NULL,
  selection_process LONGTEXT NULL,
  exam_pattern LONGTEXT NULL,
  syllabus LONGTEXT NULL,
  salary LONGTEXT NULL,
  pay_level VARCHAR(255) NULL,
  allowances LONGTEXT NULL,
  job_profile LONGTEXT NULL,
  responsibilities LONGTEXT NULL,
  career_growth LONGTEXT NULL,
  promotion LONGTEXT NULL,
  application_process LONGTEXT NULL,
  documents_required LONGTEXT NULL,
  important_links LONGTEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_post_content_post (post_id),
  KEY idx_post_content_tenant_id (tenant_id),
  CONSTRAINT fk_post_content_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_post_content_post FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

### post_faqs
**Purpose:** FAQ collection per post (1:N)

```sql
CREATE TABLE post_faqs (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tenant_id BIGINT UNSIGNED NOT NULL,
  post_id BIGINT UNSIGNED NOT NULL,
  question VARCHAR(500) NOT NULL,
  answer LONGTEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_post_faqs_post_id (post_id),
  KEY idx_post_faqs_tenant_id (tenant_id),
  CONSTRAINT fk_post_faqs_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_post_faqs_post FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Query for GET /api/posts/:slug**
```sql
SELECT id, question, answer, sort_order FROM post_faqs 
WHERE tenant_id = ? AND post_id = ? 
ORDER BY sort_order;
```

---

### post_resources
**Purpose:** Preparation materials, recommended resources, previous-year resources (1:N)

```sql
CREATE TABLE post_resources (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tenant_id BIGINT UNSIGNED NOT NULL,
  post_id BIGINT UNSIGNED NOT NULL,
  resource_type ENUM('preparation', 'recommended', 'previous_year') NOT NULL DEFAULT 'preparation',
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  url VARCHAR(500) NULL,
  file_url VARCHAR(500) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_post_resources_post_id (post_id),
  KEY idx_post_resources_tenant_id (tenant_id),
  CONSTRAINT fk_post_resources_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_post_resources_post FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Query for GET /api/posts/:slug**
```sql
SELECT id, resource_type, title, description, url, file_url, sort_order FROM post_resources 
WHERE tenant_id = ? AND post_id = ? 
ORDER BY resource_type, sort_order;
```

---

### post_media
**Purpose:** Images/PDFs associated with post (1:N junction)

```sql
CREATE TABLE post_media (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tenant_id BIGINT UNSIGNED NOT NULL,
  post_id BIGINT UNSIGNED NOT NULL,
  media_id BIGINT UNSIGNED NOT NULL,
  usage_type ENUM('featured', 'body', 'thumbnail') NOT NULL DEFAULT 'body',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_post_media_post_id (post_id),
  KEY idx_post_media_media_id (media_id),
  KEY idx_post_media_tenant_id (tenant_id),
  CONSTRAINT fk_post_media_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_post_media_post FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  CONSTRAINT fk_post_media_media FOREIGN KEY (media_id) REFERENCES media(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Query for GET /api/posts/:slug**
```sql
SELECT pm.id, m.file_name, m.alt_text, m.storage_path, pm.usage_type 
FROM post_media pm
JOIN media m ON pm.media_id = m.id
WHERE pm.tenant_id = ? AND pm.post_id = ? 
ORDER BY pm.sort_order;
```

---

### post_seo
**Purpose:** SEO metadata (1:1 with posts)

```sql
CREATE TABLE post_seo (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tenant_id BIGINT UNSIGNED NOT NULL,
  post_id BIGINT UNSIGNED NOT NULL,
  seo_title VARCHAR(255) NULL,
  meta_description TEXT NULL,
  canonical_url VARCHAR(255) NULL,
  og_title VARCHAR(255) NULL,
  og_description TEXT NULL,
  og_image_url VARCHAR(500) NULL,
  robots VARCHAR(80) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_post_seo_post (post_id),
  KEY idx_post_seo_tenant_id (tenant_id),
  CONSTRAINT fk_post_seo_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_post_seo_post FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

## Recruitment Tables (Refined)

### recruitments
**Purpose:** Recruitment cycles (independent entity)

```sql
CREATE TABLE recruitments (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tenant_id BIGINT UNSIGNED NOT NULL,
  organization_id BIGINT UNSIGNED NULL,
  recruitment_name VARCHAR(220) NOT NULL,
  recruitment_number VARCHAR(120) NULL,
  state_id BIGINT UNSIGNED NULL,
  vacancy_count INT NULL,
  start_date DATE NULL,
  last_date DATE NULL,
  application_fee VARCHAR(120) NULL,
  exam_date DATE NULL,
  admit_card_date DATE NULL,
  result_date DATE NULL,
  notification_pdf_url VARCHAR(500) NULL,
  apply_url VARCHAR(500) NULL,
  official_website VARCHAR(500) NULL,
  status ENUM('draft', 'published', 'archived', 'closed') NOT NULL DEFAULT 'draft',
  last_updated TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_recruitments_tenant_id (tenant_id),
  KEY idx_recruitments_organization_id (organization_id),
  KEY idx_recruitments_state_id (state_id),
  CONSTRAINT fk_recruitments_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_recruitments_organization FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE SET NULL,
  CONSTRAINT fk_recruitments_state FOREIGN KEY (state_id) REFERENCES states(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

### post_recruitments
**Purpose:** Many-to-many: connect posts to recruitment cycles

Supports flexible future extensions (recruitment-specific overrides if needed)

```sql
CREATE TABLE post_recruitments (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tenant_id BIGINT UNSIGNED NOT NULL,
  post_id BIGINT UNSIGNED NOT NULL,
  recruitment_id BIGINT UNSIGNED NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_post_recruitments (tenant_id, post_id, recruitment_id),
  KEY idx_post_recruitments_post_id (post_id),
  KEY idx_post_recruitments_recruitment_id (recruitment_id),
  KEY idx_post_recruitments_tenant_id (tenant_id),
  CONSTRAINT fk_post_recruitments_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_post_recruitments_post FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  CONSTRAINT fk_post_recruitments_recruitment FOREIGN KEY (recruitment_id) REFERENCES recruitments(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Example query: Get all recruitments for a post**
```sql
SELECT r.* FROM recruitments r
JOIN post_recruitments pr ON r.id = pr.recruitment_id
WHERE pr.tenant_id = ? AND pr.post_id = ?
ORDER BY pr.sort_order;
```

---

## Supporting Tables (Mostly Unchanged)

### media
```sql
CREATE TABLE media (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tenant_id BIGINT UNSIGNED NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(120) NOT NULL,
  file_type ENUM('image', 'pdf', 'document', 'other') NOT NULL DEFAULT 'other',
  file_size BIGINT UNSIGNED NOT NULL DEFAULT 0,
  storage_path VARCHAR(500) NOT NULL,
  alt_text VARCHAR(255) NULL,
  caption VARCHAR(255) NULL,
  is_public TINYINT(1) NOT NULL DEFAULT 1,
  status ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'draft',
  uploaded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_media_tenant_id (tenant_id),
  CONSTRAINT fk_media_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### organizations
```sql
CREATE TABLE organizations (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tenant_id BIGINT UNSIGNED NOT NULL,
  name VARCHAR(180) NOT NULL,
  slug VARCHAR(180) NOT NULL,
  organization_type VARCHAR(80) NULL,
  website VARCHAR(255) NULL,
  official_recruitment_url VARCHAR(255) NULL,
  description TEXT NULL,
  status ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'draft',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_organizations_tenant_slug (tenant_id, slug),
  KEY idx_organizations_tenant_id (tenant_id),
  CONSTRAINT fk_organizations_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### states
```sql
CREATE TABLE states (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tenant_id BIGINT UNSIGNED NOT NULL,
  name VARCHAR(150) NOT NULL,
  slug VARCHAR(150) NOT NULL,
  code VARCHAR(20) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  status ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'draft',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_states_tenant_slug (tenant_id, slug),
  KEY idx_states_tenant_id (tenant_id),
  CONSTRAINT fk_states_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

## API Response Contract

### GET /api/categories/:slug
**Response:** Metadata-only

```json
{
  "ok": true,
  "data": {
    "category": {
      "id": 1,
      "name": "Railway",
      "slug": "railway",
      "tagline": "RRB Recruitment",
      "description": "...",
      "icon": "train"
    },
    "groups": [
      {
        "id": 101,
        "name": "Assistant Loco Pilot",
        "slug": "alp",
        "description": "..."
      }
    ],
    "posts": [
      {
        "id": 1001,
        "title": "Station Master",
        "slug": "station-master",
        "short_summary": "...",
        "status": "published"
      }
    ]
  }
}
```

**Payload size:** Small (no long-form content)

---

### GET /api/posts/:slug
**Response:** Full detail

```json
{
  "ok": true,
  "data": {
    "post": {
      "id": 1001,
      "title": "Station Master",
      "slug": "station-master",
      "short_summary": "..."
    },
    "content": {
      "overview": "...",
      "eligibility": "...",
      "education_qualification": "...",
      "salary": "...",
      "job_profile": "..."
    },
    "faqs": [
      {
        "id": 1,
        "question": "What is the age limit?",
        "answer": "..."
      }
    ],
    "resources": [
      {
        "id": 1,
        "resource_type": "previous_year",
        "title": "RRB NTPC 2024 Question Paper",
        "file_url": "..."
      }
    ],
    "media": [
      {
        "id": 1,
        "file_name": "station-master.pdf",
        "storage_path": "...",
        "usage_type": "featured"
      }
    ],
    "seo": {
      "seo_title": "Station Master Recruitment - RRB",
      "meta_description": "..."
    },
    "recruitments": [
      {
        "id": 2001,
        "recruitment_name": "RRB NTPC 2025",
        "recruitment_number": "123/2025",
        "vacancy_count": 1500,
        "last_date": "2025-03-31",
        "apply_url": "..."
      }
    ]
  }
}
```

**Payload size:** Full (only for one post at a time)

---

### GET /api/recruitments/:slug
**Response:** Recruitment-specific data only

```json
{
  "ok": true,
  "data": {
    "id": 2001,
    "recruitment_name": "RRB NTPC 2025",
    "recruitment_number": "123/2025",
    "organization": {
      "name": "Railway Recruitment Board"
    },
    "state": {
      "name": "Pan-India"
    },
    "vacancy_count": 1500,
    "start_date": "2025-02-01",
    "last_date": "2025-03-31",
    "application_fee": "₹500",
    "exam_date": "2025-06-15",
    "admit_card_date": "2025-06-01",
    "result_date": "2025-08-30",
    "notification_pdf_url": "...",
    "apply_url": "...",
    "official_website": "..."
  }
}
```

---

## Benefits of This Schema

✅ **Lightweight category/list responses** - Posts table only, no long-form content  
✅ **On-demand detail fetching** - post_content, post_faqs, post_resources only on detail page  
✅ **Flexible recruitment cycles** - Multiple recruitments per post with clean many-to-many  
✅ **Multi-tenant isolation** - tenant_id enforced at database level  
✅ **Normalized structure** - no data duplication, clear relationships  
✅ **Future extensibility** - post_resources can support custom fields; recruitment fields can be extended  
✅ **API efficiency** - Separate queries per concern, can cache independently  

---

## Migration Considerations (For Future)

When migrating from static jobs.js/governmentData.js:
1. Split each static post into posts + post_content
2. Convert FAQ objects to post_faqs rows
3. Convert resources arrays to post_resources rows
4. Convert images to media + post_media
5. Convert recruitment lists to recruitment + post_recruitment rows
6. Preserve all slugs and URLs exactly

All existing public routes (/jobs/railway/station-master) remain unchanged.
