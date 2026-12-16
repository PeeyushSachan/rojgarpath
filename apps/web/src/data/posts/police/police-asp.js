// Police Assistant Superintendent ASP - Individual post file
export default {
    slug: 'police-asp',
    title: 'Police ASP (Assistant Superintendent of Police)',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'State Police ASP Recruitment',
        organization: 'State Police Force',
        jobProfile: 'Assistant police superintendent',
        careerGrowth: 'Inspector, DSP, SP',
        currentRecruitment: 'Through state-level police service exams.',
        source: 'State Police Recruitment website',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Assistant Superintendent of Police is an officer-cadre route through applicable recruitment channels.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'ASP (Level 6)' },
                { label: 'Pay', value: { text: 'Level 6 Pay Scale', tone: 'accent' } },
                { label: 'Type', value: 'Government Officer' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Education', { text: 'Bachelor degree or equivalent', tone: 'accent' } ],
                ['Age', { text: '21-35 years typically', tone: 'accent' } ],
            ]
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Assist DSP and SP in district operations',
                'Coordinate police activities',
                'Handle investigations and crime scenes',
                'Maintain law and order',
                'Supervise police personnel',
            ]
        },
    ]
};