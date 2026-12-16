// Police Constable - Individual post file
export default {
    slug: 'police-constable',
    title: 'Police Constable',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'State Police Constable Recruitment',
        organization: 'State Police Force',
        jobProfile: 'Patrolling, law enforcement and public safety',
        careerGrowth: 'Head Constable, Sub-Inspector, Inspector',
        currentRecruitment: 'State-specific recruitment. Check current notification for details.',
        source: 'State Police Recruitment Board website',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Police Constable is a high-demand police recruitment route in India. Exact eligibility, age, physical standards, medical standards and stage sequence are controlled by the current official notification of the recruiting authority.'
        },
        {
            type: 'quickFacts',
            title: 'Key Facts',
            items: [
                { label: 'Level', value: 'Entry Level' },
                { label: 'Type', value: 'Law Enforcement' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Education', { text: '12th pass or equivalent as per notification', tone: 'accent' } ],
                ['Age', { text: 'Typically 18-28 years (varies by state)', tone: 'accent' } ],
            ]
        },
        {
            type: 'table',
            heading: 'Selection Stages',
            headers: ['Stage', 'Details'],
            rows: [
                ['Written Exam', 'General Knowledge, Reasoning, Numerical Ability'],
                ['PET/PST', 'Physical Efficiency and Standards Test'],
                ['Document Verification', 'Qualifying'],
                ['Medical Examination', 'Qualifying'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Read the current official notification from the state police website',
                'Check eligibility, standards and stage details',
                'Apply online with required documents',
                'Track application status and download admit card',
            ]
        },
    ]
};