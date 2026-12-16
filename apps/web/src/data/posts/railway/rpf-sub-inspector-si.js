// RPF Sub-Inspector SI
export default {
    slug: 'rpf-sub-inspector-si',
    title: 'RPF Sub-Inspector SI',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'RPF Sub-Inspector Examination',
        organization: 'Railway Police Force (RPF)',
        jobProfile: 'Assistant Sub-Inspector of Police in RPF',
        careerGrowth: 'Inspector, Deputy Inspector General',
        currentRecruitment: 'Annual exam for graduate candidates for Railway Police officer positions.',
        source: 'https://rrb.railway.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'RPF Sub-Inspector is an officer cadre position in the Railway Police Force, responsible for law and order, security operations and investigation in railway zones.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group A (Assistant Cadre)' },
                { label: 'Education', value: 'Graduate degree' },
                { label: 'Physical', value: 'Height: 170 cm minimum' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '18 to 27 years', tone: 'accent' } ],
                ['Education', 'Graduate degree from recognized university' ],
                ['Physical Standards', 'See detailed guidelines on RPF website' ],
            ]
        },
        {
            type: 'table',
            heading: 'Exam Pattern',
            headers: ['Tier', 'Sections', 'Marks/Duration'],
            rows: [
                ['Written', 'General Awareness, Reasoning, Numerical Aptitude, English Comprehension', '100 marks / 90 min'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply online on the Railway Recruitment Board website',
                'Pay application fee and upload documents',
                'Appear for written examination',
                'Clear physical and medical standards',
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
    ]
};