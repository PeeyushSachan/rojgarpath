// SSC CGL - Combined Graduate Level Exam
export default {
    slug: 'ssc-cgl',
    title: 'SSC CGL',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'SSC Combined Graduate Level Examination',
        organization: 'Staff Selection Commission (SSC)',
        jobProfile: 'Assistant, Inspector, Auditor and Accountant posts',
        careerGrowth: 'Senior positions in various ministries',
        currentRecruitment: 'Annual exam for Group B and C posts.',
        source: 'https://ssc.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'The Combined Graduate Level examination fills posts such as Assistant Section Officer, Inspector of Income Tax, Excise Inspector, Auditor and Accountant across central ministries and departments.'
        },
        {
            type: 'quickFacts',
            title: 'Important Details',
            items: [
                { label: 'Level', value: { text: 'Group B (7) / Group C (4-6)', tone: 'accent' } },
                { label: 'Exam Levels', value: 'Tier 1, Tier 2, Tier 3, Tier 4' },
                { label: 'Pass Rate', value: { text: 'Low (~0.5-1%)', tone: 'accent' } },
            ]
        },
        {
            type: 'alert',
            variant: 'warning',
            title: 'Highly Competitive',
            content: 'SSC CGL is one of the most competitive exams in India. Focus on accuracy and time management.'
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '18 to 32 years (varies by post)', tone: 'accent' } ],
                ['Education', { text: 'Bachelor degree; CA, CS for JSO posts', tone: 'accent' } ],
                ['Citizenship', 'Indian citizen required' ],
            ]
        },
        {
            type: 'table',
            heading: 'Exam Pattern',
            headers: ['Tier', 'Sections', 'Marks/Duration'],
            rows: [
                ['Tier 1', 'Reasoning, GK, Maths, English', '200 marks / 60 min'],
                ['Tier 2', 'Maths, English, Reasoning, GK, Computer', '450 marks'],
                ['Tier 2 Paper 2', 'Statistics (JSO only)', '200 marks'],
                ['Tier 2 Paper 3', 'GS Finance, Economics (AAO only)', '200 marks'],
                ['Tier 3', 'Descriptive', '150 marks'],
                ['Tier 4', 'Skill Test (if applicable)', 'Qualifying'],
            ]
        },
        {
            type: 'table',
            heading: 'Vacancies by Subject',
            headers: ['Department', 'Posts'],
            rows: [
                ['Income Tax', 'Inspector, Assistant', ''],
                ['Excise', 'Inspector', ''],
                ['Audit', 'Auditor, Accountant', ''],
                ['C&B', 'Assistant Section Officer', ''],
                ['CBSE', 'Assistant Commissioner', ''],
                ['Other Ministries', 'Various posts', ''],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Complete SSC one-time registration and keep credentials safe',
                'Apply for CGL with post preferences and exam centre choices',
                'Pay fee INR 100 (exempt for women, SC, ST, PwBD)',
                'Use correction window if any detail entered wrongly',
            ]
        },
        {
            type: 'steps',
            heading: 'Preparation Strategy',
            items: [
                'Start with Tier 1 and Tier 2 core subjects',
                'Practice previous year papers extensively',
                'Focus on accuracy for Tier 1',
                'Prepare for descriptive Tier 3',
                'Revise current affairs daily',
            ]
        },
        {
            type: 'table',
            heading: 'Salary Details',
            headers: ['Pay Level', 'Basic Pay (₹)'],
            rows: [
                ['Group B Posts (7)', '44,900 - 1,42,400'],
                ['Group C Posts (4-6)', '25,500 - 1,12,400'],
            ]
        },
        {
            type: 'faq',
            items: [
                {
                    q: 'What is the pass rate for SSC CGL?',
                    a: 'Approximately 0.5-1% of candidates qualify for final selection due to very high competition.'
                },
                {
                    q: 'How many attempts are allowed?',
                    a: 'No limit on attempts. Age relaxation applies as per rules.'
                },
                {
                    q: 'Is there negative marking?',
                    a: 'Yes, 0.25 mark deducted for each wrong answer in Tier 1.'
                },
            ]
        }
    ]
};