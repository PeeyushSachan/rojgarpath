// SSC Sub Editor
export default {
    slug: 'ssc-sub-editor',
    title: 'SSC Sub Editor',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'SSC Sub Editor Examination',
        organization: 'Staff Selection Commission (SSC)',
        jobProfile: 'Sub Editor in various publications and departments',
        careerGrowth: 'Editor, Chief Editor, Senior Publication Officer',
        currentRecruitment: 'Annual exam for graduate candidates seeking editorial roles.',
        source: 'https://ssc.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'The Sub Editor examination recruits candidates for editorial and publication-related posts in government organizations, newspapers and journals.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group B' },
                { label: 'Education', value: 'Graduate with typing skill' },
                { label: 'Language', value: 'English and Hindi proficiency required' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '18 to 27 years', tone: 'accent' } ],
                ['Education', 'Graduate degree from recognized university' ],
                ['Typing Speed', { text: '30 wpm Hindi / 35 wpm English', tone: 'accent' } ],
            ]
        },
        {
            type: 'table',
            heading: 'Exam Pattern',
            headers: ['Tier', 'Sections', 'Marks/Duration'],
            rows: [
                ['Tier 1', 'General Awareness, Numerical Aptitude, English Comprehension', '100 marks / 60 min'],
            ]
        },
        {
            type: 'table',
            heading: 'Pay & Scale',
            headers: ['Pay Level', 'Pay (₹)'],
            rows: [
                ['PB-2', '9,300 - 34,800 (Level 4)' ],
            ]
        },
        {
            type: 'faq',
            items: [
                {
                    q: 'Is there negative marking?',
                    a: 'Yes, 0.25 mark deducted for each wrong answer in Tier 1.',
                },
                {
                    q: 'What typing test is required?',
                    a: 'Candidates need to demonstrate typing speed in English or Hindi as per post requirement.',
                },
            ]
        }
    ]
};