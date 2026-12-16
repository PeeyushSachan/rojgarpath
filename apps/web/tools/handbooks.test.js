import assert from 'node:assert/strict';
import { test } from 'node:test';
import { categories, featuredGuides, findPost, getCategory, getPosts, navCategories, slugify } from '../src/data/jobs.js';
import { handbooks } from '../src/data/guides/index.js';
import { getPostView } from '../src/data/postView.js';

test('all job categories and post links resolve to distinct guides within each category', () => {
    assert.deepEqual(categories.map(c => c.name).sort(), [...navCategories].sort());
    for (const category of categories) {
        const posts = getPosts(category);
        assert.ok(posts.length, category.slug);
        assert.equal(posts.length, handbooks[category.slug].length, category.slug);
        for (const group of category.groups) {
            assert.ok(group.name && group.posts.length, category.slug);
            for (const entry of group.posts) {
                const slug = slugify(entry.title);
                assert.ok(slug);
                assert.equal(findPost(category, slug), entry, slug);
            }
        }
    }
});

test('every guide supplies the mandatory post fields, stages, FAQs and official references', () => {
    for (const post of categories.flatMap(getPosts)) {
        const view = getPostView(post, post);
        assert.equal(view, post.handbook, post.title);
        assert.ok(view.title && view.overview && view.cycle, post.title);
        assert.equal(new Set(view.tags).size, 3, post.title);
        for (const link of [view.source, view.portal]) assert.equal(new URL(link).protocol, 'https:', post.title);
        assert.deepEqual(view.facts.slice(0, 4).map(row => row[0]),
            ['Eligibility', 'Salary', 'Medical Standard', 'Qualification Details'], post.title);
        for (const [, value] of view.facts) assert.ok((value.text ?? value).trim(), post.title);
        assert.ok(view.stages.length, post.title);
        for (const stage of view.stages) {
            assert.ok(stage.name, post.title);
            if (stage.rows) {
                assert.ok(stage.total && stage.rows.length, post.title);
                assert.ok(stage.rows.every(([subject, marks]) => subject && marks), post.title);
            } else {
                assert.ok(stage.description && stage.note, post.title);
            }
        }
        assert.ok(view.questions.length >= 6, post.title);
        assert.equal(new Set(view.questions.map(item => item.q)).size, view.questions.length, post.title);
        assert.ok(view.questions.every(item => item.q && item.a), post.title);
        assert.ok(view.questions.some(item => item.a === post.syllabus[0]), post.title);
        assert.doesNotMatch(JSON.stringify(view), /undefined|\[object Object\]/, post.title);
    }
});

test('Station Master retains its old URLs, two CBT score tables and A2 vision requirement', () => {
    const category = getCategory('railway');
    const entry = findPost(category, 'station-master');
    for (const slug of ['rrb-station-master', 'rrb-ntpc-station-master']) {
        assert.equal(findPost(category, slug), entry);
    }
    const { stages, facts, questions } = entry.handbook;
    assert.deepEqual(stages.map(stage => stage.rows.map(row => parseInt(row[1], 10))), [[30, 30, 40], [35, 35, 50]]);
    assert.equal(facts[2][1].text, 'A2');
    assert.match(facts[2][1].note, /6\/9/);
    assert.ok(questions.some(item => /CBAT/.test(item.a)));
});

test('popular short links and non-exam selection routes open the intended content', () => {
    assert.equal(findPost(getCategory('banking'), 'sbi-clerk').title, 'SBI Clerk (Junior Associate)');
    assert.equal(findPost(getCategory('ssc'), 'ssc-gd').title, 'SSC GD Constable');
    const gds = findPost(getCategory('postal'), 'india-post-gds').handbook;
    assert.match(gds.stages[0].name, /Class 10 merit/);
    assert.ok(gds.stages.every(stage => !stage.rows));
});

test('homepage and mobile recommendations link to guides and common aliases remain searchable', () => {
    assert.equal(featuredGuides.length, 6);
    for (const { to, title } of featuredGuides) {
        const [, , category, slug] = to.split('/');
        assert.equal(findPost(getCategory(category), slug)?.title, title);
    }
    for (const search of ['india post gds', 'rrb station master', 'upsc ias', 'rrb je', 'up police si', 'goods guard']) {
        assert.ok(categories.flatMap(getPosts).some(post => post.searchText.toLowerCase().includes(search)), search);
    }
});
