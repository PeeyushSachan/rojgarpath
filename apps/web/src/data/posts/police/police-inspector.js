// Police Inspector - Individual post file
export default {
    slug: 'police-inspector',
    title: 'Police Inspector',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'State Police Inspector Recruitment',
        organization: 'State Police Force',
        jobProfile: 'Senior police officer with command authority',
        careerGrowth: 'Deputy Superintendent of Police, Superintendent of Police',
        currentRecruitment: 'Promotion or direct recruitment based on state rules.',
        source: 'State Police Recruitment Board website',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Police Inspector is a higher ranking position with significant supervisory and command authority within the police force.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Inspector (Level 6)' },
                { label: 'Pay', value: { text: 'Level 6 Pay Scale', tone: 'accent' } },
                { label: 'Type', value: 'Command Officer' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Experience', { text: 'Varies - often promotion after SI experience', tone: 'accent' } ],
                ['Education', { text: 'Bachelor degree or equivalent', tone: 'accent' } ],
            ]
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Command authority over police stations',
                'Conduct major investigations',
                'Coordinate with other departments',
                'Maintain law and order',
                'Prepare strategic reports',
            ]
        },
    ]
};