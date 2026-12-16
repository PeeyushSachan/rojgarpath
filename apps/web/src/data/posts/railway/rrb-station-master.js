export default {
    slug: 'rrb-station-master',
    title: 'RRB NTPC Station Master',
    tags: ['Pay Level 6', 'Graduate post', 'CBT 1 + CBT 2 + CBAT'],
    metadata: {
        exam: 'RRB NTPC Station Master',
        organization: 'Railway Recruitment Board (RRB)',
        jobProfile: 'Station operations, train movement and signalling',
        careerGrowth: 'Senior Station Master, Divisional Revenue Manager',
        currentRecruitment: 'Check the current RRB notification for vacancies and eligibility.',
        source: 'https://www.rrbcdg.gov.in/',
    },
    blocks: [
        {
            type: 'overview',
            content: 'Station Master is a Level 6 non-technical railway post responsible for train movement, signalling and station operations. Recruitment is conducted by RRB through CBT 1, CBT 2 and CBAT.',
        },
        {
            type: 'quickFacts',
            items: [
                { label: 'Eligibility', value: 'Indian citizens aged 18 to 33 years, with age relaxation as per government rules.' },
                { label: 'Salary', value: 'Pay Level 6 with basic pay of ₹35,400 per month, plus applicable allowances such as DA, HRA and TA.' },
                { label: 'Medical Standard', value: { text: 'A2', tone: 'accent', note: '6/9 distance vision in each eye without glasses' } },
                { label: 'Qualification Details', value: 'Graduation (B.A., B.Sc., B.Com., B.Tech. or equivalent) in any discipline from a recognized university.' },
            ],
        },
        {
            type: 'examPattern',
            stages: [
                {
                    name: 'Pre (CBT 1)',
                    rows: [
                        ['Mathematics', '30 Marks'],
                        ['General Intelligence & Reasoning', '30 Marks'],
                        ['General Awareness', '40 Marks'],
                    ],
                    total: '100 Questions | 100 Marks | 90 Minutes',
                },
                {
                    name: 'Mains (CBT 2)',
                    rows: [
                        ['Mathematics', '35 Marks'],
                        ['General Intelligence & Reasoning', '35 Marks'],
                        ['General Awareness', '50 Marks'],
                    ],
                    total: '120 Questions | 120 Marks | 90 Minutes',
                },
            ],
        },
        {
            type: 'faq',
            items: [
                {
                    q: 'Who can apply for the Station Master post?',
                    a: 'Indian citizens with a graduation degree in any discipline can apply. The age limit is 18 to 33 years, with relaxation as per government rules. Check the current RRB notification for the applicable dates and conditions.',
                },
                {
                    q: 'What is the selection process for Station Master?',
                    a: 'CBT 1 is a screening test. Shortlisted candidates take CBT 2 and the Computer Based Aptitude Test (CBAT), followed by document verification and an A2 medical examination.',
                },
                {
                    q: 'What is the salary of a Station Master?',
                    a: 'Basic pay starts at ₹35,400 per month at Pay Level 6. Allowances vary by posting and duties. Benefits include railway quarters, passes, NPS and medical care.',
                },
                {
                    q: 'Can candidates who wear glasses become a Station Master?',
                    a: 'CEN 06/2025 specifies 6/9 distance vision in each eye without glasses. Check the additional near, colour, binocular and night vision requirements.',
                },
                {
                    q: 'Is there negative marking in the CBT?',
                    a: 'Yes, one-third of a mark is deducted for each wrong answer. Confirm the marking scheme in the current RRB notification.',
                },
                {
                    q: 'Where can I find the syllabus and the latest notification?',
                    a: 'Use the link below to open the official RRB website and select the current NTPC graduate recruitment notice.',
                },
            ],
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Register on the RRB portal for graduate posts.',
                'Choose post preferences based on merit and availability.',
                'Appear for the CBTs and aptitude test as scheduled.',
                'Complete document verification with original certificates.',
            ],
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Control train movement and signalling at the station.',
                'Ensure passenger safety and security.',
                'Maintain station rules and regulations.',
                'Coordinate shunting and running operations.',
                'Handle emergencies and incidents.',
            ],
        },
    ],
};
