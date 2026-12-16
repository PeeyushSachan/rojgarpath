// IRDAI Assistant Manager
export default {
    slug: 'irdai-aio',
    title: 'IRDAI Assistant Manager',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'IRDAI Assistant Manager Examination',
        organization: 'Insurance Regulatory and Development Authority of India (IRDAI)',
        jobProfile: 'Assistant Manager in Insurance sector',
        careerGrowth: 'General Manager, Divisional Manager, Senior Manager',
        currentRecruitment: 'Annual exam for graduate candidates seeking insurance regulatory roles.',
        source: 'https://irdai.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'IRDAI Assistant Manager positions are in the regulatory authority for insurance sector, handling supervision, policy work and consumer protection.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group A (Regulatory Cadre)' },
                { label: 'Education', value: 'Graduate degree with 50% marks' },
                { label: 'Specialization', value: 'Legal, Finance, or Commerce preferred' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '18 to 32 years', tone: 'accent' } ],
                ['Education', 'Bachelor degree in any discipline' ],
                ['Relaxation', 'Available for reserved categories as per rules' ],
            ]
        },
        {
            type: 'table',
            heading: 'Exam Pattern',
            headers: ['Paper', 'Subject', 'Marks/Duration'],
            rows: [
                ['Paper I', 'General Awareness, Reasoning, Quantitative Aptitude, English', '200 marks / 120 min'],
                ['Paper II', 'General Studies, History, Geography, Polity, Economy', '200 marks / 120 min'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply online on IRDAI website',
                'Pay application fee and upload documents',
                'Appearing for written examination',
                'Clear interview and document verification',
            ]
        },
        {
            type: 'table',
            heading: 'Pay & Scale',
            headers: ['Pay Level', 'Pay (₹)'],
            rows: [
                ['Level 10', '56,100 - 2,34,000' ],
            ]
        },
    ]
};