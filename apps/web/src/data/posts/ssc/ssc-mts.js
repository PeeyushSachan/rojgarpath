// SSC MTS - Multi Tasking Staff
export default {
    slug: 'ssc-mts',
    title: 'SSC MTS',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'SSC Multi Tasking Staff Examination',
        organization: 'Staff Selection Commission (SSC)',
        jobProfile: 'Multi Tasking Staff (Various Departments)',
        careerGrowth: 'Departmental promotion, clerical cadre',
        currentRecruitment: 'Annual exam for 10th pass candidates for multi-tasking roles.',
        source: 'https://ssc.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'The Multi Tasking Staff examination recruits generalists who perform clerical, typing, data entry and other duties in various central government departments.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group C' },
                { label: 'Education', value: '10th pass' },
                { label: 'Language', value: 'Language typing not mandatory' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '18 to 27 years', tone: 'accent' } ],
                ['Education', '10th pass from any recognized board' ],
                ['Language', 'Good speed writing in English or Hindi' ],
            ]
        },
        {
            type: 'table',
            heading: 'Exam Pattern',
            headers: ['Tier', 'Sections', 'Marks/Duration'],
            rows: [
                ['Tier 1', 'General Intelligence, Reasoning, Numerical Aptitude, English Comprehension', '100 marks / 60 min'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply via SSC one-time registration during notified window',
                'Pay application fee and upload documents',
                'Appearing for Tier 1 written exam online',
                'Document verification for shortlisted candidates',
            ]
        },
        {
            type: 'table',
            heading: 'Pay & Scale',
            headers: ['Pay Level', 'Pay (₹)'],
            rows: [
                ['PB-1', '5,200 - 20,200 (Level 1)' ],
            ]
        },
        {
            type: 'alert',
            variant: 'info',
            title: 'Key Points',
            content: 'No separate typing test. Focus on numerical aptitude and reasoning skills. MTS posts are available in multiple departments across Central Government.'
        },
        {
            type: 'faq',
            items: [
                {
                    q: 'Is there negative marking?',
                    a: 'Yes, 0.25 mark deducted for each wrong answer in Tier 1.',
                },
                {
                    q: 'Can 12th pass candidates apply?',
                    a: 'Yes, 12th pass candidates can also apply for MTS posts.',
                },
            ]
        }
    ]
};