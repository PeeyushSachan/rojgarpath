// Both the inline category entries and the individual post files feed the same layout.
const stageHeadings = new Set(['Exam Pattern', 'Exam Stages', 'Selection Process', 'Selection Stages']);
const questions = {
    'Application Process': 'How do I apply?',
    'Job Responsibilities': 'What are the day-to-day responsibilities?',
    'Preparation Strategy': 'How should I prepare for the exam?',
    'Important Dates': 'When are the important dates?',
    'Salary Details': 'What is the salary?',
    'Salary & Benefits': 'What are the salary and benefits?',
    'Salary & Career': 'What are the pay and career prospects?',
    'Pay & Scale': 'What is the pay scale?',
    'Popular Posts': 'Which posts are available?',
    'Post Details': 'What are the different posts?',
    'Vacancies by Subject': 'Which departments recruit through this exam?',
    'Subjects Covered': 'Which subjects are covered?',
};

const asText = value => value?.text ?? value;

function getTags(post, facts, group, category) {
    if (post.tags) return post.tags;
    const labels = ['Level', 'Pay Level', 'Type', 'Stream', 'Education', 'Qualification', 'Exam Levels'];
    const values = labels.map(label => asText(facts.find(([key]) => key === label)?.[1]));
    const { exam, organization } = post.metadata || {};
    const candidates = [...values, exam, organization, group, category];
    const short = candidates.filter(text => text && text.length <= 44 && text !== post.title);
    return [...new Set(short)].slice(0, 3);
}

function getFacts(post, eligibility) {
    if (post.guide?.quickFacts) return post.guide.quickFacts.rows;
    const quickFacts = post.blocks?.find(b => b.type === 'quickFacts');
    if (quickFacts) {
        const facts = new Map(quickFacts.items.map(({ label, value }) => [label, value]));
        for (const [label, ...cells] of eligibility?.rows || []) {
            facts.set(label, cells.length === 1 ? cells[0] : cells.map(asText).join(' '));
        }
        return [...facts];
    }
    return [
        ['Eligibility', post.eligibility],
        ['Salary', post.salary],
        ['Recruiting Authority', post.metadata?.organization],
        ...(post.dates || []),
    ].filter(([, value]) => value?.length);
}

function getStages(post, exam) {
    if (exam?.stages) return exam.stages;

    // The older Railway guides store the totals below the subject rows.
    const stages = [];
    for (const section of post.guide?.sections || []) {
        if (!section.id?.endsWith('-pattern') || !section.table?.rows) continue;
        const { rows } = section.table;
        const totalIndex = rows.findIndex(([label]) => label === 'Total');
        if (totalIndex < 1) continue;
        const [, questions, marks] = rows[totalIndex];
        const duration = rows.find(([label]) => label === 'Duration')?.[1];
        stages.push({
            name: section.title.replace(' Exam Pattern', ''),
            rows: rows.slice(0, totalIndex).map(([subject, , score]) => [subject, asText(score) + ' Marks']),
            total: [questions, marks, duration].filter(Boolean).map(asText).join(' | '),
        });
    }
    if (stages.length) return stages;

    const rows = exam?.rows || post.pattern || [];
    return rows.map(([name, description, note]) => ({ name, description, note }));
}

function getQuestions(post, extras, source) {
    const faq = post.blocks?.find(b => b.type === 'faq');
    const items = [...(faq?.items || [])];
    if (post.guide?.faqs) {
        items.push(...post.guide.faqs.map(([q, a]) => ({ q, a })));
    }
    if (!post.blocks) {
        if (post.metadata?.jobProfile) {
            items.push({ q: 'What does the job involve?', a: post.metadata.jobProfile });
        }
        if (source && post.syllabus?.length) items.push({ q: 'What is on the syllabus?', a: post.syllabus });
        if (post.process?.length) items.push({ q: 'How do I apply?', a: post.process, ordered: true });
    }
    for (const block of extras) {
        const q = questions[block.heading] || block.heading;
        if (block.type === 'steps') items.push({ q, a: block.items, ordered: true });
        if (block.type === 'table') items.push({ q, table: block });
    }
    return items;
}

export function getPostView(post, postMeta, group, category) {
    if (postMeta.handbook) return postMeta.handbook;
    const blocks = post.blocks || [];
    const eligibility = blocks.find(b => b.heading === 'Eligibility Criteria');
    const exam = blocks.find(b => b.type === 'examPattern' || stageHeadings.has(b.heading));
    const extras = blocks.filter(b => b !== eligibility && b !== exam);
    const facts = getFacts(post, eligibility);
    const source = [post.metadata?.source, postMeta.metadata?.source].find(url => /^https?:\/\//i.test(url));
    return {
        title: post.title,
        overview: blocks.find(b => b.type === 'overview')?.content || post.overview,
        tags: getTags(post, facts, group, category),
        facts,
        stages: getStages(postMeta, exam),
        questions: getQuestions(post, extras, source),
        notices: blocks.filter(b => b.type === 'alert'),
        images: blocks.filter(b => b.type === 'image' && b.src),
        source,
    };
}
