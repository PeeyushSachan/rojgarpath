import { guide, paper, step, civilMedical, level, railwayPortal } from './shared.js';
import { postalAssistant } from './ssc.js';

const gds = [
    ['India Post Gramin Dak Sevak', 'Gramin Dak Sevaks provide postal and basic payment services at branch and delivery offices. The engagement covers BPM, ABPM and Dak Sevak.', 'BPM TRCA ₹12,000–29,380. ABPM and Dak Sevak TRCA ₹10,000–24,470, plus eligible allowances.', 'Is GDS a regular central pay-matrix post?', 'GDS engagement uses Time Related Continuity Allowance (TRCA) and its own service rules. Compare the duty hours and residence requirements.'],
    ['GDS Branch Postmaster (BPM)', 'Branch Postmasters manage the branch office, postal accounts, customer services and India Post Payments Bank transactions.', 'BPM monthly TRCA ₹12,000–29,380 plus eligible allowances.', 'Who provides the branch office accommodation?', 'The selected BPM must arrange suitable accommodation at the prescribed location under the notice. Review this obligation before choosing the post.'],
    ['GDS Assistant Branch Postmaster (ABPM)', 'Assistant Branch Postmasters support counter operations, mail delivery, deposits and payments and may cover branch duties.', 'ABPM monthly TRCA ₹10,000–24,470 plus eligible allowances.', 'Can an ABPM be asked to perform BPM duties?', 'The job profile allows combined duties when required. Check branch location and residence conditions before submitting preferences.'],
    ['GDS Dak Sevak', 'Dak Sevaks assist with delivery, mail exchange, stamp sales and counter services at the assigned postal unit.', 'Dak Sevak monthly TRCA ₹10,000–24,470 plus eligible allowances.', 'Do Class 12 marks improve my ranking?', 'Shortlisting is based on the Class 10 marks or grade conversion specified in the notice. A higher degree does not add academic weight.'],
].map(([title, overview, pay, q, a]) => guide({
    title, overview, pay, faq: [q, a], group: 'GDS roles', aliases: 'India Post GDS Gramin Dak Sevak ' + title,
    ref: ['India Post GDS · Schedule II, July 2026', 'https://www.indiapost.gov.in/gdsonlineengagement/pdf/descriptive-notification.pdf'], portal: 'https://www.indiapost.gov.in/gdsonlineengagement/',
    age: '18–40 years at the prescribed cut-off before relaxation. Local residence and engagement conditions apply.',
    qualification: 'Class 10 with passing marks in Mathematics and English. Study the notified local language through Class 10 and meet computer and cycling requirements.',
    tags: ['Class 10', 'Merit list', 'No written test'], medical: 'Submit the prescribed medical fitness certificate at verification. There is no scored physical test.',
    stages: [step('Class 10 merit', 'The system uses marks or converts grades under the notification formula and derives a percentage to four decimals.', 'No exam paper or interview marks'), step('Verification', 'Produce the original marksheet, language evidence, category certificates and fitness documents.', 'Shortlisting is provisional')],
    syllabus: 'There is no written syllabus. Review the marks conversion rules, local language list, preference order and documents for your division.',
    selection: 'Register, choose eligible posts in the division and submit accurate Class 10 marks. Shortlisted candidates undergo physical verification of original documents.',
}));

