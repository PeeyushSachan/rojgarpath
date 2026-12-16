// Police Sub Inspector SI - Individual post file
export default {
    slug: 'police-sub-inspector',
    title: 'Police Sub-Inspector (SI)',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'State Police Sub-Inspector Recruitment',
        organization: 'State Police Force',
        jobProfile: 'Supervisory police officer',
        careerGrowth: 'Inspector, Deputy Superintendent, Superintendent',
        currentRecruitment: 'State-specific recruitment for SI posts.',
        source: 'State Police Recruitment Board website',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Police Sub-Inspector is a promotion track within state police organizations with supervisory responsibilities.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Sub-Inspector' },
                { label: 'Pay', value: { text: 'Level 4-5 Pay Scale', tone: 'accent' } },
                { label: 'Type', value: 'Supervisory' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Education', { text: 'Degree preferred, check state rules', tone: 'accent' } ],
                ['Age', { text: '21-35 years typically', tone: 'accent' } ],
            ]
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Supervise constables and staff',
                'Conduct investigations and maintain records',
                'Handle crime scenes and evidence',
                'Prepare reports for higher officers',
                'Maintain law and order in assigned area',
            ]
        },
    ]
};