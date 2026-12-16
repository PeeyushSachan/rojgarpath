// RPF Constable
export default {
    slug: 'rpf-constable',
    title: 'RPF Constable',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'RPF Constable Examination',
        organization: 'Railway Police Force (RPF)',
        jobProfile: 'Constable in Railway Police Force',
        careerGrowth: 'Head Constable, Sub-Inspector, Inspector',
        currentRecruitment: 'Annual exam for Class 12 pass candidates for Railway Police constable positions.',
        source: 'https://rrb.railway.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'RPF Constable is a security and policing position in the Railway Police Force, responsible for law and order, security of railway property and passengers.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group C' },
                { label: 'Education', value: '12th pass' },
                { label: 'Physical', value: 'Height: 165 cm, Weight: 50 kg' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '18 to 27 years', tone: 'accent' } ],
                ['Education', '12th pass from any recognized board' ],
                ['Physical Standards', 'See detailed guidelines on RPF website' ],
            ]
        },
        {
            type: 'table',
            heading: 'Exam Pattern',
            headers: ['Tier', 'Sections', 'Marks/Duration'],
            rows: [
                ['CBT', 'General Awareness, Reasoning, Numerical Aptitude, English Comprehension', '100 marks / 90 min'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply online on the Railway Recruitment Board website',
                'Pay application fee and upload documents',
                'Appear for CBT examination',
                'Clear physical and medical standards',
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