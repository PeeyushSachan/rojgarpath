// SSC CHSL - Combined Higher Secondary Level Exam
export default {
    slug: 'ssc-chsl',
    title: 'SSC CHSL',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'SSC Combined Higher Secondary Level Examination',
        organization: 'Staff Selection Commission (SSC)',
        jobProfile: 'Lower Division Clerk, Junior Secretariat Assistant, Postal Assistant',
        careerGrowth: 'Departmental promotion, clerical cadre',
        currentRecruitment: 'Annual exam for Class 12 qualified candidates.',
        source: 'https://ssc.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'The Combined Higher Secondary Level examination recruits Lower Division Clerk, Junior Secretariat Assistant, Postal Assistant and Data Entry Operator in central departments.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Group C' },
                { label: 'Education', value: 'Class 12 pass' },
                { label: 'Type', value: 'Clerical/Administrative' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', { text: '18 to 27 years', tone: 'accent' } ],
                ['Education', 'Class 12 pass in any stream' ],
                ['Typing', { text: '35 wpm English or 30 wpm Hindi', tone: 'accent' } ],
            ]
        },
        {
            type: 'table',
            heading: 'Exam Pattern',
            headers: ['Tier', 'Sections', 'Marks/Duration'],
            rows: [
                ['Tier 1', 'Objective test', '200 marks / 60 min'],
                ['Tier 2 Section 1', 'Maths and Reasoning', '180 marks'],
                ['Tier 2 Section 2', 'English and General Awareness', '180 marks'],
                ['Tier 2 Section 3', 'Skill/typing test - Qualifying', ''],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply via SSC one-time registration during notified window',
                'Choose post preference: LDC, JSA, PA/SA or DEO',
                'Appear for Tier 1 and shortlisted candidates take Tier 2',
                'Complete typing or skill test and document verification',
            ]
        },
        {
            type: 'table',
            heading: 'Popular Posts',
            headers: ['Post', 'Level', 'Pay (₹)'],
            rows: [
                ['LDC', 'Level 2', '19,900 - 63,200'],
                ['JSA', 'Level 2', '19,900 - 63,200'],
                ['Postal Assistant', 'Level 4', '25,500 - 81,100'],
                ['DEO', 'Level 4', '25,500 - 81,100'],
            ]
        },
        {
            type: 'faq',
            items: [
                {
                    q: 'Is typing mandatory for all posts?',
                    a: 'Yes, typing test is mandatory for LDC, JSA and PA posts. DEO has skill test instead.'
                },
                {
                    q: 'Can I apply for multiple posts?',
                    a: 'Yes, you can apply for multiple posts in the same application.',
                },
                {
                    q: 'Is there negative marking?',
                    a: 'Yes, 0.25 mark deducted for each wrong answer in Tier 1.',
                },
            ]
        }
    ]
};