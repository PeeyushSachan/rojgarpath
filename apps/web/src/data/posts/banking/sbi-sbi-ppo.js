// SBI PO - Probationary Officer
export default {
    slug: 'sbi-ppo',
    title: 'SBI PO',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'State Bank of India Probationary Officer',
        organization: 'State Bank of India (SBI)',
        jobProfile: 'Probationary Officer in SBI branches',
        careerGrowth: 'Branch Manager, Business Development Manager, Specialist Officer',
        currentRecruitment: 'Annual exam for graduate candidates seeking officer positions in SBI.',
        source: 'https://sbicareers.sbi',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'The State Bank of India Probationary Officer examination recruits management trainees for various officer positions in the country\'s largest bank.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group A (Management Cadre)' },
                { label: 'Education', value: 'Graduate degree' },
                { label: 'Language', value: 'English and Local language' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '20 to 28 years', tone: 'accent' } ],
                ['Education', 'Bachelor degree from recognized university' ],
                ['Relaxation', 'Available for reserved categories as per SBI rules' ],
            ]
        },
        {
            type: 'table',
            heading: 'Exam Pattern',
            headers: ['Section', 'Questions', 'Marks/Duration'],
            rows: [
                ['English Language', '30', '75 marks / 35 min'],
                ['Quantitative Aptitude', '35', '87.5 marks / 50 min'],
                ['Reasoning', '35', '87.5 marks / 50 min'],
                ['Data Analysis & Interpretation', '35', '87.5 marks / 60 min'],
                ['General Awareness', '35', '87.5 marks / 35 min'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply online on SBI Careers website',
                'Pay application fee and upload documents',
                'Appearing for online examination',
                'Clear interview and document verification',
                'Join as Management Trainee for 3 years',
            ]
        },
        {
            type: 'table',
            heading: 'Pay & Scale',
            headers: ['Component', 'Amount'],
            rows: [
                ['Starting Salary', '₹44,900 per month' ],
                ['Total CTC', '₹1.79 Lakhs per annum' ],
                ['Allowances', 'HRA, DA, CA, Special Allowances' ],
            ]
        },
    ]
};