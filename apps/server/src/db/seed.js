import { dbPool } from './pool.js';
import { hashPassword } from '../services/authService.js';

export async function seedDatabase() {
  try {
    console.log('Seeding default tenant and data...');

    // 1. Create default tenant
    const [tenantResult] = await dbPool.query(
      'INSERT IGNORE INTO tenants (id, name, slug, status, domain) VALUES (1, ?, ?, ?, ?)',
      ['RojgarPath', 'rojgarpath', 'active', 'localhost']
    );

    if (tenantResult.affectedRows === 0) {
      console.log('Default tenant already exists');
    } else {
      console.log('✓ Created default tenant');
    }

    // 2. Create site settings
    await dbPool.query(
      `INSERT IGNORE INTO site_settings (tenant_id, site_name, site_tagline, site_description, status) 
       VALUES (1, ?, ?, ?, 'published')`,
      ['RojgarPath', 'Government Job Updates and Recruitment Alerts', 'Your gateway to government jobs']
    );
    console.log('✓ Created site settings');

    // 3. Create theme settings
    await dbPool.query(
      `INSERT IGNORE INTO theme_settings (tenant_id, is_active) VALUES (1, 1)`
    );
    console.log('✓ Created theme settings');

    // 4. Create default roles
    const roles = [
      { name: 'Super Admin', slug: 'super-admin', permissions: JSON.stringify(['*']) },
      { name: 'Admin', slug: 'admin', permissions: JSON.stringify(['manage_posts', 'manage_categories', 'manage_recruitments']) },
      { name: 'Editor', slug: 'editor', permissions: JSON.stringify(['edit_posts', 'view_posts']) },
    ];

    for (const role of roles) {
      await dbPool.query(
        `INSERT IGNORE INTO roles (tenant_id, name, slug, permissions_json) VALUES (1, ?, ?, ?)`,
        [role.name, role.slug, role.permissions]
      );
    }
    console.log('✓ Created default roles');

    // 4.5. Create development admin user
    const adminPassword = await hashPassword('admin123');
    const [adminRole] = await dbPool.query(
      'SELECT id FROM roles WHERE tenant_id = 1 AND slug = ? LIMIT 1',
      ['admin']
    );

    if (adminRole.length > 0) {
      await dbPool.query(
        `INSERT IGNORE INTO users (tenant_id, email, password_hash, first_name, last_name, role_id, status)
         VALUES (1, ?, ?, ?, ?, ?, 'active')`,
        ['admin@rojgarpath.local', adminPassword, 'Admin', 'User', adminRole[0].id]
      );
      console.log('✓ Created admin user (email: admin@rojgarpath.local, password: admin123)');
    }

    // 5. Create sample categories for government jobs
    const categories = [
      { name: 'Railway', slug: 'railway', tagline: 'RRB Recruitment and Exam Updates' },
      { name: 'Police', slug: 'police', tagline: 'Police Department Jobs' },
      { name: 'SSC', slug: 'ssc', tagline: 'Staff Selection Commission' },
      { name: 'UPSC', slug: 'upsc', tagline: 'Union Public Service Commission' },
      { name: 'Banking', slug: 'banking', tagline: 'Banking Sector Jobs' },
      { name: 'Defence', slug: 'defence', tagline: 'Defence Services' },
    ];

    for (const cat of categories) {
      await dbPool.query(
        `INSERT IGNORE INTO categories (tenant_id, name, slug, tagline, status, sort_order) 
         VALUES (1, ?, ?, ?, 'published', ?)`,
        [cat.name, cat.slug, cat.tagline, categories.indexOf(cat)]
      );
    }
    console.log(`✓ Created ${categories.length} sample categories`);

    // 6. Create sample groups for Railway category
    const railwayGroups = [
      { name: 'Assistant Loco Pilot', slug: 'alp' },
      { name: 'Technician', slug: 'technician' },
      { name: 'Group D', slug: 'group-d' },
    ];

    // Get railway category ID
    const [railwayCat] = await dbPool.query(
      'SELECT id FROM categories WHERE tenant_id = 1 AND slug = ?',
      ['railway']
    );

    if (railwayCat.length > 0) {
      const railwayCatId = railwayCat[0].id;
      for (const grp of railwayGroups) {
        await dbPool.query(
          `INSERT IGNORE INTO \`groups\` (tenant_id, category_id, name, slug, status, sort_order) 
           VALUES (1, ?, ?, ?, 'published', ?)`,
          [railwayCatId, grp.name, grp.slug, railwayGroups.indexOf(grp)]
        );
      }
      console.log(`✓ Created ${railwayGroups.length} sample groups for Railway`);
    }

    // 7. Create sample organizations
    const organizations = [
      { name: 'Railway Recruitment Board', slug: 'rrb', type: 'Government' },
      { name: 'Staff Selection Commission', slug: 'ssc', type: 'Government' },
      { name: 'Union Public Service Commission', slug: 'upsc', type: 'Government' },
    ];

    for (const org of organizations) {
      await dbPool.query(
        `INSERT IGNORE INTO organizations (tenant_id, name, slug, organization_type, status) 
         VALUES (1, ?, ?, ?, 'published')`,
        [org.name, org.slug, org.type]
      );
    }
    console.log(`✓ Created ${organizations.length} sample organizations`);

    // 8. Create sample states
    const states = [
      { name: 'Pan-India', slug: 'pan-india' },
      { name: 'Uttar Pradesh', slug: 'uttar-pradesh' },
      { name: 'Maharashtra', slug: 'maharashtra' },
      { name: 'Delhi', slug: 'delhi' },
    ];

    for (const state of states) {
      await dbPool.query(
        `INSERT IGNORE INTO states (tenant_id, name, slug, status) VALUES (1, ?, ?, 'published')`,
        [state.name, state.slug]
      );
    }
    console.log(`✓ Created ${states.length} sample states`);

    // 9. Seed static pages
    const pages = [
      { title: 'About', slug: 'about', content: '<p>RojgarPath helps aspirants discover relevant government jobs, eligibility, syllabus, and recruitment trends.</p>' },
      { title: 'Contact', slug: 'contact', content: '<p>Contact us at help@rojgarpath.in</p>' },
      { title: 'Disclaimer', slug: 'disclaimer', content: '<p>All data should be verified against the official notification.</p>' },
    ];

    for (const page of pages) {
      await dbPool.query(
        `INSERT IGNORE INTO pages (tenant_id, title, slug, content_html, status) VALUES (1, ?, ?, ?, 'published')`,
        [page.title, page.slug, page.content]
      );
    }
    console.log(`✓ Created ${pages.length} static pages`);

    // 10. Seed menu structure
    const menuDefs = [
      { name: 'Header Menu', location: 'header', sort_order: 1 },
      { name: 'Footer Menu', location: 'footer', sort_order: 2 },
    ];

    for (const menu of menuDefs) {
      await dbPool.query(
        `INSERT IGNORE INTO menus (tenant_id, name, location, status, sort_order) VALUES (1, ?, ?, 'published', ?)`,
        [menu.name, menu.location, menu.sort_order]
      );
    }

    const [headerMenu] = await dbPool.query('SELECT id FROM menus WHERE tenant_id = 1 AND location = ? LIMIT 1', ['header']);
    const [footerMenu] = await dbPool.query('SELECT id FROM menus WHERE tenant_id = 1 AND location = ? LIMIT 1', ['footer']);

    if (headerMenu.length) {
      await dbPool.query(
        `INSERT IGNORE INTO menu_items (tenant_id, menu_id, label, slug, type, url, is_external, is_active, sort_order)
         VALUES (1, ?, 'Home', 'home', 'custom', '/', 0, 1, 1),
                (1, ?, 'About', 'about', 'custom', '/about', 0, 1, 2),
                (1, ?, 'Contact', 'contact', 'custom', '/contact', 0, 1, 3),
                (1, ?, 'Disclaimer', 'disclaimer', 'custom', '/disclaimer', 0, 1, 4)`,
        [headerMenu[0].id, headerMenu[0].id, headerMenu[0].id, headerMenu[0].id]
      );
    }

    if (footerMenu.length) {
      await dbPool.query(
        `INSERT IGNORE INTO menu_items (tenant_id, menu_id, label, slug, type, url, is_external, is_active, sort_order)
         VALUES (1, ?, 'Railway', 'railway', 'category', '/jobs/railway', 0, 1, 1),
                (1, ?, 'Police', 'police', 'category', '/jobs/police', 0, 1, 2),
                (1, ?, 'SSC', 'ssc', 'category', '/jobs/ssc', 0, 1, 3)`,
        [footerMenu[0].id, footerMenu[0].id, footerMenu[0].id]
      );
    }
    console.log('✓ Created menus and menu items');

    // 11. Seed sample post content for Railway category
    const [railwayCategoryRow] = await dbPool.query(
      'SELECT id FROM categories WHERE tenant_id = 1 AND slug = ? LIMIT 1',
      ['railway']
    );

    if (railwayCategoryRow.length) {
      const railwayCategoryId = railwayCategoryRow[0].id;
      const [groupRows] = await dbPool.query(
        'SELECT id, slug FROM `groups` WHERE tenant_id = 1 AND category_id = ?',
        [railwayCategoryId]
      );
      const groupMap = Object.fromEntries(groupRows.map((group) => [group.slug, group.id]));

      const samplePosts = [
        {
          title: 'RRB NTPC Junior Clerk',
          slug: 'rrb-ntpc-junior-clerk',
          groupSlug: 'technician',
          summary: 'Railway clerical post for 12th pass candidates with office support, typing, and documentation responsibilities.',
          overview: 'RRB NTPC Junior Clerk is a non-technical railway post for graduates and 12th-pass aspirants seeking clerical support in Indian Railways. It combines aptitude-based selection with service and administrative responsibilities.',
          eligibility: 'Candidates must satisfy the notified age limit, educational qualification, and nationality conditions. Relaxation rules follow official norms for reserved categories.',
          education_qualification: 'Minimum educational qualification is generally 12th pass or graduation depending on the notified post/cycle. Check the current recruitment notice for precise criteria.',
          age_limit: 'Age eligibility varies by cycle and category. Typically 18 to 33 years with relaxations as per government norms.',
          selection_process: 'Computer-Based Test (CBT) 1, CBT 2, typing skill test where applicable, document verification and medical examination.',
          exam_pattern: 'Tiered CBT format with General Awareness, Mathematics, Reasoning and General Intelligence sections.',
          syllabus: 'General awareness, arithmetic, reasoning, English, and railway-specific current affairs as per official notification.',
          salary: 'Pay level and salary depend on the post and applicable pay commission rules. Basic pay with allowances as notified.',
          job_profile: 'Handling clerical work, public interactions, record management, and office operations in railway establishments.',
          application_process: 'Apply online through the official RRB portal, upload documents, pay the fee, and keep the registration number for future stages.',
          important_links: 'Official RRB notification, recruitment portal, update page and admit card links.',
        },
        {
          title: 'RRB Station Master',
          slug: 'rrb-station-master',
          groupSlug: 'technician',
          summary: 'Graduate-level station operations role focused on train movement coordination, public service, and supervisory duties.',
          overview: 'RRB Station Master is a critical operational cadre responsible for supervising station functioning, train movement coordination, public coordination, and safety-related activities.',
          eligibility: 'Candidates should possess the specified educational qualification and age limit as per the official notification. Reservation and domicile conditions vary by recruitment cycle.',
          education_qualification: 'A bachelor degree or equivalent qualification from a recognised university is generally required.',
          age_limit: 'Age typically ranges from 18 to 33 years with relaxation as applicable to reserved categories.',
          selection_process: 'Computer-Based Test, document verification, physical efficiency/medical checks where notified, and final merit-based allocation.',
          exam_pattern: 'Objective test covering reasoning, general awareness, mathematics, and aptitude with section-wise marks as per notification.',
          syllabus: 'General intelligence, arithmetic, general awareness, English, and general aptitude with emphasis on service-specific awareness.',
          salary: 'Salary and grade pay follow the current Indian Railways pay structure, including allowances and pension benefits.',
          job_profile: 'Supervising station operations, train movement planning, public communication, safety compliance, and team coordination.',
          application_process: 'Register on the official RRB portal, complete the application form, pay the fee, and upload required certificates.',
          important_links: 'RRB official site, notification PDF, and exam advisory page.',
        },
        {
          title: 'RRB ALP (Assistant Loco Pilot)',
          slug: 'rrb-alp-assistant-loco-pilot',
          groupSlug: 'alp',
          summary: 'Technical railway operation role for ITI or diploma holders responsible for loco operations and maintenance support.',
          overview: 'RRB ALP is a technical role in Indian Railways focused on locomotive operations, technical inspections, maintenance coordination, and operational efficiency at the workshop or running shed level.',
          eligibility: 'Eligibility depends on notified educational qualification, age limit, and ITI or trade-specific requirements. Category relaxations and competency norms apply.',
          education_qualification: 'ITI or diploma in relevant engineering trade, depending on the notified cycle and job specification.',
          age_limit: 'Age limit generally falls within 18 to 30 years, subject to relaxations under official guidelines.',
          selection_process: 'CBT 1, CBT 2, aptitude test, document verification, and medical examination.',
          exam_pattern: 'Objective stages with mathematics, reasoning, general science, and trade-specific technical questions.',
          syllabus: 'Arithmetic, reasoning, general science, engineering basics, and trade-specific concepts relevant to loco operations.',
          salary: 'Pay level and allowances under Indian Railways norms with benefits and career progression after service confirmation.',
          job_profile: 'Operating locomotives, assisting in train maintenance, coordinating with technical teams, and ensuring safe train operations.',
          application_process: 'Complete RRB registration, choose the correct post and region, pay the fee, and appear in the notified CBT stages.',
          important_links: 'RRB recruitment notification, exam city list, and technical aptitude update resources.',
        }
      ];

      for (const post of samplePosts) {
        const groupId = groupMap[post.groupSlug];
        if (!groupId) continue;

        await dbPool.query(
          `INSERT IGNORE INTO posts (tenant_id, category_id, group_id, title, slug, short_summary, status, publish_status, is_featured, sort_order)
           VALUES (1, ?, ?, ?, ?, ?, 'published', 'published', 1, 0)`,
          [railwayCategoryId, groupId, post.title, post.slug, post.summary]
        );

        const [postRow] = await dbPool.query(
          'SELECT id FROM posts WHERE tenant_id = 1 AND category_id = ? AND slug = ? LIMIT 1',
          [railwayCategoryId, post.slug]
        );

        if (postRow.length) {
          const postId = postRow[0].id;
          await dbPool.query(
            `INSERT INTO post_content (tenant_id, post_id, overview, eligibility, education_qualification, age_limit, selection_process, exam_pattern, syllabus, salary, job_profile, application_process, important_links)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE overview = VALUES(overview), eligibility = VALUES(eligibility), education_qualification = VALUES(education_qualification), age_limit = VALUES(age_limit), selection_process = VALUES(selection_process), exam_pattern = VALUES(exam_pattern), syllabus = VALUES(syllabus), salary = VALUES(salary), job_profile = VALUES(job_profile), application_process = VALUES(application_process), important_links = VALUES(important_links)`,
            [1, postId, post.overview, post.eligibility, post.education_qualification, post.age_limit, post.selection_process, post.exam_pattern, post.syllabus, post.salary, post.job_profile, post.application_process, post.important_links]
          );
        }
      }
      console.log('✓ Created sample Railway posts and content');
    }

    console.log('\n✅ Database seeding complete!');
  } catch (error) {
    console.error('Database seeding failed:', error);
    throw error;
  }
}
