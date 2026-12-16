import { guide, paper, level, graduate, rail, railwayPortal, rrbPenalty } from './shared.js';

const ntpcG = ['RRB CEN 06/2025 · NTPC Graduate', 'https://rrbajmer.gov.in/Upload_PDF/Final%20CEN%2006_2025_21-10-2025_Publish_compressed-638966585099809472.pdf'];
const ntpcUG = rail('07/2025 · NTPC Undergraduate', '2025/07-NTPCUG/072025NTPCUG-CEN');
const ntpcPapers = [
    paper('Pre (CBT 1)', { Mathematics: 30, 'General Intelligence & Reasoning': 30, 'General Awareness': 40 }, '100 questions · 100 marks · 90 minutes'),
    paper('Mains (CBT 2)', { Mathematics: 35, 'General Intelligence & Reasoning': 35, 'General Awareness': 50 }, '120 questions · 120 marks · 90 minutes'),
];
const ntpcSyllabus = 'Practise percentages, time and work, geometry, series, coding, syllogisms and data interpretation. For awareness cover current affairs, school science, geography, the Constitution and transport in India.';
const typing = 'Typing is qualifying. The benchmark is 30 words per minute in English or 25 in Hindi on a computer, subject to the exemption rules.';
const aptitude = 'After CBT 2, shortlisted candidates take CBAT. Each test battery requires a T-score of at least 42. Final merit uses 70% CBT 2 and 30% CBAT.';
const twelfth = 'Class 12 or equivalent with 50% aggregate. The notice waives the 50% condition for SC, ST, PwBD and ex-servicemen and candidates with qualifications above Class 12.';
const fitness = {
    A2: 'Unaided distance vision of 6/9 in each eye. Additional vision tests and corrective-surgery restrictions apply.',
    A3: 'The railway medical examination includes distance, near and colour vision requirements.',
    B2: 'The CEN lists distance and near vision limits, including limits for corrective lenses.',
    C2: 'The railway medical board checks the C2 vision and fitness requirements.',
};
const railwayGuide = fields => guide({ marking: rrbPenalty, portal: railwayPortal, ...fields });
function ntpc(title, grade, code, overview, faq, options = {}) {
    const ug = grade <= 3;
    const skill = options.typing ? typing : options.aptitude ? aptitude : '';
    return railwayGuide({
        title, group: 'RRB NTPC', overview, faq, heading: options.heading,
        aliases: ['RRB NTPC ' + title, options.aliases].filter(Boolean).join(' '),
        tags: ['Pay Level ' + grade, ug ? 'Class 12' : 'Graduate post', 'CBT 1 + CBT 2' + (options.typing ? ' + Typing' : options.aptitude ? ' + CBAT' : '')],
        age: (ug ? '18–30' : '18–33') + ' years on 1 January 2026, before category relaxations. Indian citizens and candidates meeting the other CEN nationality conditions may apply.',
        pay: options.pay || level(grade), qualification: ug ? twelfth : graduate, medical: [code, fitness[code]],
        ref: ug ? ntpcUG : ntpcG, stages: ntpcPapers, syllabus: ntpcSyllabus,
        selection: ['CBT 1 shortlists candidates for CBT 2.', skill, 'Document verification and railway medical examination follow.'].filter(Boolean).join(' '),
        extraFaq: [
            ['What is the starting salary?', (options.pay || level(grade)) + ' Take-home pay depends on posting, allowances and deductions.'],
            ...(!options.visionFaq ? [['Which medical category applies?', code + '. ' + fitness[code]]] : []),
            ...(options.extraFaq || []),
        ],
    });
}

