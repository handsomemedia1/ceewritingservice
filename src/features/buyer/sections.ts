import type { BuyerPage } from './content';

/**
 * The main page of a group of services. It owns the broad search ("academic writing services in
 * nigeria") and sends each visitor to the page for their own level, which owns the narrow one
 * ("phd thesis writing support"). Never give a section page the title of a page below it.
 */
export const ACADEMIC_WRITING_PATH = '/services/academic-writing';

export const SECTION_PAGES: BuyerPage[] = [
  {
    slug: 'academic-writing',
    kind: 'section',
    path: ACADEMIC_WRITING_PATH,
    name: 'academic writing support',
    metaTitle: 'Academic Writing Services in Nigeria: BSc, MSc and PhD',
    metaDescription:
      'Academic writing services in Nigeria for BSc, B.Ed, HND, MSc, M.Ed, MBA and PhD students. Choose your level, see the price and get help you can defend.',
    eyebrow: 'Services · Academic writing',
    h1: 'Academic writing services in Nigeria',
    lead: 'You may be on your first project, going back for a master’s after ten years of work, or answering your PhD examiners. Choose your level, see the price and send us the part that is holding you.',
    facts: ['500+ clients since 2023', '7 days of revisions', 'Based in Ibadan, online everywhere', 'Price agreed before work starts'],
    choicesHeading: 'Which one are you?',
    choices: [
      {
        service: 'bsc-project-writing-undergraduate',
        title: 'Undergraduate',
        degrees: 'BSc · B.Ed · BA · B.Eng · HND · ND',
        problem: 'Your supervisor is always busy, and you don’t know what comes next.',
        help: 'Topic, proposal, Chapters 1 to 5, corrections and defence practice, explained in simple language.',
        link: 'Final year project support',
      },
      {
        service: 'msc-project-dissertation-writing-postgraduate',
        title: 'Master’s',
        degrees: 'MSc · M.Ed · MA · MBA · MPH · PGD',
        problem: 'You work full time, and your draft came back with comments on every page.',
        help: 'Research gap, literature review, method, data analysis, corrections and defence for your thesis or dissertation.',
        link: 'Master’s thesis support',
      },
      {
        service: 'phd-thesis-writing-doctoral',
        title: 'Doctoral',
        degrees: 'MPhil · PhD · EdD · DBA',
        problem: 'One chapter keeps coming back, or your model will not behave.',
        help: 'Research design, advanced analysis, chapter reviews, examiner corrections and viva preparation.',
        link: 'PhD thesis support',
      },
      {
        service: 'data-analysis',
        title: 'Only Chapter 4',
        degrees: 'Any level · SPSS, Stata, R, NVivo and more',
        problem: 'You have collected your data, but you don’t know what to do with it.',
        help: 'The right test for each objective, clean tables and an explanation you can repeat to your panel.',
        link: 'Data analysis service',
      },
    ],
    intro: [
      'There is a difference between someone who writes for you and someone who helps you write. The first one gives you a file. Then the panel asks why you chose that sample size, and the file cannot answer.',
      'We do the second one. You bring your topic, your data and your draft, even if it is rough. We guide the structure, correct the chapters, analyse your real data and explain the reason behind every change. The work stays yours, and you can stand in front of anybody and defend it.',
      'You do not need to bring everything. Many people come with one chapter, one table or one page of corrections.',
    ],
    signs: [
      'You have a topic but do not know how to begin Chapter One',
      'Your literature review is a list of what other people said',
      'Your supervisor wrote “not clear” and walked away',
      'You have your responses, but Chapter 4 is empty',
      'Your similarity or AI score is higher than your school allows',
    ],
    workHeading: 'What we help with, from topic to defence',
    work: [
      { title: 'Topic and proposal', desc: 'A topic that is clear, possible to measure and supported by data you can actually get.' },
      { title: 'Literature review', desc: 'How to search, what to compare, and how to show the gap instead of listing authors.' },
      { title: 'Methodology', desc: 'Design, population, sample size and instrument that agree with your objectives.' },
      { title: 'Data analysis', desc: 'Surveys, interviews and secondary data, analysed properly and explained in plain words.' },
      { title: 'Editing and referencing', desc: 'Grammar, flow, formatting, and references that match your citations and school style.' },
      { title: 'Corrections and defence', desc: 'What each comment means, what to change, and practice with the questions a panel may ask.' },
    ],
    deliverables: [
      'Your draft back with comments and tracked changes',
      'Analysis tables, the output file and an explanation, if your work has data',
      'A list of corrections and what was done about each one',
      'Likely defence or viva questions from your own work',
      'Revisions within 7 days of delivery',
    ],
    sendUs: [
      'Your level, department and topic',
      'Your school’s guideline',
      'Anything you have written, even if it is rough',
      'Your supervisor’s comments and your deadline',
    ],
    faqs: [
      { q: 'Will you write my project or thesis for me?', a: 'No. We guide, review, edit, analyse and explain, and you remain the author. Submitting work written by somebody else can be treated as misconduct, and you are the one who will face the panel. Schools have different rules on outside help, so check yours and share it with us.' },
      { q: 'I am a postgraduate student. Who will work with me?', a: 'Tell us your level, field and method when you message us. We match you with someone who can handle that type of work. If your topic needs a skill we do not have, we tell you before you pay.' },
      { q: 'Can I get help with only one chapter?', a: 'Yes. You can come with one chapter, one analysis or one set of corrections, and the price is for that part. If you only need Chapter 4, ask about data analysis.' },
      { q: 'Do you help education students?', a: 'Yes. We support B.Ed and M.Ed students as well as those in science, social science, management and health courses. Send us your department’s guideline so we follow the format your faculty expects.' },
      { q: 'How do I know my work will not be sold to another person?', a: 'We use your files only for your work. We do not sell ready-made projects, and we do not give your draft or data to other students.' },
      { q: 'Can you guarantee that I will pass?', a: 'No, and you should be careful with anyone who does. Your grade depends on your school, your data and how you defend the work. What we can promise is clear help, honest advice and revisions within 7 days.' },
      { q: 'Do you work with students outside Ibadan?', a: 'Yes. We work online with students across Nigeria and abroad through WhatsApp, calls and email. In Ibadan we can also meet you by appointment.' },
    ],
    priceQuestion: 'How much do academic writing services cost in Nigeria?',
    testimonials: ['Thesis or Dissertation', 'Data Analysis', 'Editing and Proofreading'],
    related: ['chapter-4-data-analysis', 'supervisor-corrections', 'project-defence-preparation', 'reduce-turnitin-similarity', 'questionnaire-design-and-analysis', 'phd-research-support'],
    services: [
      { slug: 'bsc-project-writing-undergraduate', label: 'Final year project support' },
      { slug: 'msc-project-dissertation-writing-postgraduate', label: 'Master’s thesis support' },
      { slug: 'phd-thesis-writing-doctoral', label: 'PhD thesis support' },
      { slug: 'data-analysis', label: 'Data analysis' },
    ],
  },
];
