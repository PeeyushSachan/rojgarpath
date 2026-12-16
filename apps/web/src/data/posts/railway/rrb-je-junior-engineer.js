// RRB JE Junior Engineer - Individual post file
export default {
    slug: 'rrb-je-junior-engineer',
    title: 'RRB Junior Engineer (JE)',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'RRB Junior Engineer Examination',
        organization: 'Railway Recruitment Board (RRB)',
        jobProfile: 'Technical supervision of railway engineering works',
        careerGrowth: 'Assistant Divisional Commercial Manager, Divisional Engineer',
        currentRecruitment: 'Engineering degree/diagnostic in notified discipline required.',
        source: 'https://rrbmumbai.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Railway Junior Engineers supervise technical maintenance, works, inspections and records in their notified engineering discipline.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Level 7-10' },
                { label: 'Stream', value: 'Engineering' },
                { label: 'Type', value: 'Technical' },
            ]
        },
        {
            type: 'image',
            src: '/images/railway-je.jpg',
            alt: 'Junior Engineer at railway workshop',
            caption: 'Junior Engineer inspecting railway track'
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', '18 to 30 years'],
                ['Education', 'Diploma or degree in notified engineering discipline'],
                ['Medical', { text: 'Standard medical as prescribed by RRB', tone: 'accent' } ],
            ]
        },
        {
            type: 'table',
            heading: 'Selection Process',
            headers: ['Stage', 'Details'],
            rows: [
                ['CBT 1', 'General intelligence, reasoning, awareness, science - 100 Qs'],
                ['CBT 2', 'Technical paper in discipline - 300 Qs'],
                ['Document Verification', 'Qualifying'],
                ['Medical Examination', 'Qualifying'],
            ]
        },
        {
            type: 'table',
            heading: 'Subjects Covered',
            headers: ['Paper', 'Topics'],
            rows: [
                ['Paper 1', 'General intelligence, reasoning, general awareness, science'],
                ['Paper 2', 'Civil/Electrical/Mechanical engineering - discipline specific'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply during notified JE/DMS recruitment window',
                'Provide valid diploma/degree certificate details',
                'Choose examination city preference',
                'Appeare for CBT 1, then CBT 2 based on performance',
                'Complete document verification and medical',
            ]
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Supervise technical maintenance and repairs',
                'Inspect railway assets and infrastructure',
                'Prepare technical reports and estimates',
                'Coordinate with contractors and staff',
                'Ensure safety compliance and quality control',
            ]
        },
        {
            type: 'table',
            heading: 'Salary & Career',
            headers: ['Component', 'Details'],
            rows: [
                ['Basic Pay', 'Pay Level 7, ₹44,900 to ₹1,42,400'],
                ['Gross Salary', '₹90,000 with technical and site allowances'],
                ['Promotion', 'Divisional Engineer to Executive levels'],
            ]
        },
    ]
};