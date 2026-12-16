// UPSC IAS - Civil Services
export default {
    slug: 'upsc-ias',
    title: 'UPSC IAS',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'UPSC Civil Services Examination',
        organization: 'Union Public Service Commission (UPSC)',
        jobProfile: 'IAS Officer',
        careerGrowth: 'District Magistrate, Secretary, Cabinet Secretary',
        currentRecruitment: 'Annual exam for graduate candidates seeking career as IAS officers.',
        source: 'https://upsc.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'UPSC IAS recruitment is through the Civil Services Examination, which covers the recruitment for All India Services and various Central Group A services.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group A (All India Service)' },
                { label: 'Education', value: 'Graduate degree' },
                { label: 'Exam Cycle', value: 'One full year' },
            ]
        },
        {
            type: 'table',
            heading: 'Exam Stages',
            headers: ['Stage', 'Details'],
            rows: [
                ['Prelims', 'Two Objective Papers (GS and CSAT)'],
                ['Mains', 'Descriptive written examination'],
                ['Interview', 'Personality assessment'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply on the UPSC online portal',
                'Appear for preliminary examination',
                'Qualify for mains and submit DAF',
                'Clear interview stage',
            ]
        },
    ]
};