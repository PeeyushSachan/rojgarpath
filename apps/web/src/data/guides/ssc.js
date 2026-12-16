import { guide, paper, step, graduate, level, civilMedical, ssc, sscPortal } from './shared.js';

const staff = data => guide({ portal: sscPortal, medical: civilMedical, ...data });
const common = 'Practise arithmetic, geometry, algebra, reasoning, grammar, comprehension, science, history and current affairs. Add spreadsheets, word processing and typing for the qualifying modules.';
const tier1 = paper('Tier I', { Reasoning: 50, Awareness: 50, Quantitative: 50, English: 50 }, '100 questions · 200 marks · 60 minutes');
const tier2 = paper('Tier II · common paper', { Mathematics: 90, Reasoning: 90, English: 135, Awareness: 75, 'Computer knowledge': 60 }, '150 questions · 450 marks including qualifying computer module, plus a skill test');
const tierPenalty = 'Tier I deducts 0.50 marks per error. Tier II deducts one mark per error in the objective sections of the common paper.';
const twelfth = 'Class 12 or equivalent from a recognised board.';
const tenth = 'Matriculation or equivalent from a recognised board.';
const policeMedical = 'Qualify in the prescribed measurements and endurance tests and meet the force medical standards. Height concessions and vision rules are set out in the notice.';
const cglGuide = (title, overview, age, pay, faq, options = {}) => staff({
    title, overview, age: age + ' years, subject to the CGL cut-off date and relaxations.', pay, faq,
    group: 'SSC CGL posts', tags: ['SSC CGL', 'Graduate', 'Tier I + II'], qualification: graduate,
    ref: ssc('SSC CGL 2026', 'Notice_of_adv_cgl_2026'), stages: [tier1, tier2], syllabus: common,
    selection: 'Tier I shortlists for Tier II. Paper I includes computing and data entry. Allocation depends on merit, eligibility, vacancies and preferences.',
    marking: tierPenalty, ...options,
});
export const postalAssistant = cglGuide('Postal Assistant / Sorting Assistant', 'Postal Assistants manage counter services and records. Sorting Assistants work on the processing and routing of mail.', '18–27', level(4), ['Is Class 12 sufficient?', 'The CGL recruitment route requires a degree. Enter Department of Posts preferences in the CGL process.']);
export const cpo = title => staff({
    title, overview: 'SSC CPO selects Sub-Inspectors for Delhi Police and participating central armed police forces. The written stages are common, while service eligibility varies.',
    age: '20–25 years in the 2025 notice before relaxations.', pay: level(6), medical: policeMedical,
    qualification: graduate + ' Male candidates for Delhi Police SI also need the specified driving licence by the PE&MT date.',
    tags: ['Level 6', 'Graduate', 'Papers I and II'], ref: ssc('SSC SI in Delhi Police and CAPFs · 2025', 'Notice_of_adv_capf_2025'),
    stages: [paper('Paper I', { Reasoning: 50, Awareness: 50, Quantitative: 50, English: 50 }, '200 questions · 200 marks · 120 minutes'), paper('Paper II', { 'English language and comprehension': 200 }, '200 questions · 200 marks · 120 minutes')],
    selection: 'Paper I, qualifying physical tests, Paper II, medical examination and verification. Written marks and eligible incentives determine merit.',
    marking: 'Each wrong answer in either paper costs 0.25 marks.', syllabus: 'Work on analogies, geometry, data interpretation, current events and English vocabulary, grammar, error correction and passages.',
    faq: ['Does the Delhi Police licence condition apply to every force?', 'It is specific to male Delhi Police SI candidates. Check the separate eligibility rows for CAPF preferences.'],
});
export const gd = (title, force, work) => staff({
    title, overview: work, aliases: force + ' SSC GD recruitment', tags: ['Level 3', 'Class 10', 'CBE + PET / PST'],
    ref: ssc('SSC Constable GD 2026', 'Notice_of_CTGD_2026'), medical: policeMedical, pay: level(3),
    age: 'Indian citizens aged 18–23 on 1 January 2026 before relaxation. Check the domicile and vacancy area rules.', qualification: tenth,
    stages: [paper('Computer-based exam', { Reasoning: 40, 'GK and awareness': 40, Mathematics: 40, 'English or Hindi': 40 }, '80 questions · 160 marks · 60 minutes')],
    selection: 'Computer exam, physical efficiency and standards tests, document checks and medical examination. Allocation uses merit, force preferences and vacancies.',
    marking: 'The deduction is 0.25 marks for a wrong response.',
    syllabus: 'Practise Class 10 arithmetic, coding, visual reasoning, science, civics, current events and comprehension in your selected language.',
    faq: ['How is the force decided?', 'List your preferences in the SSC GD application. A preference for ' + force + ' is subject to eligibility, vacancy distribution and merit.'],
});
export const je = title => staff({
    title, overview: 'SSC Junior Engineers check public works, estimates and technical records in civil, electrical or mechanical departments.',
    tags: ['Level 6', 'Engineering', 'Two papers'], ref: ssc('SSC JE 2025', 'Notice_of_adv_je_2025'),
    age: 'Upper age 30 or 32 years by department, before relaxations.', pay: level(6),
    qualification: 'The branch-specific degree or three-year diploma listed by the department. Certain diploma routes also require two years of experience.',
    medical: 'Departmental fitness rules apply. Border Roads Organisation posts have separate physical and medical conditions.',
    stages: [paper('Paper I', { Reasoning: 50, Awareness: 50, Engineering: 100 }, '200 questions · 200 marks · 2 hours'), paper('Paper II', { 'Selected engineering discipline': 300 }, '100 questions · 300 marks · 2 hours')],
    selection: 'Paper I shortlist, Paper II, post preferences and departmental verification. Both written papers contribute to merit.',
    syllabus: 'Choose civil and structural, electrical or mechanical. Study the diploma-level technical syllabus, engineering calculations, reasoning and general awareness.',
    marking: 'Each wrong answer costs 0.25 marks in Paper I and one mark in Paper II.',
    faq: ['Can I change the engineering paper later?', 'Match the discipline selected in the application with your qualification and department choices. The wrong engineering part can invalidate your candidature.'],
});
const chsl = (title, role, pay, qualification, faq) => staff({
    title, group: 'SSC CHSL posts', overview: role, pay, qualification, faq, tags: ['SSC CHSL', 'Class 12', 'Tier I + II'],
    age: '18–27 years on 1 January 2026 before relaxation.', ref: ssc('SSC CHSL 2025', 'Notice_of_adv_chsl_2025'), marking: tierPenalty,
    stages: [tier1, paper('Tier II', { Mathematics: 90, Reasoning: 90, English: 120, Awareness: 60, 'Computer knowledge': 45 }, '135 questions · 405 marks including computer test, plus typing or data entry')],
    selection: 'Tier I, Tier II and the applicable qualifying typing or data entry test. The qualifying computer section must also be cleared.', syllabus: common,
});
const selectionPost = editor => staff({
    title: editor ? 'SSC Sub Editor' : 'SSC Selection Post', group: 'Selection posts',
    overview: editor ? 'Sub-Editors check language, references and copy for a particular department. The English and Marathi Central Reference Library posts are examples from Phase XIII.' : 'Selection Post recruitment groups departmental vacancies into matriculation, higher secondary and graduate examinations. Apply by exact post code.',
    ref: ssc('SSC Phase XIII · 2025', 'Notice_of_RHQ_2025_phase_xiii'),
    age: editor ? '18–25 years for ER12225 and ER12425 before relaxation.' : 'The age band belongs to the vacancy code. The annexure includes 18–25 and 18–30 routes.',
    qualification: editor ? 'Graduation or above. Check the language, subject and experience requirements for your chosen post code in the regional post details.' : 'Class 10, Class 12 or degree as required by the code, including any compulsory experience or technical certificate.',
    pay: editor ? level(6) : 'Each vacancy carries its own pay level. For example, ER12225 has Level 6 basic pay starting at ₹35,400.',
    tags: ['Phase XIII', editor ? 'Graduate' : 'Three education levels', 'Computer exam'],
    stages: [paper('Selection Post CBE', { Reasoning: 50, Awareness: 50, Quantitative: 50, English: 50 }, '100 questions · 200 marks · 60 minutes')],
    selection: 'The education-level computer test is followed by scrutiny of qualifications. A skill test applies only where prescribed.',
    syllabus: 'Study verbal and non-verbal reasoning, general knowledge, arithmetic and English at the level of the vacancy.', marking: 'A wrong answer costs half a mark.',
    faq: ['Can I use one application for multiple codes?', 'Submit a separate application for each category of post. Check the region and essential qualifications separately.'],
});
export default [
    cglGuide('SSC CGL', 'The Combined Graduate Level exam fills posts in central ministries, audit, tax and accounts departments. Compare the service requirements before ranking preferences.', '18–27, 18–30, 20–30 or 18–32', 'Levels 4 to 8 in the cited cycle. Initial monthly basic ranges from ₹25,500 to ₹47,600.', ['Does every candidate write the specialist papers?', 'Paper I is common. Paper II is for the specified statistics posts and Paper III for the notified audit and accounts officer routes.'], { qualification: graduate + ' Statistics posts have additional subject requirements.', medical: 'Ordinary departmental fitness for desk posts. Specified inspector and investigative jobs carry separate physical and vision standards.' }),
    cpo('SSC CPO'), selectionPost(true),
    chsl('SSC CHSL', 'The Combined Higher Secondary Level exam recruits lower division clerks, junior secretariat assistants and data entry operators.', 'LDC and JSA start at Level 2, ₹19,900. DEO posts carry Level 4 or 5, ₹25,500 or ₹29,200.', twelfth + ' Specified DEO posts require Science with Mathematics.', ['Is the skill test the same for every post?', 'LDC and JSA use typing speed. DEO posts use a key-depression test whose threshold depends on the department.']),
    staff({
        title: 'SSC MTS and Havaldar', aliases: 'multitasking staff CBIC CBN', tags: ['Level 1', 'Class 10', 'Two sessions'],
        overview: 'MTS staff support daily office operations. Havaldar vacancies in CBIC and CBN also require physical tests.',
        ref: ssc('SSC MTS and Havaldar 2025', 'Notice_of_adv_mts_2025'), age: '18–25 for most MTS posts, 18–27 for Havaldar and certain MTS posts, before relaxation.',
        qualification: tenth, pay: level(1), medical: 'MTS follows departmental fitness rules. Havaldar adds qualifying walking and measurement tests.',
        stages: [paper('Session I', { Mathematics: 60, Reasoning: 60 }, '40 questions · 120 marks · 45 minutes'), paper('Session II', { Awareness: 75, English: 75 }, '50 questions · 150 marks · 45 minutes')],
        selection: 'Both sessions are mandatory. Session I qualifies candidates for evaluation of Session II. Havaldar additionally requires PET and PST.',
        marking: 'Session I has no penalty. Session II deducts one mark per wrong response.', syllabus: 'Practise basic maths, problem solving, everyday science, history, civics and English vocabulary and comprehension.',
        faq: ['Is there a typing test?', 'The MTS scheme does not prescribe a typing paper. Physical efficiency testing applies to Havaldar.'],
    }),
    gd('SSC GD Constable', 'a particular force', 'SSC GD recruits constables in participating central forces and Rifleman GD in Assam Rifles through a shared examination.'),
    je('SSC Junior Engineer'),
    staff({
        title: 'SSC Stenographer Grade C and D', tags: ['Class 12', 'Shorthand', 'Skill test'],
        overview: 'Central government stenographers transcribe dictation and handle confidential correspondence. The qualifying speed differs by grade.',
        age: 'Grade C uses 18–30 years and Grade D uses 18–27 before relaxation.', pay: 'Grade D commonly starts at Level 4, ₹25,500. Grade C pay depends on the allotted service and grade.',
        qualification: twelfth + ' Shorthand proficiency is necessary.', ref: ssc('SSC Stenographer 2026', 'Notice_of_adv_steno_2026'),
        stages: [paper('Computer exam', { Reasoning: 50, Awareness: 50, English: 100 }, '200 questions · 200 marks · 120 minutes'), step('Dictation and transcription', 'Ten minutes of dictation at 100 wpm for Grade C or 80 wpm for Grade D.', 'Qualifying skill test')],
        selection: 'Written merit is subject to qualifying the stenography test and verifying eligibility.', syllabus: 'Study English grammar, reasoning and awareness. Practise dictation and timed transcription in the chosen language.',
        marking: 'One quarter mark is deducted per wrong answer.', faq: ['Can I choose Hindi dictation?', 'Yes. Select Hindi or English in the application and follow the corresponding transcription time limit.'],
    }),
    cglGuide('Income Tax Inspector', 'Income Tax Inspectors assist CBDT offices with assessments, verification, recovery records and taxpayer services.', '18–30', level(7), ['Is there a separate Income Tax Inspector exam?', 'This direct recruitment route is part of CGL. Rank the CBDT Inspector post in the preference form.']),
    cglGuide('Assistant Section Officer (CSS)', 'Assistant Section Officers in the Central Secretariat Service examine files, prepare notes and coordinate ministry correspondence.', '20–30', level(7), ['Are all ASO age limits identical?', 'No. CSS and other services have separate rows. Use the CSS age band and preference code for this route.']),
    cglGuide('Assistant Enforcement Officer', 'Assistant Enforcement Officers support case documentation, financial record review and administrative work in the Directorate of Enforcement.', '18–30', level(7), ['Which department should I choose?', 'Look for Assistant Enforcement Officer in the Directorate of Enforcement in the CGL preference list.']),
    chsl('Lower Division Clerk (LDC) / JSA', 'Lower Division Clerks and Junior Secretariat Assistants type correspondence, register incoming documents and maintain departmental files.', level(2), twelfth, ['What is the typing benchmark?', 'The qualifying typing test uses 35 words per minute in English or 30 in Hindi.']),
    chsl('Data Entry Operator (DEO)', 'Data Entry Operators enter and validate departmental records. The skill standard depends on the allotted office.', 'Level 4 or 5, starting at ₹25,500 or ₹29,200 monthly basic.', twelfth + ' Some departments require Science with Mathematics.', ['How is data entry speed measured?', 'The notice sets 8,000 or 15,000 key depressions per hour depending on the post. Check the skill-test category.']),
    selectionPost(false),
];
