import { guide, paper, level, civilMedical } from './shared.js';

const ctet = guide({
    title: 'CTET Paper I and Paper II', aliases: 'Central Teacher Eligibility Test',
    overview: 'CTET is a teacher eligibility test. Paper I covers Classes I–V and Paper II covers Classes VI–VIII. Candidates targeting both levels must take both papers.',
    tags: ['Teaching eligibility', '150 marks per paper', 'No negative marking'],
    ref: ['CBSE CTET · September 2026 bulletin', 'https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/05/202605111250310617.pdf'], portal: 'https://ctet.nic.in/',
    age: 'CTET eligibility follows the applicable teacher education rules. Recruiting schools set their own appointment age limits.',
    pay: 'No salary is awarded for clearing CTET. Pay follows the PRT or TGT vacancy obtained separately.',
    medical: 'No medical or endurance test for the CTET certificate. Employment fitness requirements come from the recruiting institution.',
    qualification: 'Check the NCTE route for the intended level. Examples include senior secondary plus a recognised elementary education diploma for primary, and graduation with an eligible teaching qualification for upper primary.',
    stages: [
        paper('Paper I · Classes I–V', { 'Child development and pedagogy': 30, 'Language I': 30, 'Language II': 30, Mathematics: 30, 'Environmental studies': 30 }, '150 questions · 150 marks · 150 minutes'),
        paper('Paper II · Classes VI–VIII', { 'Child development and pedagogy': 30, 'Language I': 30, 'Language II': 30, 'Maths and science or social studies': 60 }, '150 questions · 150 marks · 150 minutes'),
    ],
    selection: 'Take the relevant paper. A score of 60% is the standard qualifying benchmark, with concessions under applicable policy. Apply to schools separately.',
    syllabus: 'Study learning theory, inclusive classrooms, child development and language pedagogy. Use the relevant NCERT class levels for the subject component.',
    marking: 'No. Each correct answer earns one mark.', faq: ['Can the two language choices be the same?', 'No. Select two different languages from the bulletin’s available choices.'],
});