const nonTechnical = [
    railwayGuide({
        title: 'RRB NTPC', tags: ['Non-technical', 'Class 12 or degree', 'Two CBTs'],
        overview: 'RRB NTPC covers passenger services, station operations, accounts and clerical jobs. Choose the graduate or undergraduate notice before ordering post preferences.',
        age: 'Graduate posts use 18–33 years and undergraduate posts 18–30 on 1 January 2026, with notified relaxations.',
        qualification: 'A degree for graduate posts or Class 12 with the marks and exemptions in CEN 07/2025 for undergraduate posts.',
        pay: 'Levels 2–6. Starting monthly basic pay ranges from ₹19,900 to ₹35,400 by post.',
        medical: 'A2 for Station Master and Goods Train Manager, B2 for commercial roles, A3 for Trains Clerk and C2 for notified typing posts.',
        stages: ntpcPapers, selection: 'Two CBTs, a post-specific typing or aptitude test where required, document verification and medical examination.',
        syllabus: ntpcSyllabus, ref: ntpcG, extraFacts: [['Undergraduate notice', { text: ntpcUG[0], href: ntpcUG[1] }]],
        faq: ['Is there one form for both levels?', 'Graduate and undergraduate recruitment have separate CENs and applications. Check your qualifications for each before applying.'],
    }),
    ntpc('Commercial Cum Ticket Clerk', 3, 'B2', 'Commercial clerks issue tickets, reconcile booking transactions and answer passenger enquiries at stations.', ['Is a typing test required?', 'CEN 07/2025 requires two CBTs for this post. The typing stage is reserved for the two clerk-cum-typist categories.'], {
        extraFaq: [
            ['Do I need a degree?', 'This is an undergraduate NTPC post. The Class 12 marks rule and its listed exemptions apply.'],
            ['Is there an interview or physical efficiency test?', 'Neither carries a stage in this selection. The B2 railway medical examination is required.'],
            ['Can I choose my posting?', 'You can indicate preferences in the application. The railway decides the actual assignment based on allocation and service needs.'],
        ],
    }),
    ntpc('Accounts Clerk Cum Typist', 2, 'C2', 'Accounts clerks enter vouchers, maintain ledgers and type correspondence in railway accounts offices.', ['How fast must I type?', typing], {
        typing: true, extraFaq: [
            ['Do typing marks count towards merit?', 'The test is qualifying. CBT 2 scores determine merit among candidates who qualify or have an approved exemption.'],
            ['What if I fail the typing test?', 'Candidates who must take the test need to pass it to remain eligible for this post.'],
            ['How can I prepare for the skill test?', 'Practise timed passages in your chosen language on a computer without spelling or editing aids.'],
        ],
    }),
    ntpc('Junior Clerk Cum Typist', 2, 'C2', 'Junior clerks record inward and outward mail, maintain office files and prepare typed returns for railway units.', ['Does typing add to the merit score?', 'Typing is a qualifying skill test. CBT 2 determines merit among qualified candidates.'], { typing: true }),
    ntpc('Trains Clerk', 2, 'A3', 'Trains clerks record vehicle movements, check train composition and prepare operational records at stations and yards.', ['Is this a desk-only post?', 'The work can include yards and station shifts. The A3 medical category applies even though the title includes clerk.']),
    ntpc('Station Master', 6, 'A2', 'Station Masters coordinate train movements, signalling and station staff. This graduate railway post requires two computer-based tests and an aptitude assessment.', ['Can I qualify with glasses?', 'The A2 distance standard requires 6/9 in both eyes without glasses. The railway medical board also checks colour, binocular and night vision.'], {
        heading: 'RRB NTPC Station Master', aliases: 'RRB Station Master Railway Station Master', aptitude: true, visionFaq: true,
        pay: 'Level 6 · ₹35,400 starting monthly basic pay plus DA, HRA and transport allowance as applicable.',
        extraFaq: [
            ['How do I apply?', 'Select the graduate NTPC notice, choose one RRB and list eligible posts in your preferred order. Keep your degree and the prescribed vision certificate ready for the relevant stages.'],
            ['What are the day-to-day responsibilities?', 'Coordinate arrivals and departures, supervise station records, work with operating staff and manage passenger safety during shifts.'],
        ],
    }),
    ntpc('Junior Account Assistant Cum Typist', 5, 'C2', 'Junior Accounts Assistants check bills, reconcile entries and prepare financial returns for railway units.', ['Is a commerce degree compulsory?', 'The graduate notice accepts a recognised degree in any discipline. Computer typing proficiency is also required.'], { typing: true }),
    ntpc('Senior Clerk Cum Typist', 5, 'C2', 'Senior clerks maintain registers, prepare departmental correspondence and check office records.', ['Can I choose the typing language?', typing], { typing: true }),
    ntpc('Chief Commercial Cum Ticket Supervisor', 6, 'B2', 'Commercial supervisors oversee booking counters, revenue records and passenger-facing commercial work.', ['Does the Station Master CBAT apply?', 'No. The commercial supervisor route proceeds from CBT 2 to verification and medical examination.']),
    ntpc('Goods Train Manager', 5, 'A2', 'Goods Train Managers coordinate freight train operations with station and locomotive staff and complete train records.', ['Is this the former Goods Guard role?', 'Goods Train Manager is the current recruitment title commonly searched as Goods Guard. Use the category name in the CEN when choosing preferences.'], { heading: 'RRB NTPC Goods Train Manager', aliases: 'Goods Guard' }),
    ntpc('Traffic Assistant', 4, 'A2', 'Traffic Assistants support train regulation, operating communication and shift records in the notified railway unit.', ['Does this post have an aptitude test?', aptitude], { aptitude: true }),
    railwayGuide({
        title: 'Senior Commercial Cum Ticket Clerk', tags: ['Earlier title', 'Commercial', 'Graduate route'],
        overview: 'This older commercial post title still appears in railway study material. The comparable graduate commercial vacancy in CEN 06/2025 is Chief Commercial Cum Ticket Supervisor.',
        age: 'For the 2025 supervisor route, 18–33 years on 1 January 2026 before relaxations.',
        pay: 'The current comparator is Level 6 with ₹35,400 initial basic. The older title has no separate pay entry in this CEN.',
        medical: ['B2', 'For the commercial supervisor category in CEN 06/2025'], qualification: graduate,
        stages: ntpcPapers, ref: ntpcG, syllabus: ntpcSyllabus, selection: 'For the advertised supervisor route, two CBTs precede verification and medical assessment.',
        faq: ['Which title should I select?', 'Use the exact post and category number in the vacancy table. The undergraduate Commercial Cum Ticket Clerk has different pay and education requirements.'],
    }),
];

