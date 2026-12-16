import { guide, paper, graduate, bankMedical, bankPenalty } from './shared.js';

const ibps = 'https://www.ibps.in/';
const sbi = 'https://sbi.bank.in/web/careers/current-openings';
const rbi = 'https://opportunities.rbi.org.in/';
const officerPay = 'Scale I starts at ₹48,480 basic per month plus applicable bank allowances.';
const clerkPay = 'Clerical scale starting at ₹24,050 basic per month plus applicable allowances.';
const bank = data => guide({ qualification: graduate, medical: bankMedical, marking: bankPenalty, portal: ibps, ...data });
const common = 'Practise timed reading comprehension, arithmetic, data interpretation, seating arrangements and syllogisms. Add banking awareness and current affairs for mains.';
const clericalPre = paper('Prelims', { English: 30, 'Numerical ability': 35, Reasoning: 35 }, '100 questions · 100 marks · 60 minutes');
const language = 'Check the local language for the state or circle before applying. The bank tests proficiency unless you qualify for the documentary exemption.';
const ruralPay = ['Pay reference', 'The example uses Maharashtra Gramin Bank’s published pay scale. Confirm allowances and deductions with your allotted bank.'];
const rural = [false, true].map(po => bank({
    title: po ? 'IBPS RRB PO (Officer Scale I)' : 'IBPS RRB Clerk (Office Assistant)', group: 'Regional Rural Banks',
    aliases: po ? 'IBPS RRB Officer Scale 1 Assistant Manager' : 'IBPS RRB office assistant multipurpose',
    tags: [po ? 'Scale I' : 'Office Assistant', 'Graduate', po ? 'Prelims + Mains + Interview' : 'Prelims + Mains'],
    overview: po ? 'Regional Rural Bank officers assess loan applications, supervise branches and support agricultural and small-business banking.' : 'Office Assistants handle deposits, account services and customer records at Regional Rural Bank branches.',
    age: po ? 'Above 18 and below 30 years in the cited cycle, subject to category relaxation.' : '18–28 years in the cited cycle before relaxation.',
    qualification: graduate + ' Proficiency in the local language prescribed by the participating RRB is required. Computer knowledge is desirable.',
    pay: po ? officerPay : clerkPay, extraFacts: [ruralPay], ref: ['IBPS CRP RRB XIV · 2025', ibps + 'wp-content/uploads/CRP-RRBs-XIV_Final_AD-27.09.25.pdf'],
    stages: [
        paper('Prelims', { Reasoning: 40, [po ? 'Quantitative aptitude' : 'Numerical ability']: 40 }, '80 questions · 80 marks · 45 minutes'),
        paper('Mains', { Reasoning: 50, Computing: 20, Awareness: 40, 'English or Hindi': 40, [po ? 'Quantitative aptitude' : 'Numerical ability']: 50 }, '200 questions · 200 marks · 120 minutes'),
    ],
    syllabus: 'Practise puzzles, number series, arithmetic and data interpretation. Mains adds computer basics, rural banking, financial awareness and your chosen language.',
    selection: po ? 'Prelims shortlist for mains. Mains and the interview contribute in an 80:20 ratio to selection.' : 'Qualify in prelims and compete on mains score for state-wise provisional allotment. There is no interview.',
    faq: po ? ['Is previous banking experience required?', 'Scale I is the entry officer route. The experience rules for Scale II and III do not apply to it.'] : ['Is this a Railway RRB exam?', 'Here RRB means Regional Rural Bank. IBPS runs this process for participating banks.'],
}));

