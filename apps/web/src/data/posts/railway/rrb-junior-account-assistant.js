// RRB Junior Account Assistant Cum Typist - Individual post file
export default {
    slug: 'rrb-junior-account-assistant',
    title: 'Junior Account Assistant Cum Typist',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'RRB NTPC Junior Account Assistant Cum Typist',
        organization: 'Railway Recruitment Board (RRB)',
        jobProfile: 'Accounting entries, reconciliations and office records in railway accounts units',
        careerGrowth: 'Senior Account Assistant, Section Officer',
        currentRecruitment: 'Under NTPC graduate stream. Degree and typing required.',
        source: 'https://rrbmumbai.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Junior Account Assistants Cum Typists handle accounting entries, reconciliations and office records in railway accounts units. The post is recruited through the NTPC graduate stream.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Level 4' },
                { label: 'Stream', value: 'Graduate NTPC' },
                { label: 'Type', value: 'Account/Administrative' },
            ]
        },
        {
            type: 'alert',
            variant: 'info',
            title: 'Typing Skill Required',
            content: 'A qualifying typing test in English or Hindi is mandatory for this post.'
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', '18 to 30 years'],
                ['Education', 'Bachelor degree'],
                ['Typing', { text: '30 wpm English or 25 wpm Hindi', tone: 'accent' } ],
            ]
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Maintain and update account records',
                'Perform vouchers and reconciliations',
                'Enter data and manage correspondence',
                'Prepare reports and maintain files',
                'Support financial units and departments',
            ]
        },
    ]
};