const clerk = title => guide({
    title, aliases: 'TNPSC Group 4 IV Junior Assistant Non Security Tamil Nadu', group: 'State recruitment',
    overview: 'This state clerical example uses Tamil Nadu Group IV Junior Assistant (Non-Security). Junior Assistants maintain records, process correspondence and support departmental accounts.',
    ref: ['TNPSC Group IV · 01/2024', 'https://www.tnpsc.gov.in/Document/english/1_2024-Eng.pdf'], portal: 'https://www.tnpsc.gov.in/',
    tags: ['Tamil Nadu example', 'SSLC', 'Group IV'], age: '18–32 years for the standard open-category Junior Assistant route in this example. Other communities and posts use different limits.',
    qualification: 'Minimum general educational qualification such as eligible SSLC and the prescribed Tamil knowledge. Typist and steno posts require additional certificates.',
    medical: 'A physical fitness certificate in the prescribed form and the service’s vision standard apply.', pay: '₹19,500–71,900 for the cited non-security Junior Assistant post.',
    stages: [paper('Part A', { 'Tamil eligibility and scoring': 150 }, '100 questions'), paper('Part B', { 'General studies and aptitude': 150 }, '100 questions · 300 marks and 3 hours for both parts together')],
    selection: 'A single objective exam with two parts, followed by certificate scrutiny and counselling. The Tamil threshold controls evaluation of Part B, subject to permitted exceptions.',
    syllabus: 'Prepare Tamil grammar and literature, Indian history, Tamil Nadu administration, everyday science, arithmetic and mental ability.',
    faq: ['Do the same marks apply in another state?', 'No. This is a Tamil Nadu example. Compare the employer, language test and computer requirements in the other state’s own advertisement.'],
});

