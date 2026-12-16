// RRB ALP Assistant Loco Pilot - Individual post file
export default {
    slug: 'rrb-alp-assistant-loco-pilot',
    title: 'RRB ALP (Assistant Loco Pilot)',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'RRB Assistant Loco Pilot',
        organization: 'Railway Recruitment Board (RRB)',
        jobProfile: 'Assistant Loco Pilot operates locomotives',
        careerGrowth: 'Loco Pilot Goods, Passenger, Mail and Express',
        currentRecruitment: 'Technical recruitment through ALP and technician notification.',
        source: 'https://rrbmumbai.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Assistant Loco Pilots operate locomotives along with the loco pilot and are recruited from ITI and diploma holders in mechanical, electrical and automobile trades.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Level 2' },
                { label: 'Stream', value: 'Technical/Technical' },
                { label: 'Qualification', value: '10th + ITI or Diploma' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', '18 to 30 years'],
                ['Education', 'Class 10 plus ITI in a notified trade', 'OR', '3 year diploma in engineering'],
                ['Medical', { text: 'Standard A1: 6/6 distant vision, normal colour perception', tone: 'accent' } ],
            ]
        },
        {
            type: 'table',
            heading: 'Selection Process',
            headers: ['Stage', 'Details'],
            rows: [
                ['CBT 1', 'Common screening test - 75 Qs / 60 min'],
                ['CBT 2 A', 'Maths, Reasoning, General Science - 100 Qs / 90 min'],
                ['CBT 2 B', 'Trade specific questions - 75 Qs / 60 min (qualifying)'],
                ['CBAT', 'Computer Based Aptitude Test - Merit component'],
            ]
        },
        {
            type: 'steps',
            heading: 'Application Process',
            items: [
                'Apply against the ALP and technician notification',
                'Choose trade and zone preferences during registration',
                'Upload ITI or diploma certificate and appear for all stages',
                'Clear A1 medical before appointment',
            ]
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Assist loco pilot in train operation',
                'Check signals and safety devices',
                'Handle passenger comfort and emergency procedures',
                'Maintain cleanliness and discipline in coaches',
                'Coordinate with station staff during stops',
            ]
        },
        {
            type: 'image',
            src: '/images/railway-alp.jpg',
            alt: 'Assistant Loco Pilot in locomotive cabin',
            caption: 'Assistant Loco Pilot at control panel'
        },
        {
            type: 'table',
            heading: 'Salary & Career',
            headers: ['Component', 'Details'],
            rows: [
                ['Basic Pay', 'Pay Level 2, ₹19,900 rising with running allowance'],
                ['Gross Salary', '₹35,000 to ₹40,000 with kilometre allowance'],
                ['Promotion', 'Loco Pilot Goods, Passenger, Mail and Express'],
            ]
        },
    ]
};