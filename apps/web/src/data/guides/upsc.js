import { guide, paper, step, upsc, upscPortal, graduate, level, civilMedical } from './shared.js';

const commission = fields => guide({ portal: upscPortal, ...fields });
const prelims = paper('Prelims', { 'General Studies I': 200, 'General Studies II (CSAT)': 200 }, 'Two hours each · CSAT qualifying at 33%');
const civilPapers = [prelims, paper('Civil Services Mains', { Essay: 250, 'Four GS papers': 1000, 'Two optional papers': 500 }, '1,750 written marks + 275 interview marks')];
const baseAge = '21–32 years on 1 August 2025 before relaxations. Attempt limits and nationality conditions vary by service and category.';
const cse = upsc('UPSC Civil Services 2025', 'Civil-Services-Preliminary-Examination-2025-Notice-E');
const syllabus = 'Start with history, geography, economy, environment, polity and current affairs. Practise CSAT comprehension and numeracy. For mains prepare ethics, essays, case studies and your optional subject.';
const penalty = 'In preliminary objective papers a wrong response costs one third of the marks for that question.';
const officer = (title, overview, faq, police = false) => commission({
    title, overview, faq, aliases: 'UPSC ' + title + ' CSE', tags: ['Civil Services', 'Graduate', 'Prelims + Mains + Interview'], group: 'Civil Services',
    ref: cse, qualification: graduate, age: baseAge, pay: level(10), stages: civilPapers, marking: penalty, syllabus,
    medical: police ? 'IPS has additional height, chest, vision and medical standards under the CSE medical regulations.' : 'A designated medical board assesses service suitability under the Civil Services medical rules.',
    selection: 'Clear both prelims thresholds, the qualifying language papers where applicable, seven merit papers and the personality test. Service allocation considers rank, category, preferences, vacancies and fitness.',
});
const ias = officer('IAS - Civil Services Exam', 'The Indian Administrative Service works across district administration, development programmes and policy. UPSC selects candidates through the common Civil Services Examination.', ['Does clearing CSE guarantee IAS?', 'No. Rank, preferences, category and available IAS vacancies determine allocation.']);
export const ips = title => officer(title, 'Direct entry to the Indian Police Service is through the Civil Services Examination. Assistant Superintendent of Police is an early field designation during IPS training and service.', ['Is there a separate ASP written exam?', 'The direct IPS route uses CSE. State police recruitment and promotion processes follow different service rules.'], true);
const nda = commission({
    title: 'NDA and Naval Academy Officer Entry', aliases: 'UPSC NDA NA', tags: ['Class 12', 'Written + SSB', 'Officer training'],
    overview: 'UPSC NDA and NA entry leads to officer training after school. The academic subjects required depend on the wing chosen.',
    ref: ['UPSC NDA and NA I · 2025', 'https://www.upsc.gov.in/uploads/2026/07/Notific-NDA-NA-I-2025-Engl-11122024F-1.pdf'],
    age: 'Unmarried male and female candidates born 2 July 2006 to 1 July 2009 inclusive for NDA I 2025. Each cycle sets its own birth window.',
    qualification: 'Class 12 for the Army wing. Physics, Chemistry and Mathematics at Class 12 for the Air Force, Navy and Naval Academy routes.',
    pay: '₹56,100 monthly stipend during the specified service-academy training period. Commissioned officer pay begins at Level 10.',
    medical: 'A service medical board applies wing-specific vision, height and fitness standards. Flying duties have additional requirements.',
    stages: [paper('Written examination', { Mathematics: 300, 'General Ability Test': 600 }, '900 marks · 2½ hours per paper'), step('SSB', 'Two-stage officer suitability assessment followed by the service medical process.', '900 marks')],
    selection: 'Written shortlist, SSB, service-specific assessments where applicable, medical examination and merit-based academy allocation.',
    syllabus: 'Prepare algebra, trigonometry, calculus, probability, English, physical sciences, geography, history and current events.',
    faq: ['Can I apply from a non-science stream?', 'The Army wing accepts Class 12 in other streams. All candidates still sit the mathematics paper.'],
});
export const cds = title => commission({
    title, aliases: 'UPSC CDS IMA OTA INA AFA', group: 'Officer and Security Entry', tags: ['Graduate', 'Academy entry', 'Written + SSB'],
    overview: 'Combined Defence Services is a graduate route to IMA, INA, AFA and OTA. Each academy has its own subject, age and marital-status rules.',
    ref: upsc('UPSC CDS I · 2025', 'Notifi-CDSE-I-2025-Engl-11122024F'),
    age: 'Academy-specific birth windows apply. For example, the IMA window for CDS I 2025 was 2 January 2002 to 1 January 2007 inclusive.',
    qualification: 'Degree for IMA and OTA, engineering degree for INA, and a degree with Class 12 Physics and Maths or an engineering degree for AFA.',
    pay: 'The notice specifies ₹56,100 monthly during the relevant cadet training. Commissioned entry starts at Level 10.', medical: 'The service medical board applies academy-specific standards, including additional flying criteria for AFA.',
    stages: [paper('IMA, INA and AFA', { English: 100, 'General Knowledge': 100, 'Elementary mathematics': 100 }, '300 written marks · 2 hours per paper'), paper('OTA', { English: 100, 'General Knowledge': 100 }, '200 written marks · 2 hours per paper')],
    selection: 'UPSC written merit, SSB, medical assessment and academy allocation. The SSB maximum equals the written maximum for the academy.',
    syllabus: 'Prepare English usage, current affairs, science, history and geography. Include matriculation-level maths for IMA, INA and AFA.',
    faq: ['Can I choose an academy without a mathematics paper?', 'The OTA written route consists of English and general knowledge. Academy eligibility still applies.'],
});
export const capf = title => commission({
    title, overview: 'The UPSC CAPF examination selects Group A Assistant Commandants for BSF, CRPF, CISF, ITBP and SSB. Officers manage personnel and unit administration.',
    tags: ['Group A', 'Graduate', 'UPSC CAPF'], qualification: graduate, age: '20–25 years on 1 August 2025 before relaxations.', pay: level(10),
    medical: 'The notice sets sex-specific measurements, endurance tests, vision and medical board requirements.',
    ref: upsc('UPSC CAPF AC 2025', 'Central-Armed-Police-Forces-ACs-Examination-2025-Notice-E'),
    stages: [paper('Paper I', { 'General ability and intelligence': 250 }, '250 marks · 120 minutes'), paper('Paper II', { Essay: 80, 'Comprehension and language': 120 }, '200 marks · 180 minutes')],
    selection: 'Written exam, physical standards and efficiency tests, medical assessment and a 150-mark interview. Final merit uses written and interview scores.',
    syllabus: 'Cover reasoning, science, current events, polity, history, economy, geography, essay writing, précis and comprehension.',
    faq: ['Can the essay be written in Hindi?', 'The essay part accepts Hindi or English. The comprehension and language component is in English.'],
});
const epfo = [false, true].map(apfc => commission({
    title: apfc ? 'UPSC EPFO APFC' : 'UPSC EPFO EO / AO', group: 'EPFO recruitment', tags: [apfc ? 'Level 10' : 'Level 8', 'Graduate', 'Recruitment test'],
    overview: apfc ? 'Assistant Provident Fund Commissioners administer social security schemes and oversee EPFO offices.' : 'Enforcement Officers and Accounts Officers review employer compliance, provident fund records and accounts.',
    ref: upsc('UPSC Special Advertisement 52/2025 · EPFO', 'SpecialAdvtNo-52-2025-Engl-290725'),
    age: 'Upper age ' + (apfc ? '35' : '30') + ' years for the unreserved category, with notified relaxations.', qualification: graduate, pay: level(apfc ? 10 : 8), medical: civilMedical,
    stages: [step('Combined Recruitment Test', 'An objective paper with equally weighted questions for the two advertised roles.', '120 minutes · 75% of final weight'), step('Interview', 'Shortlisted candidates must establish eligibility before the interview.', '25% of final weight')],
    selection: 'Combined test followed by scrutiny and interview. Apply for the particular post or posts for which you qualify.',
    syllabus: 'Study labour and social security law, industrial relations, accounting, auditing, insurance, freedom movement, English, reasoning, maths and basic computing.',
    marking: 'One third of the question value is deducted per incorrect response.',
    faq: ['Do I need to clear Civil Services prelims?', 'No. The EPFO recruitment test is a separate UPSC recruitment under its own advertisement.'],
}));
const cdsGuide = cds('CDS Officer Entry');
export const defence = [nda, cdsGuide, capf('CAPF Assistant Commandant'), commission({
    title: 'AFCAT Flying and Ground Duty Officer', tags: ['IAF', 'Graduate', 'AFCAT + AFSB'],
    overview: 'AFCAT recruits commissioned officers for flying, technical and non-technical ground duties. Branch preferences must match your degree and school subjects.',
    ref: ['IAF AFCAT 01/2026', 'https://afcat.edcil.co.in/assets/images/news/AFCAT_02_2025/Notification_AFCAT_01-2026.pdf'], portal: 'https://afcat.edcil.co.in/',
    age: 'Flying 20–24 years and ground duty 20–26 on 1 January 2027 for this course. Commercial pilot licence concessions have separate conditions.',
    qualification: 'Flying normally requires 50% each in Class 12 Maths and Physics plus a qualifying degree with 60%. Ground branches use distinct degree and discipline lists.',
    pay: 'Flying Officer Level 10 begins at ₹56,100 basic plus ₹15,500 military service pay and eligible allowances.',
    medical: 'IAF branch-specific medical board assessment. Aircrew anthropometry and visual standards differ from ground branches.',
    stages: [paper('AFCAT', { 'English, awareness, numeracy, reasoning and aptitude': 300 }, '100 questions · 120 minutes'), step('AFSB', 'Shortlisted candidates undergo officer assessment. Flying branch also requires the prescribed aptitude assessment.', 'Medical assessment follows recommendation')],
    selection: 'AFCAT, AFSB, branch-specific assessments, medical clearance and an all-India merit list.',
    marking: 'Correct answers earn three marks. Wrong answers cost one mark.', syllabus: 'Prepare English, current affairs, numerical ability, spatial reasoning and verbal and non-verbal aptitude.',
    faq: ['Do ground branches all accept the same degree?', 'No. Administration, accounts, education, technical and other branches specify different eligible qualifications.'],
})];