const nursing = title => guide({
    title, aliases: 'AIIMS NORCET Nursing Officer BSc GNM', group: 'Hospital recruitment', tags: ['Level 7', 'Nursing registration', 'NORCET'],
    overview: 'AIIMS uses NORCET to shortlist registered nurses for Nursing Officer posts at participating institutes. The main test emphasises clinical case scenarios.',
    ref: ['AIIMS NORCET 8 · 2025', 'https://docs.aiimsexams.ac.in/sites/1_Advertisement_NORCET_-8.Ver_2.0%5B1%5D.pdf'], portal: 'https://www.aiimsexams.ac.in/',
    age: '18–30 years for AIIMS in this cycle, before applicable relaxation. Other institutions may prescribe their own limits.',
    qualification: 'Recognised BSc Nursing or Post Basic BSc Nursing with registration, or recognised GNM with registration and two years of qualifying experience in a hospital with at least 50 beds.',
    medical: 'Fitness assessment by the appointing institute. Nursing council registration is a separate credential.', pay: level(7),
    stages: [
        paper('Stage I · preliminary', { 'GK and aptitude': 20, Nursing: 80 }, '100 questions · 100 marks · 90 minutes'),
        paper('Stage II · mains', { 'Nursing and clinical scenarios': 160 }, '160 questions · 160 marks · 180 minutes'),
    ],
    selection: 'Prelims are qualifying. Mains merit and preferences determine institute allocation subject to document and fitness checks.',
    syllabus: 'Review the qualifying nursing curriculum, including fundamentals, community health, maternal and child health, adult nursing and clinical case interpretation.',
    marking: 'One third of a mark is deducted for an incorrect response in each stage.',
    faq: ['When does GNM experience count?', 'Count eligible experience after the required course, results and nursing registration. The cited advertisement requires two years in a qualifying hospital.'],
});
const technical = [
    guide({
        title: 'DRDO Scientist B', aliases: 'RAC GATE Scientist B', tags: ['Level 10', 'GATE', 'Interview'],
        overview: 'The Recruitment and Assessment Centre selects engineers and science graduates for research appointments. Check the discipline code before choosing a GATE paper.',
        ref: ['DRDO RAC Advertisement 156 · 2025', 'https://rac.gov.in/download/advt_156_v3.pdf'], portal: 'https://rac.gov.in/',
        age: 'Upper age 35 years for unreserved DRDO vacancies in the cited cycle. Other establishments have separate age columns.',
        qualification: 'First-class engineering degree or specified first-class science postgraduate qualification with the corresponding valid GATE score.', pay: level(10), medical: civilMedical,
        stages: [step('GATE score', 'The eligible GATE discipline and year are specified against the vacancy.', '80% of final merit'), step('Personal interview', 'Shortlisted applicants must meet the prescribed interview threshold.', '20% of final merit')],
        selection: 'Discipline-wise GATE shortlisting followed by interview, verification and appointment formalities. Check special provisions for reserved posts.',
        syllabus: 'Use the GATE syllabus for your listed paper. Prepare core concepts, academic projects and the methods used in your final-year work for interview.',
        faq: ['Can I use a related GATE paper?', 'Match both the qualifying degree and the GATE code against the same vacancy row. A related paper is acceptable only if the notice lists it.'],
    }),
    guide({
        title: 'ISRO Scientist / Engineer SC', tags: ['Level 10', 'BE / BTech', 'Written + interview'],
        overview: 'ISRO’s central recruitment covers electronics, mechanical and computer science engineering. This guide follows the written-test route.',
        ref: ['ISRO ICRB 03 (EMC) · 2026', 'https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2026/August/Bilingual_Advertisement_27082026.pdf'], portal: 'https://www.isro.gov.in/ICRB_Recruitment13.html',
        age: 'Upper age 28 years on 16 September 2026 before permitted concessions.', pay: level(10), medical: civilMedical,
        qualification: 'BE, BTech or equivalent in the listed discipline with at least 65% aggregate or 6.84 CGPA on a ten-point scale under the stated grading rules.',
        stages: [paper('Part A · discipline', { 'Engineering subject': 80 }, '80 questions · 90 minutes'), paper('Part B · aptitude', { 'Aptitude and ability': 20 }, 'Up to 15 questions · 30 minutes')],
        selection: 'Written or computer-based test, interview shortlist, interview and combined merit subject to the qualifying standards in each part.',
        syllabus: 'Study the engineering discipline against your post code and practise numerical, diagrammatic, abstract, deductive and logical reasoning.',
        marking: 'Part A deducts one third per error. Part B has no negative marking.',
        faq: ['Does this cycle require a GATE score?', 'This particular advertisement uses the written-test route. ISRO publishes separate advertisements when using GATE.'],
    }),
    guide({
        title: 'PSU Engineer through GATE', aliases: 'POWERGRID PGCIL Engineer Trainee', tags: ['POWERGRID example', 'GATE 2025', 'Engineer Trainee'],
        overview: 'POWERGRID Engineer Trainee is an example of a PSU using GATE scores. Each employer specifies accepted papers, academic marks and the score year.',
        ref: ['POWERGRID Engineer Trainee 2025 · CC/07/2024', 'https://www.powergrid.in/sites/default/files/job_opportunities_document/Detailed_Advertisement_3.pdf'], portal: 'https://www.powergrid.in/en/job-opportunities',
        age: 'Upper age 28 years on 31 December 2024 for the cited cycle, with category concessions.', qualification: 'Eligible full-time engineering degree with 60% or equivalent under the notice and the matching GATE 2025 paper.',
        pay: '₹40,000 monthly basic during one-year training in the ₹40,000–1,40,000 IDA scale. The engineer scale applies after successful training.',
        medical: 'POWERGRID pre-employment examination under the company’s medical standards.',
        stages: [step('GATE 2025', 'The corresponding discipline paper supplies the technical score.', '85% weight'), step('Group discussion and interview', 'Group discussion carries 3% and personal interview carries 12%.', '15% combined weight')],
        selection: 'Apply separately to POWERGRID. GATE shortlisting leads to document verification, group discussion and personal interview, followed by medical clearance.',
        syllabus: 'Prepare general aptitude and your GATE engineering syllabus. Practise explaining a project and discussing engineering trade-offs in a group.',
        faq: ['Does registering for GATE automatically apply to a PSU?', 'No. The PSU application is separate and requires the correct GATE registration details.'],
    }),
];
const judge = guide({
    title: 'Civil Judge / Judicial Service', aliases: 'Delhi DJS judiciary junior division', tags: ['Delhi example', 'Advocates', 'Prelims + Mains + Viva'],
    overview: 'Delhi Judicial Service recruits Civil Judges at junior division level. State judicial services publish their own practice requirements and examination schemes.',
    ref: ['Delhi Judicial Service Rules · 9 February 2026', 'https://delhihighcourt.nic.in/files/2026-02/notifications-and-practice-directions/djs_rules_as_on_09.02.2026_1.pdf'], portal: 'https://delhihighcourt.nic.in/',
    age: 'Indian citizen, ordinarily no older than 32 on 1 January of the application year. Check the applicable age concessions.',
    qualification: 'Law qualification and at least three years of qualifying practice as an advocate by the closing date under amended Rule 14. Check certification, eligible law-clerk experience and transitional provisions.',
    pay: 'Delhi J-1 scale ₹77,840–1,36,520 for Civil Judges (Junior Division).', medical: 'The court requires prescribed medical fitness for appointment. No scored endurance event.',
    stages: [paper('Preliminary screening', { 'Objective legal knowledge and aptitude': 200 }, '200 marks · qualifying'), paper('Mains', { 'Legal knowledge and language': 250, 'Civil Law I': 200, 'Civil Law II': 200, 'Criminal Law': 200 }, '850 written marks + 150 viva marks')],
    selection: 'Preliminary screening, descriptive mains and viva voce. Ranking uses mains and viva, subject to verification of practice and eligibility.',
    marking: 'An incorrect preliminary answer costs 25% of the marks for that question.',
    syllabus: 'Use the statutory list in the schedule. Include legal current affairs, English and Hindi translation, procedure, evidence, civil and criminal law and judgment writing.',
    faq: ['Is a fresh law degree sufficient for this example?', 'The February 2026 Delhi rules require qualifying practice. Read Rule 14 and the recruitment notice for the certificate and any exception applicable to you.'],
});

