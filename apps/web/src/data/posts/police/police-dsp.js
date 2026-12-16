// Police Deputy Superintendent DSP - Individual post file
export default {
    slug: 'police-dsp',
    title: 'Police DSP (Deputy Superintendent of Police)',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'State Police DSP Recruitment',
        organization: 'State Police Force / Service Commission',
        jobProfile: 'Senior police officer in state service',
        careerGrowth: 'Superintendent of Police, IG, DGP',
        currentRecruitment: 'Through State PSC/central police service exams.',
        source: 'State Police Recruitment website',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Deputy Superintendent of Police is an officer-cadre route through applicable recruitment channels, typically through State PSC exams.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'DSP (Level 7-8)' },
                { label: 'Pay', value: { text: 'Level 7-8 Pay Scale', tone: 'accent' } },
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
                'Command over multiple police stations',
                'Coordinate district-level operations',
                'Handle sensitive investigations',
                'Maintain public order',
                'Prepare policy-level reports',
            ]
        },
    ]
};