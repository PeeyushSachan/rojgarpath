// Police Head Constable - Individual post file
export default {
    slug: 'police-head-constable',
    title: 'Police Head Constable',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'State Police Head Constable Recruitment',
        organization: 'State Police Force',
        jobProfile: 'Senior constable rank with specialized duties',
        careerGrowth: 'Sub-Inspector, Assistant Commandant',
        currentRecruitment: 'State-specific recruitment for head constable posts.',
        source: 'State Police Recruitment Board website',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Police Head Constable is a higher-ranking position in state police forces with more responsibilities than regular constable.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Head Constable' },
                { label: 'Type', value: 'Specialized Police' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Education', { text: '12th pass with higher degree preferred', tone: 'accent' } ],
                ['Age', { text: '18-30 years typically', tone: 'accent' } ],
            ]
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Supervise constables and junior staff',
                'Handle specialized police duties',
                'Report to SI and higher officers',
                'Maintain discipline and order',
                'Participate in investigations and patrols',
            ]
        },
    ]
};