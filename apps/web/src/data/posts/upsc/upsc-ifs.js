// UPSC IFS - Indian Forest Service
export default {
    slug: 'upsc-ifs',
    title: 'UPSC IFS',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'UPSC Indian Forest Service Examination',
        organization: 'Union Public Service Commission (UPSC)',
        jobProfile: 'IFS Officer',
        careerGrowth: 'Divisional Forest Officer, Chief Conservator of Forests',
        currentRecruitment: 'Annual exam for graduates with science background seeking IFS career.',
        source: 'https://upsc.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'The Indian Forest Service is an All India Service focusing on forest, wildlife and environmental management. Recruitment is through a separate forest service exam after the Civil Services Prelims.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group A (All India Service)' },
                { label: 'Education', value: 'Graduate degree (Science/Engineering)' },
                { label: 'Physical', value: 'Walking and vision standards' },
            ]
        },
        {
            type: 'table',
            heading: 'Exam Stages',
            headers: ['Stage', 'Details'],
            rows: [
                ['Prelims', 'Common with Civil Services Exam'],
                ['Mains', 'Forest Service specific subjects'],
                ['Interview', 'Personality and physical standards'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Select IFS as an option in the Civil Services application',
                'Appear for common preliminary examination',
                'Qualify and take IFS specific mains',
                'Complete interview and physical tests',
            ]
        },
    ]
};