export default {
    postal: [...gds, postalAssistant],
    drdo: [technical[0]], isro: [technical[1]], psu: [technical[2]],
    judiciary: [judge],
    'medical-jobs': [nursing('Nursing Officer')],
    'clerk-jobs': [clerk('Junior Assistant / Clerk')],
    'state-government': [clerk('State Government Assistant / Clerk')],
    'other-government-jobs': [guide({
        title: 'Government Jobs after 10th, 12th, ITI or Graduation', tags: ['Compare entry routes', 'SSC', 'Railway'],
        overview: 'Choose a route by your completed qualification. Class 10 opens SSC MTS, Class 12 opens CHSL, listed ITI trades can lead to Technician Grade III, and graduates can compare CGL posts.',
        age: 'Examples before relaxation include 18–25 for many MTS posts, 18–27 for CHSL and 18–30 for several CGL posts. Use the exact post cut-off.',
        qualification: 'Class 10, Class 12, trade certificate or graduation as required for the post. Verify any compulsory subjects, licence or skill certificate.',
        pay: 'Examples of initial monthly basic pay are ₹18,000 for MTS, ₹19,900 for LDC and ₹44,900 for Level 7 CGL roles.',
        medical: 'Office jobs have departmental fitness checks. Havaldar and some inspector posts add physical standards. Railway technical jobs use post-specific medical codes.',
        ref: ['SSC examination notices', 'https://ssc.gov.in/'], portal: railwayPortal,
        stages: [step('Class 10 and 12 routes', 'MTS uses two computer sessions. CHSL uses two tiers with a typing or data entry test.', 'MTS · 270 available marks across sessions'), step('Technical and graduate routes', 'Technician Grade III uses a trade-category CBT. CGL has two tiers and additional papers for specific posts.', 'Technician CBT · 100 marks | CGL Tier I · 200 marks')],
        selection: 'Choose one examination, read the age and education table for the exact post, register with the authority and follow its test, document and medical process.',
        syllabus: 'Start with arithmetic, reasoning, language and awareness. Add school science for technician roles, and computing and typing for office jobs.',
        faq: ['Where should an ITI holder start?', 'Check the exact NCVT or SCVT trade against the Technician Grade III category list. Also compare Level 1 eligibility before choosing a railway and department.'],
    })],
};