const teacherPosts = [
    ['KVS Teacher Recruitment', 'KVS recruits teachers by post, subject and school level. Compare the qualification and CTET rules before selecting a vacancy.', 'PRT up to 30, TGT up to 35 and PGT up to 40 years before concessions.', 'PRT requires elementary teacher training and CTET I. Most academic TGTs need the subject combination, teaching qualification and CTET II. PGTs generally require the relevant postgraduate and teaching qualifications.', 'PRT Level 6 starts at ₹35,400, TGT Level 7 at ₹44,900 and PGT Level 8 at ₹47,600.', 'Which CTET paper should I have?', 'Choose by teaching level. Check the exceptions for specialist teachers and the PGT subject row separately.'],
    ['KVS PRT', 'Primary Teachers teach foundational literacy, numeracy and environmental studies in Kendriya Vidyalayas.', 'Upper age 30 years before concessions.', 'Senior secondary with 50% and an approved elementary education route such as D.El.Ed or B.El.Ed, CTET I and proficiency in teaching through Hindi and English. Check accepted alternatives.', level(6), 'Is B.Ed alone enough for PRT?', 'Use the primary-specific elementary qualification and CTET I listed in the notice. A general B.Ed alone does not establish PRT eligibility.'],
    ['KVS TGT', 'Trained Graduate Teachers teach subject classes at middle and secondary levels. Subject combinations on the degree marksheet matter.', 'Upper age 35 years before concessions.', 'For regular academic subjects, the required subject combination at graduation, a qualifying teacher education degree or accepted integrated route, CTET II and bilingual teaching ability.', level(7), 'Will any graduation subject work?', 'No. Match the subjects, years studied and minimum marks against the exact TGT vacancy.'],
    ['KVS PGT', 'Post Graduate Teachers teach senior secondary subjects and prepare students for board examinations.', 'Upper age 40 years before concessions.', 'For regular subjects, the prescribed master’s degree with the specified marks and B.Ed or accepted integrated training. Computer Science and other specialist rows differ.', level(8), 'Is CTET II the PGT qualification?', 'CTET II concerns the upper primary level. Use the PGT-specific postgraduate and training clauses in the recruitment notice.'],
    ['NVS TGT', 'Navodaya Vidyalaya Samiti recruits subject teachers for residential schools. Duties can extend to organised activities and student supervision.', 'Upper age 35 years before concessions.', 'The listed graduation subjects, teaching qualification and CTET II for regular academic TGT posts. Check language and subject-specific alternatives.', level(7), 'What changes in a residential school?', 'The NVS service conditions include residential-school responsibilities such as house activities and student support.'],
    ['NVS PGT', 'NVS Post Graduate Teachers teach senior secondary courses and contribute to academic and pastoral work in residential schools.', 'Upper age 40 years before concessions.', 'A relevant master’s and recognised teacher education qualification or approved integrated route, with discipline-specific conditions.', level(8), 'Can I choose a subject based only on my bachelor’s degree?', 'The PGT subject row specifies the postgraduate discipline and any other combinations. Check those requirements before applying.'],
].map(([title, overview, age, qualification, pay, q, a]) => guide({
    title, group: 'KVS and NVS teaching posts', overview, age, qualification, pay, medical: civilMedical, faq: [q, a],
    ref: ['CBSE KVS / NVS Recruitment 01/2025', 'https://www.cbse.gov.in/cbsenew/documents/Detailed_Notification_KVS_NVS_2025_13112025.pdf'],
    portal: title.startsWith('NVS') ? 'https://navodaya.gov.in/' : 'https://kvsangathan.nic.in/',
    tags: [title.startsWith('NVS') ? 'Navodaya' : 'Kendriya Vidyalaya', 'Two tiers', 'Interview'],
    stages: [
        paper('Tier I screening', { Reasoning: 60, Numeracy: 60, Computing: 60, GK: 60, English: 30, 'Other Indian language': 30 }, '100 questions · 300 marks · 120 minutes'),
        paper('Tier II subject knowledge', { '60 objective questions': 60, '10 descriptive questions': 40 }, '70 questions · 100 marks · 150 minutes'),
    ],
    selection: 'Qualify Tier I, sit the subject paper and attend the interview. For the cited teaching routes the final weighting is 85% Tier II and 15% interview.',
    syllabus: 'Start with numerical and reasoning drills, language and basic computing. For Tier II use the post and subject syllabus published by KVS or NVS and practise written explanations.',
    marking: 'Tier I deducts one mark per incorrect objective answer. Tier II deducts 0.25 per incorrect objective response.',
}));

export default [ctet, ...teacherPosts, guide({
    title: 'UGC NET JRF and Assistant Professor', group: 'Higher education', aliases: 'NTA UGC NET University Grants Commission',
    overview: 'UGC NET determines eligibility for JRF, Assistant Professor and PhD admission in the categories specified by NTA. It does not itself appoint faculty.',
    ref: ['NTA UGC NET · June 2025', 'https://ugcnet.nta.ac.in/images/information-bulletin-for-ugc-net-june-2025-16042025.pdf'], portal: 'https://ugcnet.nta.ac.in/',
    tags: ['Higher education', 'Two papers', 'No negative marking'], age: 'JRF upper age 30 years in this cycle before relaxation. Assistant Professor and PhD admission eligibility have no NET upper age limit.',
    qualification: 'Usually 55% in the relevant master’s degree for General and General-EWS or 50% for listed reserved categories. The four-year undergraduate route has separate criteria and outcomes.',
    pay: 'No appointment salary through NET. A fellowship depends on qualifying for JRF, taking it up and meeting the funding rules.',
    medical: 'No physical or medical selection stage for this eligibility examination.',
    stages: [paper('Paper I', { 'Teaching and research aptitude': 100 }, '50 questions'), paper('Paper II', { 'Chosen subject': 200 }, '100 questions · 180 minutes for both papers combined')],
    selection: 'Both papers are compulsory. Subject-wise and category-wise cut-offs determine the qualification category.',
    syllabus: 'Cover research, teaching, communication, ICT, reasoning, data interpretation, environment and higher education. Use the UGC syllabus for the chosen Paper II subject.',
    marking: 'No. Each correct response earns two marks.', faq: ['Can a four-year degree holder become eligible for Assistant Professor through this route?', 'The separate four-year undergraduate route is for JRF and PhD eligibility under the bulletin’s conditions. It does not grant Assistant Professor eligibility.'],
})];
