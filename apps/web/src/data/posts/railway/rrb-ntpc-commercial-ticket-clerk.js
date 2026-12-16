// RRB NTPC Commercial Cum Ticket Clerk - Individual post file
export default {
    slug: 'rrb-ntpc-commercial-ticket-clerk',
    title: 'Commercial Cum Ticket Clerk',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'RRB NTPC Commercial Cum Ticket Clerk',
        organization: 'Railway Recruitment Board (RRB)',
        jobProfile: 'Supports passenger ticketing and commercial work at railway stations',
        careerGrowth: 'Promotion to Senior Commercial Cum Ticket Clerk, Section Officer',
        currentRecruitment: 'Part of RRB NTPC undergraduate stream. Check current CEN for availability.',
        source: 'https://rrbmumbai.gov.in/CEN07_2025.php',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Commercial Cum Ticket Clerks support passenger ticketing and commercial work at railway stations. The post is part of the NTPC undergraduate stream when included in the applicable CEN.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Level 2' },
                { label: 'Stream', value: 'Undergraduate NTPC' },
                { label: 'Type', value: 'Non-Technical' },
            ]
        },
        {
            type: 'image',
            src: '/images/railway-commercial-ticket.jpg',
            alt: 'Commercial Cum Ticket Clerk at railway station',
            caption: 'Commercial Cum Ticket Clerk assisting passengers'
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', '18 to 30 years'],
                ['Education', '12th pass with specified marks'],
                ['Language', 'Knowledge of Hindi/English as required'],
            ]
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Issue and check tickets for passengers',
                'Maintain commercial records and revenue',
                'Assist passengers with ticket queries',
                'Handle cash transactions and bookings',
                'Coordinate with other station staff',
            ]
        },
        {
            type: 'faq',
            items: [
                {
                    q: 'Is 12th qualification enough?',
                    a: 'Yes, 12th (+2) is the base qualification, subject to marks condition and exemptions specified in current CEN.'
                },
                {
                    q: 'Is 50% required?',
                    a: { text: 'Current CEN states 50% aggregate with specified exemption categories.', tone: 'accent' }
                },
                {
                    q: 'Who gets exemption from the 50% requirement?',
                    a: 'SC/ST, PwBD, Ex-servicemen and candidates with qualification higher than 12th as applicable.'
                },
            ]
        }
    ]
};