const levelOne = [
    ['RRB Group D (Level 1)', 'Group D covers entry-level posts in engineering, operations, workshops and maintenance teams.', 'Post-specific. Compare the medical column for every preference in Annexure A.', 'Can I choose any department?', 'Only list eligible posts available to your selected railway. Check suitability and the medical category for each preference.'],
    ['Track Maintainer Grade IV', 'Track Maintainers work outdoors with engineering teams on railway track inspections and routine upkeep.', 'B1 for Trackmaintainer IV. The railway medical board assesses vision and fitness.', 'Is this a workshop post?', 'It is a field role under engineering. Expect outdoor work and shifts.'],
    ['Pointsman', 'Pointsman B works with station and yard teams during train movements and shunting.', 'A2 for Pointsman B, including unaided vision requirements.', 'Is a separate NTPC aptitude test required?', 'This is a Level 1 selection with CBT and physical efficiency testing. It does not use the Station Master CBAT.'],
    ['Assistant / Assistant Pointsman', 'Assistant roles are listed separately by department. For yard duties look for Pointsman B in the traffic department.', 'Pointsman B uses A2. Assistants must match the medical code against the specific department row.', 'Do all assistants do the same work?', 'No. Workshop, electrical, engineering and traffic duties differ. Select by the listed department and category number.'],
].map(([title, overview, medical, q, a]) => railwayGuide({
    title, overview, medical, faq: [q, a], tags: ['Level 1', 'Class 10 / ITI', 'CBT + PET'],
    ref: rail('09/2025 · Level 1', '2025/09-LVL1/092025-CEN'), age: '18–33 years as on 1 January 2026 before relaxations.',
    qualification: 'Class 10, ITI, equivalent qualification or a National Apprenticeship Certificate from NCVT, as specified for the post.', pay: level(1),
    stages: [paper('Level 1 CBT', { 'General Science': 25, Mathematics: 25, Reasoning: 30, 'Awareness & current affairs': 20 }, '100 questions · 100 marks · 90 minutes')],
    selection: 'CBT followed by qualifying physical efficiency test (PET), document checks and medical assessment. The CEN lists PET exemptions.',
    syllabus: 'Revise Class 10 science, fractions and ratios, mensuration, number patterns, reasoning and current events. Review the PET requirements before selecting posts.',
}));

