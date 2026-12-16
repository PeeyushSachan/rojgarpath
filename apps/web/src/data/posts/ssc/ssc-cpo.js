// SSC CPO - Central Police Order (actually: Assistant Commandant in CAPF)
export default {
    slug: 'ssc-cpo',
    title: 'SSC CPO',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'SSC Central Police Order Examination',
        organization: 'Staff Selection Commission (SSC)',
        jobProfile: 'Assistant Commandant in Central Armed Police Force',
        careerGrowth: 'Inspector of Police, Deputy Superintendent',
        currentRecruitment: 'Annual exam for graduate candidates seeking officer cadre in CAPF.',
        source: 'https://ssc.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'The SSC CPO (Central Police Order) recruits Assistant Commandants for Central Armed Police Forces including BSF, CRPF, ITBP, SSB, Assam Rifles, and IG.I.S.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group A (Officer Cadre)' },
                { label: 'Education', value: 'Graduate (12th pass minimum)' },
                { label: 'Physical', value: 'Height: 170cm, Weight: 50kg' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '20 to 30 years', tone: 'accent' } ],
                ['Education', 'Graduate degree from recognized university' ],
                ['Physical Standards', 'See detailed guidelines on SSC website' ],
            ]
        },
        {
            type: 'table',
            heading: 'Exam Pattern',
            headers: ['Tier', 'Sections', 'Marks/Duration'],
            rows: [
                ['Tier 1', 'Objective test (4 sections)', '200 marks / 120 min'],
                ['Tier 2', 'Descriptive test', '100 marks / 60 min'],
                ['SST', 'Skill test', 'Qualifying'],
                ['PST', 'Physical standard test and endurance', 'Qualifying'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply via SSC one-time registration during notified window',
                'Pay application fee and upload documents',
                'Appearing for Tier 1 written exam online',
                'Shortlisted candidates appear for Tier 2 and physical tests',
            ]
        },
        {
            type: 'table',
            heading: 'Post Details',
            headers: ['Post', 'Level', 'Pay (₹)'],
            rows: [
                ['Assistant Commandant', 'Group A', '56,100 - 2,34,000 (Level 10)'],
                ['ASI (CAPF)', 'Group B', '53,100 - 2,28,400 (Level 10)'],
            ]
        },
        {
            type: 'faq',
            items: [
                {
                    q: 'Is there negative marking?',
                    a: 'Yes, 0.25 mark deducted for each wrong answer in Tier 1.',
                },
                {
                    q: 'What happens after selection?',
                    a: 'Selected candidates undergo training at CAPF academies.',
                },
            ]
        }
    ]
};