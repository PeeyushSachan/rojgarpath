// Track Maintainer Grade IV
export default {
    slug: 'track-maintainer-grade-iv',
    title: 'Track Maintainer Grade IV',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'RRB Track Maintainer Grade IV Examination',
        organization: 'Railway Recruitment Board (RRB)',
        jobProfile: 'Track Maintainer Grade IV (Helper)',
        careerGrowth: 'Track Maintainer, Pointsman, Assistant',
        currentRecruitment: 'Annual exam for Class 10 pass candidates for track maintenance roles.',
        source: 'https://rrb.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Track Maintainer Grade IV is a Level 1 post in the Railway Recruitment Board for track maintenance and related duties in divisional workshops and sheds.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group C (Level 1)' },
                { label: 'Education', value: '10th pass' },
                { label: 'Physical', value: 'Height: 152 cm, Weight: 44 kg' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '18 to 38 years', tone: 'accent' } ],
                ['Education', '10th pass from any recognized board' ],
                ['Physical Standards', 'See detailed guidelines on RRB website' ],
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