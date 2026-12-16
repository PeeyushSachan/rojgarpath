// RRB Pointsman
export default {
    slug: 'rrb-pointsman',
    title: 'RRB Pointsman',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'RRB Pointsman Examination',
        organization: 'Railway Recruitment Board (RRB)',
        jobProfile: 'Pointsman in Railway Workshop',
        careerGrowth: 'Track Maintainer, Supervisor',
        currentRecruitment: 'Annual exam for Class 10 pass candidates for pointsman roles in workshops.',
        source: 'https://rrb.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Pointsman is a Level 1 post in Railway Workshops for technical support and maintenance work in divisional and depot workshops.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group C (Level 1)' },
                { label: 'Education', value: '10th pass with ITI in trade' },
                { label: 'Trade', value: 'Machine operation and maintenance' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '18 to 38 years', tone: 'accent' } ],
                ['Education', '10th pass + ITI in relevant trade' ],
                ['Experience', 'No prior experience required' ],
            ]
        },
        {
            type: 'table',
            heading: 'Exam Pattern',
            headers: ['Stage', 'Sections', 'Marks/Duration'],
            rows: [
                ['CBT', 'General Intelligence, Reasoning, Numerical Aptitude, English Comprehension', '100 marks / 60 min'],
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
    ]
};