const engineering = [
    ['Junior Engineer (JE)', 'Junior Engineers supervise technical works, verify estimates and record inspection results in their assigned discipline.', 'Three-year diploma or accepted engineering degree in the branch specified for the chosen JE category.', 'Depends on the JE department. Check the specific category code in Annexure A.', 'Can I apply with any engineering branch?', 'Branch combinations are listed separately for each JE post. Match the exact qualification and exam group.'],
    ['Depot Material Superintendent (DMS)', 'DMS staff manage inventories, issue material to workshops and reconcile depot stock records.', 'Three-year engineering diploma in an eligible discipline or the accepted higher engineering qualification.', 'C1 for the stores depot category.', 'Which technical paper applies?', 'Use the examination group mapped to the engineering qualification declared in your application.'],
    ['Chemical & Metallurgical Assistant (CMA)', 'CMAs test materials and prepare laboratory reports for railway engineering and production units.', 'BSc with both Physics and Chemistry and at least 45% marks, in one of the combinations listed in Annexure A.', 'B1 for the chemical and metallurgical category.', 'Will a degree in only one of the two sciences work?', 'Both Physics and Chemistry must appear in the degree combination accepted by the notice.'],
].map(([title, overview, qualification, medical, q, a]) => railwayGuide({
    title, overview, qualification, medical, faq: [q, a], ref: rail('05/2025 · JE, DMS and CMA', '2025/05-JE/052025JE-CEN'),
    aliases: 'RRB ' + (title.match(/\((\w+)\)$/)?.[1] || title),
    age: '18–33 years on 1 January 2026 before notified relaxations.', pay: level(6), tags: ['Level 6', 'Technical', 'Two CBTs'],
    stages: [
        paper('CBT 1', { Mathematics: 30, Reasoning: 25, 'General Awareness': 15, 'General Science': 30 }, '100 questions · 100 marks · 90 minutes'),
        paper('CBT 2', { Awareness: 15, 'Physics & chemistry': 15, Computers: 10, Environment: 10, 'Technical abilities': 100 }, '150 questions · 150 marks · 120 minutes'),
    ],
    selection: 'CBT 1 screens candidates. CBT 2 is used for shortlisting for document verification and medical assessment.',
    syllabus: 'Study arithmetic, reasoning and school science first. For CBT 2 use the technical syllabus for your engineering or CMA exam group, plus computing and pollution control.',
}));