export default [
    bank({
        title: 'IBPS PO / Management Trainee', tags: ['Scale I', 'Graduate', 'Interview'],
        overview: 'IBPS recruits probationary officers and management trainees for participating public sector banks. Officers learn branch operations, credit appraisal and customer service.',
        age: '20–30 years on 1 July 2025 before relaxations.', pay: officerPay,
        ref: ['IBPS PO/MT XV · 2025', 'https://ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XV.pdf'],
        stages: [
            paper('Prelims', { English: 30, 'Quantitative aptitude': 30, Reasoning: 40 }, '100 questions · 100 marks · 60 minutes'),
            paper('Mains', { Reasoning: 60, 'Economy and banking': 50, English: 40, 'Data analysis': 50, 'Descriptive English': 25 }, '200 objective + 25 descriptive marks'),
        ],
        selection: 'Prelims, mains, mandatory personality test and interview. Mains and interview have an 80:20 final weight.', syllabus: common + ' Prepare descriptive English and study RBI circulars.',
        faq: ['Are the prelims questions equally weighted across sections?', 'The 35 quantitative questions carry 30 marks and the 35 reasoning questions carry 40 in PO XV.'],
    }),
    bank({
        title: 'IBPS Customer Service Associate (Clerk)', aliases: 'IBPS clerk CSA', tags: ['Clerical cadre', 'Graduate', 'Local language'],
        overview: 'Customer Service Associates handle branch transactions and service requests. Applicants choose one state or union territory in the common recruitment process.',
        ref: ['IBPS CSA XV · 2025', ibps + 'wp-content/uploads/DetailedNotification_CRP_CSA_XV_Final_for_Website_1.8.2025-1.pdf'],
        age: '20–28 years on 1 August 2025 before relaxations.', qualification: graduate + ' Computer literacy and proficiency in the specified local language are required.',
        pay: clerkPay, stages: [clericalPre, paper('Mains', { 'General and financial awareness': 50, English: 40, Reasoning: 60, Quantitative: 50 }, '155 questions · 200 marks · 120 minutes')],
        selection: 'Prelims, mains and the applicable local language assessment. Allotment uses mains merit and available state-wise vacancies.', syllabus: common,
        faq: ['What is the local language requirement?', language],
    }),
    bank({
        title: 'RBI Grade B Officer', tags: ['Grade B', 'General cadre', 'Phase I + II'],
        overview: 'The General stream recruits officers for central banking functions such as supervision, regulation and currency management. DEPR and DSIM have separate papers.',
        ref: ['RBI Grade B General · PY 2025 Phase I handout', 'https://ibpsreg.ibps.in/rbioaug25/aclc_sepm25/images/RBISB_GRBGENERAL_IH_ENGLISH.pdf'], portal: rbi,
        pay: '₹78,450 monthly starting basic in the PY 2025 scale plus admissible allowances.', age: '21–30 years for the standard graduate route. Higher qualifications and reserved categories have separate concessions.',
        qualification: 'Graduation with at least 60% or postgraduate qualification with at least 55%. Check the aggregate and relaxation clauses for your category.',
        stages: [
            paper('Phase I', { Awareness: 80, English: 30, Quantitative: 30, Reasoning: 60 }, '200 questions · 200 marks · 120 minutes'),
            paper('Phase II', { 'Economic and social issues': 100, 'Written English': 100, 'Finance and management': 100 }, '3 papers · 300 marks'),
        ],
        selection: 'Phase I is a screening exam. The Phase II score and 75-mark interview determine final merit.',
        syllabus: 'Study monetary policy, fiscal policy, inflation, financial systems, management, social sector schemes and descriptive writing alongside Phase I aptitude.',
        faq: ['Can a non-commerce graduate apply?', 'Yes. The General stream accepts degrees across disciplines if the required marks and other conditions are met.'],
    }),
    bank({
        title: 'SBI Clerk (Junior Associate)', group: 'State Bank of India', aliases: 'SBI Junior Associate Customer Support Sales',
        tags: ['Junior Associate', 'Graduate', 'No interview'], portal: sbi,
        overview: 'SBI Junior Associates support counter transactions, account services and sales. Recruitment is organised by state or union territory and local language.',
        ref: ['SBI Junior Associates · 2025–26', 'https://sbi.bank.in/documents/77530/52947104/JA%2B2025%2B-Detailed%2BAdvt.pdf/8f7ff18f-1972-21c8-9212-5a8cf85a7099?t=1754398573326'],
        age: '20–28 years on 1 April 2025 before category relaxations.', qualification: graduate + ' The chosen state’s specified language rules apply.',
        pay: '₹26,730 starting monthly basic for graduates, including two increments over ₹24,050. Allowances are additional.',
        stages: [clericalPre, paper('Mains', { 'General and financial awareness': 50, English: 40, Quantitative: 50, 'Reasoning and computing': 60 }, '190 questions · 200 marks · 160 minutes')],
        selection: 'Prelims shortlist for mains. Final merit uses mains marks, subject to document and language checks.', syllabus: common + ' Include computer aptitude for mains.',
        faq: ['Will I have to sit a local language test?', language],
    }),
    bank({
        title: 'SBI PO', heading: 'SBI Probationary Officer (PO)', group: 'State Bank of India', aliases: 'SBI probationary officer',
        overview: 'SBI recruits probationary officers directly for branch management, credit and customer operations with postings across India.',
        tags: ['Scale I', 'Graduate', 'Three phases'], portal: sbi,
        ref: ['SBI PO · CRPD/PO/2025-26/04', 'https://sbi.bank.in/documents/77530/52947104/PO%2B25-26_04%2B-%2BHindi.pdf/fca712fa-9613-4da0-765f-97ef7f552cba?t=1752651096600'],
        age: '21–30 years on 1 April 2025 before category relaxations.', pay: 'JMGS I scale from ₹48,480, with four advance increments under the advertisement and applicable allowances.',
        stages: [
            paper('Prelims', { English: 40, Quantitative: 30, Reasoning: 30 }, '100 questions · 100 marks · 60 minutes'),
            paper('Mains', { 'Reasoning & computer aptitude': 60, 'Data analysis': 60, 'Banking and economy': 60, English: 20, 'Descriptive communication': 50 }, '200 objective + 50 descriptive marks'),
        ],
        selection: 'Prelims, mains, psychometric assessment, group exercise and interview. The final score uses mains and Phase III in a 75:25 ratio.', syllabus: common + ' Practise report writing, emails and situation analysis.',
        faq: ['Does SBI use the IBPS PO form?', 'No. SBI issues its own advertisement and registration link through SBI Careers.'],
    }),
    ...rural,
    bank({
        title: 'IBPS SO IT Officer', group: 'Specialist officers', aliases: 'IBPS specialist officer information technology',
        overview: 'IT Officers support the technology, software and digital services used by participating public sector banks.',
        tags: ['Scale I', 'IT specialist', 'Interview'], age: '20–30 years on 1 July 2025 before relaxations.', pay: officerPay,
        qualification: 'A listed four-year engineering or technology degree, specified postgraduate computing or electronics qualification, or a degree plus DOEACC B level. Check the exact subject list.',
        ref: ['IBPS Specialist Officers XV · 2025', ibps + 'wp-content/uploads/Detailed-Advt.-CRP-SPL-XV_Final1.pdf'],
        stages: [paper('Prelims', { English: 25, Reasoning: 50, Quantitative: 50 }, '150 questions · 125 marks · 120 minutes'), paper('Mains', { 'IT professional knowledge': 60 }, '60 questions · 60 marks · 45 minutes')],
        selection: 'Prelims, specialist mains and interview. The final weighting is 80% mains and 20% interview.',
        syllabus: 'Combine reasoning, English and quantitative practice with databases, operating systems, networks and software engineering concepts.',
        faq: ['Is any computer-related degree sufficient?', 'Match the exact degree title, discipline and course length to the IT Officer row. A short computer course alone does not meet this route.'],
    }),
    bank({
        title: 'RBI Assistant', group: 'Reserve Bank of India', tags: ['Assistant', 'Graduate', 'Language test'], portal: rbi,
        overview: 'RBI Assistants support accounts, records and administrative work in the office for which they are selected.',
        ref: ['RBI Assistant · 2023 reference cycle', 'https://www.rbi.org.in/Scripts/bs_viewcontent.aspx?Id=4315'],
        age: '20–28 years on 1 September 2023 before relaxations. This is a historical cycle.',
        qualification: 'Bachelor’s degree with 50% aggregate or the specified pass-class concession, word processing skills and proficiency in the recruiting office’s language.',
        pay: '₹20,700 monthly starting basic in the 2023 notification. Check the subsequent panel notice for revisions.',
        stages: [clericalPre, paper('Mains', { Reasoning: 40, English: 40, Numeracy: 40, Awareness: 40, Computing: 40 }, '200 questions · 200 marks · 135 minutes')],
        selection: 'Prelims and mains followed by the mandatory qualifying Language Proficiency Test, verification and medical clearance.', syllabus: common + ' Review computer fundamentals and practise the office language.',
        faq: ['Can I skip the language test?', 'The 2023 RBI notice requires candidates shortlisted from mains to clear the language test for the recruiting office.'],
    }),
    bank({
        title: 'LIC AAO Generalist', group: 'Insurance', aliases: 'LIC assistant administrative officer',
        overview: 'LIC Assistant Administrative Officers work in insurance operations, policy servicing, claims and branch administration.',
        tags: ['Generalist', 'Graduate', 'Interview'], age: '21–30 years on 1 August 2025 before category relaxations.',
        ref: ['LIC AAO Generalist · 32nd batch, 2025', 'https://originlic.licindia.in/documents/20121/564722/AAO%2BGeneralist%2Bnotification%2B2025-Final.pdf/4b9ad365-7ffe-981e-c368-080514d575ea?t=1755267394067&version=1.0'], portal: 'https://licindia.in/',
        pay: '₹88,635 starting monthly basic plus allowances under the 2025 scale.', medical: 'Selected candidates must pass LIC’s pre-recruitment medical examination.', marking: undefined,
        stages: [
            paper('Prelims', { Reasoning: 35, Quantitative: 35, 'English (qualifying)': 30 }, '100 questions · 70 ranking marks · 60 minutes'),
            paper('Mains', { Reasoning: 90, 'GK and current affairs': 60, 'Data interpretation': 90, 'Insurance and finance': 60 }, '300 marks · 120 minutes + qualifying descriptive English'),
        ],
        selection: 'Prelims shortlist for mains. Mains objective marks and the interview count for ranking. Medical clearance follows.',
        syllabus: 'Study insurance terms, financial markets, data interpretation, reasoning and national events. Practise writing emails and reports for descriptive English.',
        faq: ['Does English count towards prelims ranking?', 'No. The English section must be cleared separately, while reasoning and quantitative scores determine the ranking.'],
    }),
];
