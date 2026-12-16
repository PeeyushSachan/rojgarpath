// A notice describes a particular recruitment cycle. It never implies an open application window.
export const paper = (name, marks, total) => ({
    name,
    rows: Object.entries(marks).map(([subject, score]) => [
        subject, typeof score === 'number' ? `${score} Marks` : score,
    ]),
    total,
});

export const step = (name, description, note) => ({ name, description, note });

export function guide({
    title, overview, age, pay, medical, qualification, tags, stages, selection, syllabus,
    faq, marking, ref, portal = new URL('/', ref[1]).href, aliases = '', group, heading, extraFacts = [], extraFaq = [],
}) {
    const [cycle, source] = ref;
    const questions = [
        faq,
        ['Who can apply?', `${qualification} ${age}`],
        ['How are candidates selected?', selection],
        ['What does the syllabus cover?', syllabus],
        ...(marking ? [['Is there negative marking?', marking]] : []),
        ...(!extraFaq.length ? [['What pay or allowance applies?', pay]] : []),
        ...extraFaq,
        ['Where can I check the rules and dates?', `Open the linked ${cycle} reference for the scheme used here. Check the recruiting authority’s notice board for corrections, application dates and the cut-off date for age and qualifications.`],
    ];
    return {
        title, group, overview, tags,
        searchText: [title, heading, aliases, ...tags].filter(Boolean).join(' '),
        eligibility: [age, qualification],
        salary: [pay],
        syllabus: [syllabus],
        metadata: { exam: cycle, source, portal },
        handbook: {
            title: heading || title, overview, tags, source, portal, cycle,
            facts: [
                ['Eligibility', age],
                ['Salary', pay],
                ['Medical Standard', typeof medical === 'string' ? medical : { text: medical[0], tone: 'accent', note: medical[1] }],
                ['Qualification Details', qualification],
                ...extraFacts,
            ],
            stages,
            questions: questions.map(([q, a]) => ({ q, a })),
            notices: [], images: [],
        },
    };
}

export const level = n => `Level ${n} · ₹${{1:'18,000',2:'19,900',3:'21,700',4:'25,500',5:'29,200',6:'35,400',7:'44,900',8:'47,600',9:'53,100',10:'56,100'}[n]} starting monthly basic pay plus applicable allowances.`;
export const graduate = 'A recognised university degree or equivalent.';
export const bankMedical = 'Appointment requires medical fitness under the recruiting bank’s rules. There is no separate physical endurance paper.';
export const civilMedical = 'Appointment is subject to the department’s medical fitness rules. The written exam carries no fitness marks.';
export const bankPenalty = 'A wrong objective answer costs one quarter of the marks assigned to that question. Unanswered questions carry no penalty.';
export const rrbPenalty = 'One third of a mark is deducted for each incorrect CBT answer. Blank responses score zero.';
export const sscPortal = 'https://ssc.gov.in/';
export const ssc = (label, file) => [label, sscPortal + 'api/attachment/uploads/masterData/NoticeBoards/' + file + '.pdf'];
export const upscPortal = 'https://upsc.gov.in/';
export const upsc = (label, file) => [label, 'https://www.upsc.gov.in/uploads/2026/05/' + file + '.pdf'];
export const railwayPortal = 'https://www.rrbapply.gov.in/';
export const rail = (cen, path) => [`RRB CEN ${cen}`, 'https://www.rrbcdg.gov.in/uploads/' + path + '.pdf'];
