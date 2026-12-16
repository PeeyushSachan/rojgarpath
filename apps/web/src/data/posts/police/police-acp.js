// Police Assistant Commandant ACP - Individual post file
export default {
    slug: 'police-acp',
    title: 'Police Assistant Commandant (ACP)',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'CAPF Assistant Commandant Recruitment',
        organization: 'Central Armed Police Forces / CAPF',
        jobProfile: 'Assistant commandant in central police forces',
        careerGrowth: 'Deputy Commandant, Commandant, IG',
        currentRecruitment: 'Through UPSC CAPF Assistant Commandant exam.',
        source: 'UPSC website',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Police Assistant Commandant is an officer entry in CAPF/related channels as notified by UPSC.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Assistant Commandant (Level 10)' },
                { label: 'Pay', value: { text: 'Level 10 Pay Scale', tone: 'accent' } },
                { label: 'Type', value: 'Central Police' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Education', { text: 'Bachelor degree in any discipline', tone: 'accent' } ],
                ['Age', { text: '20-26 years typically', tone: 'accent' } ],
            ]
        },
        {
            type: 'table',
            heading: 'Selection Process',
            headers: ['Stage', 'Details'],
            rows: [
                ['Written Exam', 'General Studies, Intelligence, Aptitude'],
                ['Interview', 'Personality test'],
            ]
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Command police personnel at posts',
                'Coordinate security operations',
                'Handle investigations and crime scenes',
                'Maintain law and order',
                'Plan and review security strategies',
            ]
        },
    ]
};