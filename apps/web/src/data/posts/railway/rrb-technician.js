// RRB Technician - Individual post file
export default {
    slug: 'rrb-technician',
    title: 'RRB Technician',
    lastVerifiedAt: '2024-10-15',
    metadata: {
        exam: 'RRB Technician Examination',
        organization: 'Railway Recruitment Board (RRB)',
        jobProfile: 'Technical maintenance and repair of railway equipment',
        careerGrowth: 'Senior Technician, Assistant Engineer',
        currentRecruitment: 'Under ALP and Technician notification. ITI qualification required.',
        source: 'https://rrbmumbai.gov.in',
    },
    blocks: [
        {
            type: 'overview',
            title: 'Job Overview',
            content: 'Railway Technicians inspect, maintain and repair notified electrical, mechanical, signal, telecom or other railway equipment. Grade and trade requirements differ between Technician categories.'
        },
        {
            type: 'quickFacts',
            title: 'Quick Facts',
            items: [
                { label: 'Level', value: 'Level 4-6' },
                { label: 'Stream', value: 'Trade/Technical' },
                { label: 'Qualification', value: '10th + ITI in notified trade' },
            ]
        },
        {
            type: 'table',
            heading: 'Eligibility Criteria',
            headers: ['Parameter', 'Requirement'],
            rows: [
                ['Age', '18 to 30 years'],
                ['Education', 'Class 10 plus ITI in accepted trade'],
            ]
        },
        {
            type: 'table',
            heading: 'Selection Process',
            headers: ['Stage', 'Details'],
            rows: [
                ['CBT 1', 'Common screening test'],
                ['CBT 2', 'Trade specific paper - Qualifying'],
                ['Document Verification', 'Qualifying'],
                ['Medical', 'Qualifying'],
            ]
        },
        {
            type: 'steps',
            heading: 'Job Responsibilities',
            items: [
                'Inspect and maintain railway equipment',
                'Perform preventive maintenance and testing',
                'Troubleshoot faults and repairs',
                'Keep technical records and reports',
                'Follow safety procedures and quality standards',
            ]
        },
    ]
};