export default [
    ias, ips('UPSC IPS'), officer('Indian Foreign Service (IFS)', 'Indian Foreign Service officers handle diplomacy, consular services and international negotiations. Entry is through UPSC Civil Services.', ['Is this the Indian Forest Service examination?', 'No. Foreign Service is allocated through CSE. Forest Service has a separate main examination.']),
    commission({
        title: 'IFS - Indian Forest Service', aliases: 'UPSC IFoS', tags: ['Science or engineering', 'CSE prelims', 'IFoS mains'],
        overview: 'Indian Forest Service officers manage forests, biodiversity and conservation programmes. They share the preliminary examination with CSE and then sit separate mains.',
        ref: upsc('UPSC Indian Forest Service 2025', 'Indian-Forest-Service-Preliminary-Examination-2025-Notice-E'),
        age: baseAge, qualification: 'A degree with a listed science subject or a degree in agriculture, forestry or engineering. Check the eligible subject list.', pay: level(10),
        medical: 'Service-specific medical assessment including the prescribed walking test and vision requirements.',
        stages: [prelims, paper('IFoS mains', { 'General English': 300, 'General knowledge': 300, 'Four optional papers': 800 }, '1,400 marks + 300 for interview')],
        selection: 'Declare IFoS in the application, clear the separate IFoS shortlist, write the six mains papers and attend interview and medical assessment.',
        syllabus: 'Prepare GS and CSAT, then English, general knowledge and two permitted optional subjects. Check excluded subject pairs.', marking: penalty,
        faq: ['Can I sit both CSE and IFoS?', 'Yes, if eligible and registered for both. Prelims cut-offs and subsequent main examinations are separate.'],
    }),
    commission({
        title: 'UPSC Engineering Services', aliases: 'ESE IES', tags: ['Engineering', 'Prelims + Mains', 'Interview'],
        overview: 'Engineering Services recruits for government engineering posts in civil, mechanical, electrical and electronics and telecommunication disciplines.',
        ref: upsc('UPSC Engineering Services 2025', 'Notif-ESEP-25-Engl-031024R-1'), age: '21–30 years on 1 January 2025 before relaxations.', qualification: 'Engineering degree or an equivalent qualification explicitly permitted in the notice.', pay: 'Many Group A entry posts start at Level 10, ₹56,100 basic. Confirm the allocated service scale.',
        medical: 'Engineering service medical regulations apply. Vision and colour perception standards differ by department.',
        stages: [paper('Prelims', { 'GS and engineering aptitude': 200, 'Engineering discipline': 300 }, '500 marks · 5 hours across two papers'), paper('Mains', { 'Discipline paper I': 300, 'Discipline paper II': 300 }, '600 marks · 3 hours per paper')],
        selection: 'Preliminary, main and personality test scores all count. Interview carries 200 marks.', syllabus: 'Study engineering mathematics, standards, project management, ethics and your branch syllabus. Practise conventional numerical answers for mains.', marking: penalty,
        faq: ['Does prelims count in the final score?', 'Yes. The 500 preliminary marks are included in the maximum of 1,300.'],
    }),
    commission({
        title: 'UPSC NDA and CDS', tags: ['Academy comparison', 'Class 12 or degree', 'Written + SSB'],
        overview: 'Compare the school-leaver NDA route with graduate CDS entry. The two examinations have different academic requirements and application forms.',
        ref: [nda.handbook.cycle, nda.handbook.source], age: 'NDA uses a school-leaver birth window. CDS sets separate graduate windows for each academy. Check both 2025 example notices below.',
        qualification: 'NDA starts after Class 12. CDS requires graduation. Science subject conditions depend on academy and wing.', pay: 'Officer entry starts at Level 10, ₹56,100 monthly basic after commissioning.', medical: 'Service medical boards apply academy and branch standards.',
        stages: [nda.handbook.stages[0], paper('CDS written', { English: 100, 'General Knowledge': 100, 'Maths except OTA': 100 }, '300 marks for IMA, INA and AFA · 200 for OTA')],
        extraFacts: [['CDS notice', { text: 'CDS I 2025', href: cdsGuide.handbook.source }]],
        selection: 'Apply separately, sit the chosen written examination and clear SSB and medical assessment.', syllabus: 'NDA covers mathematics and general ability. CDS covers English and GK, plus elementary maths outside OTA.',
        faq: ['Which route suits Class 12 candidates?', 'NDA is the school-leaver route. Check the wing’s subject conditions and exact permissible birth dates.'],
    }),
    commission({
        title: 'UPSC Combined Medical Services', tags: ['MBBS', 'Two papers', 'Personality test'],
        overview: 'CMS recruits medical officers for central health, railway and municipal services through a common medical examination.',
        ref: upsc('UPSC CMS 2025', 'Notif-CMSE-2025-Engl-190225'), age: 'Normally below 32 on 1 August 2025. The specified Central Health Service medical officer route has a 35-year upper limit.',
        qualification: 'Pass both parts of the final MBBS examination. Internship must be completed before appointment.', pay: 'Level 10 begins at ₹56,100 basic plus applicable non-practising allowance and service benefits.', medical: 'Fitness for the allocated medical service is assessed under the CMS medical regulations.',
        stages: [paper('Paper I', { 'General medicine and paediatrics': 250 }, '120 questions · 2 hours'), paper('Paper II', { 'Surgery, obstetrics, gynaecology and preventive medicine': 250 }, '120 questions · 2 hours')],
        selection: 'Two computer-based papers and a 100-mark personality test, with document and fitness checks.', syllabus: 'Revise the MBBS curriculum, especially clinical case interpretation, medicine, paediatrics, surgery, obstetrics and community medicine.',
        faq: ['Can I sit the exam during internship?', 'Yes, subject to the MBBS examination conditions. Appointment requires completed internship.'],
    }),
    cds('UPSC Combined Defence Services'),
    ...epfo,
];