const technical = [
    railwayGuide({
        title: 'Assistant Loco Pilot (ALP)', aliases: 'RRB ALP', tags: ['Level 2', 'Technical', 'CBT + CBAT'],
        overview: 'An Assistant Loco Pilot supports the locomotive crew in train operations. The technical qualification, trade paper and A1 medical standard are central to eligibility.',
        ref: rail('01/2025 · ALP', '2025/01-ALP/Detailed_CEN_01-2025_ALP'), age: '18–30 years before applicable relaxations.',
        qualification: 'Matriculation with a listed ITI trade or completed Act Apprenticeship, or the notified mechanical, electrical, electronics or automobile engineering diploma or degree route.',
        medical: ['A1', 'Includes unaided vision and colour, binocular and night vision tests'], pay: level(2),
        stages: [
            paper('CBT 1', { 'Mathematics, reasoning, science and awareness': 75 }, '75 questions · 60 minutes'),
            paper('CBT 2', { 'Part A · maths, reasoning and engineering': 100, 'Part B · trade test': 75 }, 'Part A · 90 min | Part B · 60 min'),
        ],
        selection: 'CBT 1, CBT 2, aptitude test, document verification and A1 examination. Part B requires 35% to qualify. CBT 2 Part A and CBAT carry 70% and 30% of final merit.',
        syllabus: 'Revise basic measurements, engineering drawing, energy, electricity, arithmetic and reasoning. Use the DGT syllabus for the selected Part B trade.',
        faq: ['Can I choose any trade in Part B?', 'Use the trade linked to your ITI or the options matching your engineering qualification in the notification.'],
    }),
    ...[false, true].map(signal => railwayGuide({
        title: signal ? 'Technician Grade I Signal' : 'Technician', group: 'RRB ALP & TECHNICIAN',
        heading: signal ? 'RRB Technician Grade I Signal' : 'RRB Technician Grade III', aliases: signal ? 'RRB Technician signal' : 'RRB Technician Grade III',
        overview: signal ? 'Signal technicians work on railway signalling systems and record inspections under the signal and telecom department.' : 'Grade III technicians carry out trade-based maintenance and workshop duties. A fitter vacancy and an electrician vacancy can accept different trade certificates.',
        ref: rail('02/2025 · Technicians', '2025/02-TECH/022025-CEN'), age: signal ? '18–33 years before relaxations.' : '18–30 years before relaxations.',
        qualification: signal ? 'Listed BSc subjects such as physics, electronics, computer science, IT or instrumentation, or the accepted diploma or engineering degree in the specified streams.' : 'Typically Class 10 plus the notified ITI or completed Act Apprenticeship. Check the exact trade and any alternative listed in Annexure A.',
        medical: signal ? ['B1', 'Signal technician category'] : 'The medical code varies by trade and department. Use the row of the category you select in Annexure A.',
        pay: level(signal ? 5 : 2), tags: [signal ? 'Level 5' : 'Level 2', signal ? 'Signal' : 'Trade posts', 'Single CBT'],
        stages: [paper('Technician CBT', signal ? { Awareness: 10, Reasoning: 15, Computers: 20, Mathematics: 20, 'Basic science & engineering': 35 } : { Mathematics: 25, Reasoning: 25, Science: 40, Awareness: 10 }, '100 questions · 90 minutes')],
        selection: 'A separate CBT for the pay level is followed by document verification and the applicable railway medical examination.',
        syllabus: signal ? 'Focus on measurements, electronics, circuits, computing, school mathematics and analytical reasoning.' : 'Cover Class 10 physics, chemistry and life science, arithmetic, series, coding and current affairs.',
        faq: ['Does this selection include the ALP aptitude test?', 'No. The technician notice sets a single CBT for each pay level.'],
    })),
];
const rpf = [false, true].map(si => railwayGuide({
    title: si ? 'RPF Sub Inspector (SI)' : 'RPF Constable',
    overview: si ? 'Sub Inspectors supervise Railway Protection Force teams and coordinate passenger and railway property protection.' : 'RPF constables undertake station and train duties to support passenger and railway property protection.',
    tags: [si ? 'Level 6' : 'Level 3', si ? 'Graduate' : 'Class 10', 'CBT + PET / PMT'],
    ref: si ? rail('RPF 01/2024', 'rpf202401/CEN%202024-01%20RPF-SI') : rail('RPF 02/2024', 'rpf202402/CEN%202024-02%20RPF-Const'),
    age: (si ? '20–28' : '18–28') + ' years on 1 July 2024 including the one-time three-year concession. Recheck the next notice.',
    qualification: si ? graduate : 'Class 10 or equivalent from a recognised board.', medical: ['B1', 'RPF-specific medical exclusions and physical measurement rules apply'], pay: level(si ? 6 : 3),
    stages: [paper('RPF computer-based test', { 'General Awareness': 50, Arithmetic: 35, Reasoning: 35 }, '120 questions · 120 marks · 90 minutes')],
    selection: 'CBT merit determines shortlisting for qualifying physical efficiency and measurement tests, verification and medical assessment.',
    syllabus: 'Practise percentages, time and distance, non-verbal reasoning, analogies, history, geography, polity, science and current affairs.',
    faq: ['Does the physical test add to my marks?', 'PET and PMT are qualifying stages. Meet the category standards set out for your post.'],
}));
const paramedical = [
    ['Nursing Superintendent', '20–40', 7, 'C1', 'Registered nurse and midwife with a recognised three-year GNM course, or BSc Nursing under the CEN rules.', 'Coordinates ward care, clinical records and nursing teams in railway hospitals.', 'Nursing foundations, adult health, community health, maternal and child health, mental health and nursing management.'],
    ['Pharmacist (Entry Grade)', '20–35', 5, 'C2', 'Class 12 Science plus Diploma in Pharmacy, or BPharm, with pharmacist registration under the Pharmacy Act.', 'Handles dispensary records, pharmacy stock and prescription fulfilment in railway medical units.', 'Pharmaceutics, pharmacology, pharmaceutical chemistry, hospital pharmacy and pharmacy law.'],
    ['Dialysis Technician', '20–33', 6, 'B1', 'BSc plus a haemodialysis diploma or two years of documented in-house haemodialysis training or experience in a reputed institution.', 'Supports dialysis services in railway hospitals and maintains clinical equipment and session records.', 'Renal anatomy, dialysis technology, patient monitoring and infection control.'],
].map(([title, age, grade, code, qualification, overview, syllabus]) => railwayGuide({
    title, group: 'Railway paramedical', heading: 'RRB ' + title, tags: ['Level ' + grade, 'Paramedical', 'CBT'],
    ref: rail('03/2025 · Paramedical', '2025/03-PMED/CEN%2003_2025'), age: age + ' years before applicable relaxations.', qualification, overview,
    pay: level(grade), medical: [code, 'Railway paramedical post standard'], syllabus,
    stages: [paper('Paramedical CBT', { 'Professional ability': 70, 'General awareness': 10, 'Arithmetic & reasoning': 10, 'General science': 10 }, '100 questions · 90 minutes')],
    selection: 'CBT followed by document verification, including registration or clinical training evidence where specified, and medical examination.',
    faq: ['How much of the test is job-specific?', 'The professional section carries 70 of the 100 marks. Use the syllabus against your own category in the annexure.'],
}));
export default [
    ...nonTechnical, ...levelOne, ...technical, ...engineering, ...rpf, ...paramedical,
    railwayGuide({
        title: 'Section Controller', heading: 'RRB Section Controller', group: 'Operations', tags: ['Level 6', 'Graduate', 'CBT + CBAT'],
        overview: 'Section Controllers coordinate train schedules, track running delays and communicate with stations from a railway control office.',
        ref: rail('04/2025 · Section Controller', '2025/04-SCTRL/CEN042024-SectionController'), age: '20–33 years on 1 January 2026 before relaxations.', qualification: graduate,
        pay: level(6), medical: ['A2', fitness.A2],
        stages: [paper('Computer-based test', { 'Analysis & mathematics': 60, 'Logical capability': 20, 'Mental reasoning': 20 }, '100 questions · 100 marks · 120 minutes')],
        selection: 'CBT, qualifying battery scores in CBAT, document verification and medical examination. Merit combines CBT and CBAT scores.',
        syllabus: 'Practise arithmetic, data interpretation, analytical puzzles, logical structure and mental reasoning.',
        faq: ['Is this part of NTPC?', 'Section Controller has a separate employment notice and test. It requires its own application.'],
    }),
];
