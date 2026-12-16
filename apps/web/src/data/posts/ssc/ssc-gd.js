// SSC GD - General Diploma (Constable)
export default {
    slug: 'ssc-gd',
    title: 'SSC GD',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'SSC General Diploma Examination',
        organization: 'Staff Selection Commission (SSC)',
        jobProfile: 'Constable in Central Armed Police Force',
        careerGrowth: 'Head Constable, Sub-Inspector',
        currentRecruitment: 'Annual exam for diploma holders seeking armed police constable roles.',
        source: 'https://ssc.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'The SSC GD recruits Constables for Central Armed Police Forces including BSF, CRPF, ITBP, SSB, Assam Rifles, and IG.I.S.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group C' },
                { label: 'Education', value: '12th pass with 10th + 2 year Diploma' },
                { label: 'Physical', value: 'Height: 157cm (Male), 152.5cm (Female)' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '18 to 27 years', tone: 'accent' } ],
                ['Education', '12th pass with 10th + 2 year diploma in any discipline' ],
                ['Physical Standards', 'See detailed guidelines on SSC website' ],
            ]
        },
        {
            type: 'table',
            heading: 'Exam Pattern',
            headers: ['Stage', 'Sections', 'Marks/Duration'],
            rows: [
                ['Stage 1', 'Physical test + Documentation', 'Qualifying'],
                ['Stage 2', 'Written exam (General Knowledge)', '100 marks / 60 min'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply via SSC one-time registration during notified window',
                'Pass physical test and documentation verification',
                'Clear written examination and personality test',
            ]
        },
        {
            type: 'table',
            heading: 'Pay & Scale',
            headers: ['Pay Level', 'Pay (₹)', 'Grade Pay (₹)'],
            rows: [
                ['PB-1', '5,200 - 20,200', '1,800'],
            ]
        },
        {
            type: 'faq',
            items: [
                {
                    q: 'Is there negative marking?',
                    a: 'Yes, 0.25 mark deducted for each wrong answer in Stage 2 written exam.',
                },
                {
                    q: 'Is there a skill test?',
                    a: 'No separate skill test. Physical test includes endurance and basic fitness.',
                },
            ]
        }
    ]
};