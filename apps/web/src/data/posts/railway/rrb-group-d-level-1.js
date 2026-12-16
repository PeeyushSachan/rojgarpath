// RRB Group D Level 1 - Individual post file
export default {
    slug: 'rrb-group-d-level-1',
    title: 'RRB Group D (Level 1)',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'RRB Group D Level 1',
        organization: 'Railway Recruitment Board (RRB)',
        jobProfile: 'Track maintainer, pointsman, assistant and helper posts',
        careerGrowth: 'Departmental promotion to Class 3, 4 positions after 3 years',
        currentRecruitment: 'Large recruitment drive for operational support roles.',
        source: 'https://rrbmumbai.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Group D covers track maintainer, pointsman, assistant in various departments and helper posts. It is the largest railway recruitment drive by vacancy count.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Level 1' },
                { label: 'Pay', value: { text: 'Basic ₹18,000', tone: 'accent' } },
                { label: 'Type', value: 'Non-Technical' },
            ]
        },
        {
            type: 'alert',
            variant: 'info',
            title: 'Entry Level Post',
            content: 'Group D is an entry-level position with excellent opportunity for departmental promotion to higher roles.'
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', '18 to 33 years'],
                ['Education', 'Class 10 pass or ITI or National Apprenticeship Certificate'],
                ['Physical', 'Lifting 35 kg for 100 metres in 2 minutes (male)'],
            ]
        },
        {
            type: 'table',
            heading: 'Selection Process',
            headers: ['Stage', 'Details'],
            rows: [
                ['CBT', 'Single computer test - 100 Qs / 90 min'],
                ['PET', 'Physical Efficiency Test - Qualifying'],
                ['Stage 3', 'Document verification - Qualifying'],
                ['Stage 4', 'Medical examination - Qualifying'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply online during the notified window on RRB regional site',
                'Pay application fee INR 500 (₹400 refunded after CBT appearance)',
                'Download city intimation slip and admit card',
                'Appear for CBT, then PET as called',
            ]
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Track maintenance and inspection support',
                'Assisting in station operations',
                'Helping passengers and managing crowd',
                'Departmental duties as per allocation',
                'Maintaining cleanliness and safety standards',
            ]
        },
        {
            type: 'table',
            heading: 'Salary & Benefits',
            headers: ['Component', 'Details'],
            rows: [
                ['Basic Pay', 'Pay Level 1, ₹18,000 per month'],
                ['Gross Salary', '₹26,000 to ₹30,000'],
                ['Benefits', 'Free passes, medical care, uniform, departmental promotion after 3 years'],
            ]
        },
    ]
};